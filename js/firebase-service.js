/**
 * P666Z — Firebase Service & Stats Bridge
 * ------------------------------------------------------------
 * - When FIREBASE_CONFIG.enabled === true:
 *   Uses Firebase v10 modular SDK (Auth + Firestore) for real-time
 *   site theme sync, secure owner authentication (p666z), strict
 *   server-enforced rules, real vs override stats separation, and
 *   immutable audit logs (limit <= 100 as required by firestore.rules).
 * - Preserves live Google Apps Script (GAS_URL) stats so existing
 *   real visits and likes are NEVER lost.
 * - When Firebase is not yet configured:
 *   Falls back gracefully to Local Preview Mode (localStorage) for
 *   the owner to test the entire redesign & Admin Dashboard immediately
 *   with zero console errors, clearly marked as NOT production-enforced.
 */

import { SITE_CONFIG, FIREBASE_CONFIG, isFirebaseConfigured } from './config.js';
import { createDefaultSiteConfig, DEFAULT_OVERLAP_PRIORITY, SEASONAL_THEME_IDS } from './theme-catalog.js';

const LOCAL_CONFIG_KEY = 'p666z_local_site_config_v1';
const LOCAL_STATS_KEY = 'p666z_local_stats_v1';
const LOCAL_LOGS_KEY = 'p666z_local_audit_logs_v1';

const FB_VERSION = '10.14.1';
const FB_BASE = `https://www.gstatic.com/firebasejs/${FB_VERSION}`;

let fbModules = null;
let fbApp = null;
let fbAuth = null;
let fbDb = null;

export function getBackendMode() {
  return isFirebaseConfigured() ? 'firebase' : 'local-preview';
}

async function ensureFirebase() {
  if (!isFirebaseConfigured()) return null;
  if (fbApp && fbAuth && fbDb && fbModules) {
    return { app: fbApp, auth: fbAuth, db: fbDb, m: fbModules };
  }
  const [appMod, authMod, fsMod] = await Promise.all([
    import(`${FB_BASE}/firebase-app.js`),
    import(`${FB_BASE}/firebase-auth.js`),
    import(`${FB_BASE}/firebase-firestore.js`)
  ]);
  fbModules = { appMod, authMod, fsMod };
  fbApp = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
  fbAuth = authMod.getAuth(fbApp);
  fbDb = fsMod.getFirestore(fbApp);
  try {
    await authMod.setPersistence(fbAuth, authMod.browserLocalPersistence);
  } catch (_) { /* ignore persistence restriction in private contexts */ }
  return { app: fbApp, auth: fbAuth, db: fbDb, m: fbModules };
}

/* ============================================================
   LOCAL PREVIEW STORAGE HELPERS (pre-Firebase fallback)
   ============================================================ */
function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

function normalizeSiteConfig(raw) {
  const base = createDefaultSiteConfig();
  if (!raw || typeof raw !== 'object') return base;
  const themeSchedules = { ...base.themeSchedules };
  if (raw.themeSchedules && typeof raw.themeSchedules === 'object') {
    for (const id of SEASONAL_THEME_IDS) {
      if (raw.themeSchedules[id] && typeof raw.themeSchedules[id] === 'object') {
        themeSchedules[id] = { ...base.themeSchedules[id], ...raw.themeSchedules[id] };
      }
    }
  }
  return {
    activeTheme: raw.activeTheme || base.activeTheme,
    autoScheduleEnabled: Boolean(raw.autoScheduleEnabled),
    overlapPriority: Array.isArray(raw.overlapPriority) && raw.overlapPriority.length
      ? raw.overlapPriority.filter(id => SEASONAL_THEME_IDS.includes(id))
      : [...DEFAULT_OVERLAP_PRIORITY],
    timezone: 'Asia/Baghdad',
    themeSchedules,
    updatedAt: raw.updatedAt || null,
    updatedBy: 'p666z'
  };
}

function defaultStats() {
  return {
    realVisitors: 0,
    realLikes: 0,
    visitorsOverride: null,
    likesOverride: null,
    useVisitorsOverride: false,
    useLikesOverride: false,
    updatedAt: null,
    updatedBy: 'p666z'
  };
}

