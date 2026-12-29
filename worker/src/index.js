/**
 * P666Z — Cloudflare Worker Alternative for Atomic One-Time Admin Bootstrap
 * ----------------------------------------------------------------------------
 * Use this IF you prefer hosting the bootstrap endpoint on Cloudflare Workers
 * instead of Firebase Cloud Functions (e.g., on the Firebase Spark free tier!).
 *
 * Required Wrangler Secrets:
 * - BOOTSTRAP_SECRET              (random >= 32 chars)
 * - FIREBASE_PROJECT_ID           (your Firebase project ID)
 * - FIREBASE_SERVICE_ACCOUNT_JSON (minified Google service account JSON)
 */

const ADMIN_USERNAME = 'p666z';

function base64UrlEncode(data) {
  const bytes = data instanceof Uint8Array ? data : new TextEncoder().encode(data);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function pemToArrayBuffer(pem) {
  const clean = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

async function getGoogleAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64UrlEncode(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: 'https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/identitytoolkit',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const unsigned = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(serviceAccount.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned)));
  const assertion = `${unsigned}.${base64UrlEncode(sig)}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });
  if (!res.ok) throw new Error('Failed to mint Google access token');
  const data = await res.json();
  return data.access_token;
}

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a || ''));
  const bb = enc.encode(String(b || ''));
  if (ba.length !== bb.length || ba.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i];
  return diff === 0;
}

function corsHeaders(env, origin) {
  const allowed = env.ALLOWED_ORIGIN || 'https://p666z.github.io';
  const allow = origin === allowed || origin?.startsWith('http://localhost:') ? origin : allowed;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
    'Content-Type': 'application/json'
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = corsHeaders(env, request.headers.get('Origin'));

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (url.pathname !== '/bootstrap' || request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
    }

    const body = await request.json().catch(() => ({}));
    if (String(body.username || '').trim().toLowerCase() !== ADMIN_USERNAME) {
      return new Response(JSON.stringify({ error: 'اسم المستخدم الإداري الثابت هو p666z فقط.' }), { status: 400, headers });
    }
    if (!timingSafeEqual(body.bootstrapSecret, env.BOOTSTRAP_SECRET)) {
      return new Response(JSON.stringify({ error: 'رمز التهيئة السري غير صحيح.' }), { status: 403, headers });
    }
    if (typeof body.password !== 'string' || body.password.length < 10) {
      return new Response(JSON.stringify({ error: 'كلمة المرور يجب أن تتكون من 10 أحرف على الأقل.' }), { status: 400, headers });
    }

    const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
    const projectId = env.FIREBASE_PROJECT_ID || sa.project_id;
    const token = await getGoogleAccessToken(sa);
    const fsBase = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
    const authHeaders = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

    // 1. Check atomic lock document (uses precondition exists=false to guarantee ONE-TIME creation!)
    const lockRes = await fetch(`${fsBase}/system?documentId=bootstrap`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        fields: {
          initialized: { booleanValue: true },
          createdAt: { timestampValue: new Date().toISOString() }
        }
      })
    });
    if (lockRes.status === 409) {
      return new Response(JSON.stringify({ error: 'تمت تهيئة حساب المدير مسبقاً ولا يمكن إعادة التهيئة.' }), { status: 409, headers });
    }
    if (!lockRes.ok) {
      return new Response(JSON.stringify({ error: 'فشل إنشاء قفل التهيئة الذري.' }), { status: 500, headers });
    }

    // 2. Create Firebase Auth user + set custom admin claim + create admins/{uid} doc
    const email = env.ADMIN_AUTH_EMAIL || 'p666z@admin.p666z.local';
    const createUserRes = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ email, password: body.password, displayName: ADMIN_USERNAME, emailVerified: true })
    });
    const created = await createUserRes.json();
    if (!createUserRes.ok || !created.localId) {
      await fetch(`${fsBase}/system/bootstrap`, { method: 'DELETE', headers: authHeaders }).catch(() => {});
      return new Response(JSON.stringify({ error: created.error?.message || 'فشل إنشاء حساب المدير.' }), { status: 500, headers });
    }

    const uid = created.localId;
    await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts:update`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        localId: uid,
        customAttributes: JSON.stringify({ admin: true, role: 'owner', username: ADMIN_USERNAME })
      })
    });

    await fetch(`${fsBase}/admins?documentId=${uid}`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        fields: {
          username: { stringValue: ADMIN_USERNAME },
          role: { stringValue: 'owner' },
          createdAt: { timestampValue: new Date().toISOString() }
        }
      })
    });

    return new Response(JSON.stringify({
      success: true,
      username: ADMIN_USERNAME,
      message: 'تم إنشاء حساب المدير p666z بنجاح وأُغلق مسار التهيئة نهائياً.'
    }), { status: 201, headers });
  }
};
