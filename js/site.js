/**
 * P666Z — Public Site Controller
 * Preserves all original features (copy handle, portrait fallback, mobile nav,
 * section spy, dark/light toggle, live visits & likes via GAS) and adds:
 * - Real-time Firestore theme & override sync
 * - Lazy-loaded seasonal theme engine with Asia/Baghdad auto-scheduling
 */

import { SITE_CONFIG } from './config.js';
import { createDefaultSiteConfig } from './theme-catalog.js';
import { resolveEffectiveTheme, applyTheme } from './theme-engine.js';
import {
  subscribeSiteConfig,
  subscribePublicStats,
  computeDisplayedStats,
  fetchGasStats,
  recordGasVisit,
  submitGasLike
} from './firebase-service.js';

const root = document.documentElement;
const toastEl = document.getElementById('toast');
let toastTimer;

let currentSiteConfig = createDefaultSiteConfig();
let currentStatsDoc = {
  realVisitors: 0,
  realLikes: 0,
  visitorsOverride: null,
  likesOverride: null,
  useVisitorsOverride: false,
  useLikesOverride: false
};
let gasCounts = { visitors: null, likes: null };

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2700);
}

function formatCount(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return '—';
  return new Intl.NumberFormat('en', {
    notation: num >= 100000 ? 'compact' : 'standard',
    maximumFractionDigits: 1
  }).format(num);
}

function renderCounts() {
  const resolved = computeDisplayedStats(currentStatsDoc, gasCounts);
  const visitorsText = resolved.displayedVisitors > 0 || resolved.visitorsOverridden
    ? formatCount(resolved.displayedVisitors)
    : '—';
  const likesText = resolved.displayedLikes > 0 || resolved.likesOverridden
    ? formatCount(resolved.displayedLikes)
    : '—';

  document.querySelectorAll('[data-stat="visitors"]').forEach(el => {
    el.textContent = visitorsText;
  });
  document.querySelectorAll('[data-stat="likes"]').forEach(el => {
    el.textContent = likesText;
  });
}

function initModeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const updateLabel = () => {
    const isDark = root.dataset.theme === 'dark';
    const next = isDark ? 'الفاتح' : 'الداكن';
    button.setAttribute('aria-label', `التبديل إلى الوضع ${next}`);
    button.setAttribute('title', `التبديل إلى الوضع ${next}`);
    if (root.dataset.season === 'default') {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#111512' : '#f5f2eb');
    }
  };
  button.addEventListener('click', () => {
    if (root.dataset.season && root.dataset.season !== 'default') return;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('p666z-theme', root.dataset.theme); } catch (_) {}
    updateLabel();
  });
  updateLabel();
}

function initMobileNav() {
  const button = document.getElementById('menu-toggle');
  const nav = document.getElementById('mobile-nav');
  if (!button || !nav) return;
  const close = () => {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'فتح قائمة التنقل');
    nav.hidden = true;
  };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
    nav.hidden = !open;
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => {
    if (!nav.hidden && !nav.contains(e.target) && !button.contains(e.target)) close();
  });
}

function initSectionNavigation() {
  const sections = [...document.querySelectorAll('.page-section[id]')];
  const links = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a')];
  if (!('IntersectionObserver' in window) || !sections.length || !links.length) return;
  const observer = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach(link => {
      const active = link.getAttribute('href') === `#${visible.target.id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.15, 0.4] });
  sections.forEach(section => observer.observe(section));
}

async function copyHandle() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(SITE_CONFIG.handle);
    } else {
      const field = document.createElement('textarea');
      field.value = SITE_CONFIG.handle;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('copy unavailable');
    }
    showToast(`تم نسخ المعرّف ${SITE_CONFIG.handle}`);
  } catch (_) {
    showToast('تعذّر النسخ، جرّب تحديد المعرّف يدوياً');
  }
}

function initCopyButtons() {
  document.getElementById('copy-username')?.addEventListener('click', copyHandle);
  document.getElementById('copy-handle')?.addEventListener('click', copyHandle);
}

function initProfileImageFallback() {
  const image = document.querySelector('.portrait[data-fallback]');
  if (!image) return;
  const useFallback = () => {
    const fallback = image.dataset.fallback;
    image.dataset.fallback = '';
    if (fallback) image.src = fallback;
  };
  if (image.complete && image.naturalWidth === 0) useFallback();
  else image.addEventListener('error', useFallback, { once: true });
}

function initLikeButton() {
  const button = document.getElementById('like-btn');
  if (!button) return;
  try {
    if (localStorage.getItem('p666z-has-liked') === 'true') {
      button.classList.add('is-liked');
      button.setAttribute('aria-pressed', 'true');
    }
  } catch (_) {}

  button.addEventListener('click', async () => {
    try {
      if (localStorage.getItem('p666z-has-liked') === 'true') {
        showToast('شكراً لك، سبق وأعجبت بالصفحة');
        return;
      }
    } catch (_) {}

    button.disabled = true;
    try {
      const updated = await submitGasLike();
      button.classList.add('is-liked', 'pop');
      button.setAttribute('aria-pressed', 'true');
      setTimeout(() => button.classList.remove('pop'), 500);
      try { localStorage.setItem('p666z-has-liked', 'true'); } catch (_) {}
      if (Number.isFinite(updated)) {
        gasCounts.likes = updated;
        renderCounts();
      } else {
        gasCounts = await fetchGasStats();
        renderCounts();
      }
      showToast('شكراً لإعجابك ودعمك');
    } catch (_) {
      showToast('تعذّر تسجيل الإعجاب الآن، حاول لاحقاً');
    } finally {
      button.disabled = false;
    }
  });
}

async function syncThemeFromConfig(config) {
  currentSiteConfig = config || createDefaultSiteConfig();
  const { themeId, source } = resolveEffectiveTheme(currentSiteConfig);
  await applyTheme(themeId, { source, basePath: '' });
}

async function init() {
  initProfileImageFallback();
  initModeToggle();
  initMobileNav();
  initSectionNavigation();
  initCopyButtons();
  initLikeButton();

  // Apply immediate preview/default theme before remote config finishes
  await syncThemeFromConfig(currentSiteConfig);

  // Listen for real-time site config & stats overrides
  subscribeSiteConfig(cfg => { syncThemeFromConfig(cfg); });
  subscribePublicStats(doc => {
    currentStatsDoc = doc;
    renderCounts();
  });

  // Load existing real visits & likes from GAS without losing historical data
  fetchGasStats().then(data => {
    gasCounts = data;
    renderCounts();
  }).catch(() => {});

  // Skip recording a visit when opened inside Admin Dashboard live preview
  const isPreview = new URLSearchParams(window.location.search).has('previewTheme');
  if (!isPreview) {
    recordGasVisit();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