function normalizeStats(raw) {
  const base = defaultStats();
  if (!raw || typeof raw !== 'object') return base;
  return {
    realVisitors: Number.isFinite(Number(raw.realVisitors)) ? Math.max(0, Math.trunc(Number(raw.realVisitors))) : 0,
    realLikes: Number.isFinite(Number(raw.realLikes)) ? Math.max(0, Math.trunc(Number(raw.realLikes))) : 0,
    visitorsOverride: raw.visitorsOverride === null || raw.visitorsOverride === undefined || raw.visitorsOverride === ''
      ? null
      : Math.max(0, Math.min(100000000, Math.trunc(Number(raw.visitorsOverride)))),
    likesOverride: raw.likesOverride === null || raw.likesOverride === undefined || raw.likesOverride === ''
      ? null
      : Math.max(0, Math.min(100000000, Math.trunc(Number(raw.likesOverride)))),
    useVisitorsOverride: Boolean(raw.useVisitorsOverride),
    useLikesOverride: Boolean(raw.useLikesOverride),
    updatedAt: raw.updatedAt || null,
    updatedBy: 'p666z'
  };
}

export function computeDisplayedStats(stats, gasFallback = { visitors: null, likes: null }) {
  const realVisitors = Number.isFinite(gasFallback.visitors) && gasFallback.visitors >= 0
    ? gasFallback.visitors
    : (stats.realVisitors || 0);
  const realLikes = Number.isFinite(gasFallback.likes) && gasFallback.likes >= 0
    ? gasFallback.likes
    : (stats.realLikes || 0);

  const displayedVisitors = (stats.useVisitorsOverride && stats.visitorsOverride !== null)
    ? stats.visitorsOverride
    : realVisitors;
  const displayedLikes = (stats.useLikesOverride && stats.likesOverride !== null)
    ? stats.likesOverride
    : realLikes;

  return {
    realVisitors,
    realLikes,
    displayedVisitors,
    displayedLikes,
    visitorsOverridden: Boolean(stats.useVisitorsOverride && stats.visitorsOverride !== null),
    likesOverridden: Boolean(stats.useLikesOverride && stats.likesOverride !== null)
  };
}

/* ============================================================
   EXISTING GOOGLE APPS SCRIPT (REAL COUNTERS PRESERVED)
   ============================================================ */
export async function fetchGasCount(action) {
  const res = await fetch(`${SITE_CONFIG.gasUrl}?action=${encodeURIComponent(action)}`, {
    method: 'GET',
    mode: 'cors',
    cache: 'no-store',
    signal: AbortSignal.timeout(6500)
  });
  if (!res.ok) throw new Error(`GAS ${action} failed`);
  const data = await res.json();
  if (!data || data.success !== true || !Number.isFinite(Number(data.count))) {
    throw new Error(`Invalid GAS ${action} response`);
  }
  return Math.max(0, Math.trunc(Number(data.count)));
}

export async function fetchGasStats() {
  const [visitorsRes, likesRes] = await Promise.allSettled([
    fetchGasCount('getVisitors'),
    fetchGasCount('getLikes')
  ]);
  return {
    visitors: visitorsRes.status === 'fulfilled' ? visitorsRes.value : null,
    likes: likesRes.status === 'fulfilled' ? likesRes.value : null
  };
}

export async function recordGasVisit() {
  try {
    await fetch(`${SITE_CONFIG.gasUrl}?action=visit`, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000)
    });
  } catch (_) {}
}

