/**
 * P666Z — Secure Atomic First-Time Owner Bootstrap (Firebase Cloud Functions v2)
 * ----------------------------------------------------------------------------
 * Deploy steps:
 *   firebase functions:secrets:set BOOTSTRAP_SECRET
 *   firebase deploy --only firestore:rules,firestore:indexes,functions
 *
 * Security guarantees:
 * - Protected by server-side BOOTSTRAP_SECRET (never stored in client code or repo)
 * - Uses timing-safe secret comparison
 * - Runs an atomic Firestore transaction on system/bootstrap lock document
 * - Can execute EXACTLY ONCE; all subsequent calls return HTTP 409 Conflict
 * - Sets Firebase Auth custom claims { admin: true, role: 'owner', username: 'p666z' }
 */

const crypto = require('node:crypto');
const admin = require('firebase-admin');
const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');

admin.initializeApp();

const BOOTSTRAP_SECRET = defineSecret('BOOTSTRAP_SECRET');
const ADMIN_USERNAME = 'p666z';
const ADMIN_AUTH_EMAIL = process.env.ADMIN_AUTH_EMAIL || 'p666z@admin.p666z.local';

const ALLOWED_ORIGINS = new Set([
  'https://p666z.github.io',
  'http://localhost:8000',
  'http://localhost:4173',
  'http://127.0.0.1:8000'
]);

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function setCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.set('Access-Control-Allow-Origin', origin);
    res.set('Vary', 'Origin');
  }
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
}

exports.bootstrap = onRequest(
  {
    region: 'europe-west1',
    secrets: [BOOTSTRAP_SECRET],
    cors: false
  },
  async (req, res) => {
    setCors(req, res);
    if (req.method === 'OPTIONS') {
      res.status(204).send('');
      return;
    }
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method not allowed' });
      return;
    }

    const { username, bootstrapSecret, password } = req.body || {};

    if (String(username || '').trim().toLowerCase() !== ADMIN_USERNAME) {
      res.status(400).json({ error: 'اسم المستخدم الإداري الثابت هو p666z فقط.' });
      return;
    }
    if (!safeEqual(bootstrapSecret, BOOTSTRAP_SECRET.value())) {
      res.status(403).json({ error: 'رمز التهيئة السري غير صحيح.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 10) {
      res.status(400).json({ error: 'كلمة المرور يجب أن تتكون من 10 أحرف على الأقل.' });
      return;
    }

    const db = admin.firestore();
    const lockRef = db.collection('system').doc('bootstrap');

    // Step 1: Atomic reservation prevents race conditions or double-bootstrap
    try {
      await db.runTransaction(async tx => {
        const snap = await tx.get(lockRef);
        if (snap.exists && (snap.data()?.initialized === true || snap.data()?.inProgress === true)) {
          const err = new Error('ALREADY_INITIALIZED');
          err.code = 409;
          throw err;
        }
        tx.set(lockRef, {
          inProgress: true,
          initialized: false,
          startedAt: admin.firestore.FieldValue.serverTimestamp()
        });
      });
    } catch (err) {
      if (err.code === 409) {
        res.status(409).json({ error: 'تمت تهيئة حساب المدير مسبقاً ولا يمكن إعادة التهيئة.' });
        return;
      }
      res.status(500).json({ error: 'تعذّر حجز قفل التهيئة الذري.' });
      return;
    }

    // Step 2: Create owner Auth user, assign claims, seed config/stats/admin docs
    let createdUid = null;
    try {
      const userRecord = await admin.auth().createUser({
        email: ADMIN_AUTH_EMAIL,
        password,
        displayName: ADMIN_USERNAME,
        emailVerified: true
      });
      createdUid = userRecord.uid;

      await admin.auth().setCustomUserClaims(createdUid, {
        admin: true,
        role: 'owner',
        username: ADMIN_USERNAME
      });

      const batch = db.batch();
      const now = admin.firestore.FieldValue.serverTimestamp();

      batch.set(db.collection('admins').doc(createdUid), {
        username: ADMIN_USERNAME,
        role: 'owner',
        createdAt: now
      });

      batch.set(db.collection('config').doc('site'), {
        activeTheme: 'default',
        autoScheduleEnabled: false,
        overlapPriority: ['newyear', 'christmas', 'halloween', 'autumn', 'spring'],
        timezone: 'Asia/Baghdad',
        themeSchedules: {
          halloween: { enabled: true, startMonth: 10, startDay: 24, endMonth: 11, endDay: 2, priority: 30 },
          christmas: { enabled: true, startMonth: 12, startDay: 18, endMonth: 12, endDay: 27, priority: 40 },
          newyear: { enabled: true, startMonth: 12, startDay: 28, endMonth: 1, endDay: 5, priority: 50 },
          autumn: { enabled: true, startMonth: 10, startDay: 1, endMonth: 10, endDay: 23, priority: 15 },
          spring: { enabled: true, startMonth: 3, startDay: 20, endMonth: 4, endDay: 15, priority: 10 }
        },
        updatedAt: now,
        updatedBy: ADMIN_USERNAME
      });

      batch.set(db.collection('stats').doc('public'), {
        realVisitors: 0,
        realLikes: 0,
        visitorsOverride: null,
        likesOverride: null,
        useVisitorsOverride: false,
        useLikesOverride: false,
        updatedAt: now,
        updatedBy: ADMIN_USERNAME
      });

      batch.set(db.collection('auditLogs').doc(), {
        action: 'owner_bootstrap',
        category: 'auth',
        summary: 'التهيئة الأولى الآمنة لحساب المالك p666z وإغلاق مسار التهيئة نهائياً',
        before: null,
        after: { username: ADMIN_USERNAME, role: 'owner' },
        actor: ADMIN_USERNAME,
        actorUid: createdUid,
        createdAt: now
      });

      batch.set(lockRef, {
        inProgress: false,
        initialized: true,
        ownerUid: createdUid,
        initializedAt: now
      });

      await batch.commit();

      res.status(201).json({
        success: true,
        username: ADMIN_USERNAME,
        message: 'تم إنشاء حساب المدير p666z بنجاح وأُغلق مسار التهيئة نهائياً.'
      });
    } catch (err) {
      // Roll back Auth user & lock only if bootstrap didn't finish committing
      if (createdUid) {
        await admin.auth().deleteUser(createdUid).catch(() => {});
      }
      await lockRef.delete().catch(() => {});
      res.status(500).json({ error: 'فشلت التهيئة الأولى: ' + (err?.message || 'خطأ غير معروف') });
    }
  }
);
