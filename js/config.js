/**
 * P666Z Site & Backend Configuration
 * ------------------------------------------------------------
 * Public client configuration only. NEVER put passwords,
 * admin secrets, or service account private keys in this file.
 *
 * Replace the placeholder firebaseConfig values with your real
 * Firebase Web App config from:
 * Firebase Console -> Project Settings -> Your Apps -> Web App
 */

export const SITE_CONFIG = {
  brandName: 'رضا الموسوي',
  brandMarkLetter: 'ر',
  latinName: 'Reza Al Moussawi',
  handle: '@p666z',
  adminUsername: 'p666z',
  // Firebase Auth requires an email identifier internally.
  // The owner always signs in with username "p666z" in the UI.
  adminAuthEmail: 'p666z@admin.p666z.local',
  timezone: 'Asia/Baghdad',
  // Existing live Google Apps Script endpoint (preserves real visits & likes)
  gasUrl: 'https://script.google.com/macros/s/AKfycbwEd1GQnzYY_IYsc-T-0LWtGbXf4VmxSOKYWzTvn49y-m66NeMiC7PSLgyJL6NJ1DCt/exec',
  // Optional Cloudflare Worker / Cloud Function endpoint for secure first-time bootstrap
  // Leave empty until deployed. Example: 'https://p666z-admin.your-subdomain.workers.dev'
  bootstrapEndpoint: '',
  // GitHub Pages base path detection
  siteBasePath: '/p666z/',
  socials: {
    instagram: 'https://instagram.com/p666z',
    telegram: 'https://t.me/lJJ2l',
    channel: 'https://t.me/z88zy/2',
    tiktok: 'https://vt.tiktok.com/ZSaJ7Meco/'
  },
  // Local bundled portrait (faster & reliable) with remote fallback
  portraitSrc: 'assets/profile.webp',
  portraitFallback: 'https://files.catbox.moe/ebui67.webp'
};

/**
 * Firebase Web App Configuration (PUBLIC identifiers only).
 * Set `enabled: true` after pasting your real Firebase project config.
 * When `enabled` is false (or apiKey is still a placeholder), the site
 * gracefully runs on local preview state + live Google Apps Script stats
 * without throwing console errors, and the Admin Dashboard clearly displays
 * a setup banner explaining how to connect live Firebase Auth & Firestore.
 */
export const FIREBASE_CONFIG = {
  enabled: false,
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: ''
};

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.enabled &&
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.authDomain &&
    FIREBASE_CONFIG.projectId &&
    FIREBASE_CONFIG.appId
  );
}