export async function submitGasLike() {
  const res = await fetch(`${SITE_CONFIG.gasUrl}?action=like`, {
    method: 'GET',
    mode: 'cors',
    cache: 'no-store',
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error('like request failed');
  const data = await res.json();
  if (data?.success !== true) throw new Error('like rejected');
  return Number.isFinite(Number(data.count)) ? Math.trunc(Number(data.count)) : null;
}

/* ============================================================
   SITE CONFIG READ / REALTIME SUBSCRIBE / ADMIN WRITE
   ============================================================ */
export async function getSiteConfig() {
  const fb = await ensureFirebase();
  if (!fb) {
    return normalizeSiteConfig(readLocal(LOCAL_CONFIG_KEY, createDefaultSiteConfig()));
  }
  const { doc, getDoc } = fb.m.fsMod;
  const snap = await getDoc(doc(fb.db, 'config', 'site'));
  return snap.exists() ? normalizeSiteConfig(snap.data()) : createDefaultSiteConfig();
}

export async function subscribeSiteConfig(callback) {
  const fb = await ensureFirebase();
  if (!fb) {
    callback(normalizeSiteConfig(readLocal(LOCAL_CONFIG_KEY, createDefaultSiteConfig())));
    const onStorage = e => {
      if (e.key === LOCAL_CONFIG_KEY) {
        callback(normalizeSiteConfig(readLocal(LOCAL_CONFIG_KEY, createDefaultSiteConfig())));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }
  const { doc, onSnapshot } = fb.m.fsMod;
  return onSnapshot(
    doc(fb.db, 'config', 'site'),
    snap => callback(snap.exists() ? normalizeSiteConfig(snap.data()) : createDefaultSiteConfig()),
    () => callback(createDefaultSiteConfig())
  );
}

export async function saveSiteConfig(nextConfig, auditSummary = 'تحديث إعدادات الثيمات', auditCategory = 'theme') {
  const previous = await getSiteConfig();
  const clean = normalizeSiteConfig(nextConfig);
  const fb = await ensureFirebase();

  if (!fb) {
    const stamped = { ...clean, updatedAt: new Date().toISOString(), updatedBy: 'p666z' };
    writeLocal(LOCAL_CONFIG_KEY, stamped);
    appendLocalAudit({
      action: auditCategory === 'schedule' ? 'update_schedule' : 'update_theme',
      category: auditCategory,
      summary: auditSummary,
      before: { activeTheme: previous.activeTheme, autoScheduleEnabled: previous.autoScheduleEnabled },
      after: { activeTheme: clean.activeTheme, autoScheduleEnabled: clean.autoScheduleEnabled }
    });
    return stamped;
  }

  const user = fb.auth.currentUser;
  if (!user) throw new Error('يجب تسجيل دخول المدير أولاً');

  const { doc, setDoc, serverTimestamp } = fb.m.fsMod;
  // Exact schema matching firestore.rules
  const payload = {
    activeTheme: clean.activeTheme,
    autoScheduleEnabled: clean.autoScheduleEnabled,
    overlapPriority: clean.overlapPriority,
    timezone: 'Asia/Baghdad',
    themeSchedules: clean.themeSchedules,
    updatedAt: serverTimestamp(),
    updatedBy: 'p666z'
  };
  await setDoc(doc(fb.db, 'config', 'site'), payload);
  await addAuditLog({
    action: auditCategory === 'schedule' ? 'update_schedule' : 'update_theme',
    category: auditCategory,
    summary: auditSummary,
    before: { activeTheme: previous.activeTheme, autoScheduleEnabled: previous.autoScheduleEnabled },
    after: { activeTheme: clean.activeTheme, autoScheduleEnabled: clean.autoScheduleEnabled }
  });
  return { ...clean, updatedAt: new Date().toISOString() };
}

/* ============================================================
   PUBLIC STATS & OVERRIDES READ / REALTIME SUBSCRIBE / WRITE
   ============================================================ */
export async function getPublicStatsDoc() {
  const fb = await ensureFirebase();
  if (!fb) {
    return normalizeStats(readLocal(LOCAL_STATS_KEY, defaultStats()));
  }
  const { doc, getDoc } = fb.m.fsMod;
  const snap = await getDoc(doc(fb.db, 'stats', 'public'));
  return snap.exists() ? normalizeStats(snap.data()) : defaultStats();
}

export async function subscribePublicStats(callback) {
  const fb = await ensureFirebase();
  if (!fb) {
    callback(normalizeStats(readLocal(LOCAL_STATS_KEY, defaultStats())));
    const onStorage = e => {
      if (e.key === LOCAL_STATS_KEY) {
        callback(normalizeStats(readLocal(LOCAL_STATS_KEY, defaultStats())));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }
  const { doc, onSnapshot } = fb.m.fsMod;
  return onSnapshot(
    doc(fb.db, 'stats', 'public'),
    snap => callback(snap.exists() ? normalizeStats(snap.data()) : defaultStats()),
    () => callback(defaultStats())
  );
}

export async function saveStatsOverrides(nextStats, auditSummary = 'تعديل إحصائيات العرض يدوياً') {
  const previous = await getPublicStatsDoc();
  const clean = normalizeStats(nextStats);
  const fb = await ensureFirebase();

  if (!fb) {
    const stamped = { ...clean, updatedAt: new Date().toISOString(), updatedBy: 'p666z' };
    writeLocal(LOCAL_STATS_KEY, stamped);
    appendLocalAudit({
      action: 'update_stats_override',
      category: 'stats',
      summary: auditSummary,
      before: {
        visitorsOverride: previous.visitorsOverride,
        useVisitorsOverride: previous.useVisitorsOverride,
        likesOverride: previous.likesOverride,
        useLikesOverride: previous.useLikesOverride
      },
      after: {
        visitorsOverride: clean.visitorsOverride,
        useVisitorsOverride: clean.useVisitorsOverride,
        likesOverride: clean.likesOverride,
        useLikesOverride: clean.useLikesOverride
      }
    });
    return stamped;
  }

  const user = fb.auth.currentUser;
  if (!user) throw new Error('يجب تسجيل دخول المدير أولاً');

  const { doc, setDoc, serverTimestamp } = fb.m.fsMod;
  // Exact schema matching firestore.rules
  const payload = {
    realVisitors: clean.realVisitors,
    realLikes: clean.realLikes,
    visitorsOverride: clean.visitorsOverride,
    likesOverride: clean.likesOverride,
    useVisitorsOverride: clean.useVisitorsOverride,
    useLikesOverride: clean.useLikesOverride,
    updatedAt: serverTimestamp(),
    updatedBy: 'p666z'
  };
  await setDoc(doc(fb.db, 'stats', 'public'), payload);
  await addAuditLog({
    action: 'update_stats_override',
    category: 'stats',
    summary: auditSummary,
    before: {
      visitorsOverride: previous.visitorsOverride,
      useVisitorsOverride: previous.useVisitorsOverride,
      likesOverride: previous.likesOverride,
      useLikesOverride: previous.useLikesOverride
    },
    after: {
      visitorsOverride: clean.visitorsOverride,
      useVisitorsOverride: clean.useVisitorsOverride,
      likesOverride: clean.likesOverride,
      useLikesOverride: clean.useLikesOverride
    }
  });
  return { ...clean, updatedAt: new Date().toISOString() };
}

/* ============================================================
   AUDIT LOGS (IMMUTABLE, LIMIT <= 100)
   ============================================================ */
function appendLocalAudit(entry) {
  const logs = readLocal(LOCAL_LOGS_KEY, []);
  logs.unshift({
    id: `local-${Date.now()}`,
    action: String(entry.action || 'action').slice(0, 100),
    category: entry.category || 'system',
    summary: String(entry.summary || '').slice(0, 400),
    before: entry.before ?? null,
    after: entry.after ?? null,
    actor: 'p666z',
    actorUid: 'local-preview',
    createdAt: new Date().toISOString()
  });
  writeLocal(LOCAL_LOGS_KEY, logs.slice(0, 60));
}

export async function addAuditLog(entry) {
  const fb = await ensureFirebase();
  if (!fb) {
    appendLocalAudit(entry);
    return;
  }
  const user = fb.auth.currentUser;
  if (!user) return;
  const { collection, addDoc, serverTimestamp } = fb.m.fsMod;
  await addDoc(collection(fb.db, 'auditLogs'), {
    action: String(entry.action || 'action').slice(0, 100),
    category: ['theme', 'schedule', 'stats', 'auth', 'system'].includes(entry.category) ? entry.category : 'system',
    summary: String(entry.summary || 'تحديث إداري').slice(0, 400),
    before: entry.before ?? null,
    after: entry.after ?? null,
    actor: 'p666z',
    actorUid: user.uid,
    createdAt: serverTimestamp()
  });
}

export async function loadAuditLogs(maxItems = 40) {
  const safeLimit = Math.min(Math.max(1, Number(maxItems) || 40), 100);
  const fb = await ensureFirebase();
  if (!fb) {
    return readLocal(LOCAL_LOGS_KEY, []).slice(0, safeLimit);
  }
  const { collection, query, orderBy, limit, getDocs } = fb.m.fsMod;
  const q = query(collection(fb.db, 'auditLogs'), orderBy('createdAt', 'desc'), limit(safeLimit));
  const snap = await getDocs(q);
  return snap.docs.map(d => {
    const data = d.data();
    return {
      id: d.id,
      ...data,
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt
    };
  });
}

/* ============================================================
   OWNER ADMIN AUTHENTICATION (p666z ONLY)
   ============================================================ */
async function verifyAdminPrivileges(fb, user) {
  if (!user) return false;
  const tokenResult = await user.getIdTokenResult(true);
  const hasClaim = tokenResult.claims?.admin === true && tokenResult.claims?.username === 'p666z';
  if (!hasClaim) return false;
  const { doc, getDoc } = fb.m.fsMod;
  const adminSnap = await getDoc(doc(fb.db, 'admins', user.uid));
  if (!adminSnap.exists()) return false;
  const data = adminSnap.data();
  return data?.role === 'owner' && data?.username === 'p666z';
}

export async function observeAdminAuth(callback) {
  const fb = await ensureFirebase();
  if (!fb) {
    callback({ mode: 'local-preview', user: null, isAdmin: false });
    return () => {};
  }
  const { onAuthStateChanged, signOut } = fb.m.authMod;
  return onAuthStateChanged(fb.auth, async user => {
    if (!user) {
      callback({ mode: 'firebase', user: null, isAdmin: false });
      return;
    }
    try {
      const ok = await verifyAdminPrivileges(fb, user);
      if (!ok) {
        await signOut(fb.auth);
        callback({ mode: 'firebase', user: null, isAdmin: false, error: 'هذا الحساب لا يملك صلاحية المدير p666z.' });
        return;
      }
      callback({ mode: 'firebase', user: { uid: user.uid, username: 'p666z' }, isAdmin: true });
    } catch (_) {
      callback({ mode: 'firebase', user: null, isAdmin: false, error: 'تعذّر التحقق من صلاحيات المدير.' });
    }
  });
}

export async function signInOwner(username, password) {
  const cleanUser = String(username || '').trim().toLowerCase();
  if (cleanUser !== SITE_CONFIG.adminUsername) {
    throw new Error('اسم المستخدم الإداري غير صحيح.');
  }
  const fb = await ensureFirebase();
  if (!fb) {
    throw new Error('وضع Firebase غير مفعّل بعد في js/config.js.');
  }
  if (!password) {
    throw new Error('يرجى إدخال كلمة المرور.');
  }
  const { signInWithEmailAndPassword, signOut } = fb.m.authMod;
  const cred = await signInWithEmailAndPassword(fb.auth, SITE_CONFIG.adminAuthEmail, password);
  const ok = await verifyAdminPrivileges(fb, cred.user);
  if (!ok) {
    await signOut(fb.auth);
    throw new Error('تم رفض الدخول: الحساب لا يحمل صلاحية المالك p666z.');
  }
  await addAuditLog({
    action: 'admin_login',
    category: 'auth',
    summary: 'تسجيل دخول المدير p666z إلى لوحة الإدارة'
  }).catch(() => {});
  return { uid: cred.user.uid, username: 'p666z' };
}

export async function signOutOwner() {
  const fb = await ensureFirebase();
  if (!fb) return;
  await addAuditLog({
    action: 'admin_logout',
    category: 'auth',
    summary: 'تسجيل خروج المدير p666z'
  }).catch(() => {});
  await fb.m.authMod.signOut(fb.auth);
}

/**
 * Calls the trusted server-side bootstrap endpoint (Cloud Function or Cloudflare Worker)
 * protected by BOOTSTRAP_SECRET. Never runs directly from client SDK to Firestore.
 */
export async function callSecureBootstrap(bootstrapSecret, newPassword) {
  if (!SITE_CONFIG.bootstrapEndpoint) {
    throw new Error('لم يتم ضبط رابط خادم التهيئة (bootstrapEndpoint) في js/config.js بعد.');
  }
  const res = await fetch(`${SITE_CONFIG.bootstrapEndpoint.replace(/\/$/, '')}/bootstrap`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: SITE_CONFIG.adminUsername,
      bootstrapSecret,
      password: newPassword
    })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `فشلت التهيئة (${res.status})`);
  }
  return data;
}
