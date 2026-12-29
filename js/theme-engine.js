/**
 * P666Z Theme Engine
 * - Resolves active theme using Asia/Baghdad timezone & overlap priority
 * - Lazy-loads ONLY the active theme's CSS file and SVG artwork module
 * - Transforms brand logo, portrait frame, profile card sticker & background stage
 * - Supports live preview via ?previewTheme=<id> without mutating live config
 */

import { THEME_CATALOG, THEME_IDS, SEASONAL_THEME_IDS, DEFAULT_OVERLAP_PRIORITY } from './theme-catalog.js';
import { SITE_CONFIG } from './config.js';

const artworkCache = new Map();
let currentAppliedTheme = null;

/**
 * Returns today's { year, month (1-12), day (1-31) } in Asia/Baghdad timezone.
 */
export function getBaghdadDateParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: SITE_CONFIG.timezone || 'Asia/Baghdad',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const parts = formatter.formatToParts(date);
  return {
    year: Number(parts.find(p => p.type === 'year')?.value),
    month: Number(parts.find(p => p.type === 'month')?.value),
    day: Number(parts.find(p => p.type === 'day')?.value)
  };
}

/**
 * Formats live Baghdad date/time nicely in Arabic.
 */
export function formatBaghdadClock(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('ar-IQ', {
      timeZone: SITE_CONFIG.timezone || 'Asia/Baghdad',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  } catch (_) {
    return date.toLocaleString('ar');
  }
}

/**
 * Checks whether a recurring MM-DD schedule range (or optional YYYY-MM-DD range)
 * matches the given Baghdad date. Handles year-wrap ranges like Dec 28 -> Jan 5.
 */
export function isScheduleActive(schedule, baghdadParts = getBaghdadDateParts()) {
  if (!schedule || schedule.enabled === false) return false;

  const { year, month, day } = baghdadParts;
  const isoToday = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  if (schedule.startDate && schedule.endDate) {
    return isoToday >= schedule.startDate && isoToday <= schedule.endDate;
  }

  const sm = Number(schedule.startMonth);
  const sd = Number(schedule.startDay);
  const em = Number(schedule.endMonth);
  const ed = Number(schedule.endDay);
  if (!sm || !sd || !em || !ed) return false;

  const current = month * 100 + day;
  const start = sm * 100 + sd;
  const end = em * 100 + ed;

  if (start <= end) {
    return current >= start && current <= end;
  }
  // Year-wrap range (e.g. 12/28 -> 01/05)
  return current >= start || current <= end;
}

/**
 * Computes the effective theme ID from siteConfig + URL preview override.
 */
export function resolveEffectiveTheme(siteConfig, date = new Date()) {
  const params = new URLSearchParams(window.location.search);
  const previewParam = params.get('previewTheme');
  if (previewParam && THEME_IDS.includes(previewParam)) {
    return { themeId: previewParam, source: 'preview' };
  }

  if (siteConfig?.autoScheduleEnabled) {
    const today = getBaghdadDateParts(date);
    const schedules = siteConfig.themeSchedules || {};
    const priorityOrder = Array.isArray(siteConfig.overlapPriority) && siteConfig.overlapPriority.length
      ? siteConfig.overlapPriority
      : DEFAULT_OVERLAP_PRIORITY;

    const activeMatches = SEASONAL_THEME_IDS.filter(id => isScheduleActive(schedules[id], today));
    if (activeMatches.length > 0) {
      activeMatches.sort((a, b) => {
        const idxA = priorityOrder.indexOf(a);
        const idxB = priorityOrder.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return Number(schedules[b]?.priority || 0) - Number(schedules[a]?.priority || 0);
      });
      return { themeId: activeMatches[0], source: 'auto' };
    }
  }

  const manual = siteConfig?.activeTheme;
  if (manual && THEME_IDS.includes(manual)) {
    return { themeId: manual, source: 'manual' };
  }

  return { themeId: 'default', source: 'default' };
}

/**
 * Lazy-loads the artwork JS module for a seasonal theme (cached after first load).
 */
export async function loadThemeArtwork(themeId) {
  if (!themeId || themeId === 'default' || !SEASONAL_THEME_IDS.includes(themeId)) {
    return null;
  }
  if (artworkCache.has(themeId)) {
    return artworkCache.get(themeId);
  }
  const mod = await import(`./themes/${themeId}.js`);
  const key = `${themeId}Artwork`;
  const artwork = mod[key] || mod.default || null;
  if (artwork) artworkCache.set(themeId, artwork);
  return artwork;
}

/**
 * Loads ONLY the requested seasonal stylesheet and removes any previous season CSS.
 */
function ensureThemeStylesheet(themeId, basePath = '') {
  const existing = document.getElementById('season-css');
  if (!themeId || themeId === 'default') {
    if (existing) existing.remove();
    return Promise.resolve();
  }
  const targetHref = `${basePath}css/themes/${themeId}.css`;
  if (existing && existing.getAttribute('href') === targetHref) {
    return Promise.resolve();
  }
  return new Promise(resolve => {
    const link = document.createElement('link');
    link.id = 'season-css';
    link.rel = 'stylesheet';
    link.href = targetHref;
    link.onload = () => {
      if (existing) existing.remove();
      resolve();
    };
    link.onerror = () => {
      if (existing) existing.remove();
      resolve();
    };
    document.head.appendChild(link);
  });
}

/**
 * Applies a theme visually to the public document.
 */
export async function applyTheme(themeId, { source = 'manual', basePath = '' } = {}) {
  const validId = THEME_IDS.includes(themeId) ? themeId : 'default';
  const meta = THEME_CATALOG[validId];
  const root = document.documentElement;

  const [, artwork] = await Promise.all([
    ensureThemeStylesheet(validId, basePath),
    loadThemeArtwork(validId).catch(() => null)
  ]);

  currentAppliedTheme = validId;
  root.dataset.season = validId;

  // Manage light/dark mode toggle visibility
  const toggleBtn = document.getElementById('theme-toggle');
  if (validId === 'default') {
    let saved = null;
    try { saved = localStorage.getItem('p666z-theme'); } catch (_) {}
    const mode = saved === 'dark' || saved === 'light'
      ? saved
      : (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.dataset.theme = mode;
    if (toggleBtn) toggleBtn.hidden = false;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      mode === 'dark' ? meta.themeColorDark : meta.themeColor
    );
  } else {
    root.dataset.theme = meta.isDark ? 'dark' : 'light';
    if (toggleBtn) toggleBtn.hidden = true;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', meta.themeColor);
  }

  // Inject seasonal background stage (cleared on default)
  const stage = document.getElementById('season-stage');
  if (stage) {
    stage.innerHTML = artwork ? artwork.buildStage() : '';
  }

  // Seasonal Logo Transformation
  const logoSlot = document.getElementById('brand-logo-slot');
  const nameSlot = document.getElementById('brand-name-slot');
  const portraitSlot = document.getElementById('portrait-hat-slot');
  const cardStickerSlot = document.getElementById('card-sticker-slot');

  if (logoSlot) logoSlot.innerHTML = artwork ? artwork.logoMarkAttachment() : '';
  if (nameSlot) nameSlot.innerHTML = artwork ? artwork.logoNameAttachment() : '';
  if (portraitSlot) portraitSlot.innerHTML = artwork ? artwork.portraitAttachment() : '';
  if (cardStickerSlot) cardStickerSlot.innerHTML = artwork ? artwork.cardSticker() : '';

  // Seasonal greeting in hero eyebrow
  const eyebrowText = document.getElementById('hero-eyebrow-text');
  if (eyebrowText) eyebrowText.textContent = meta.greeting;

  // Footer seasonal pill
  const footerPill = document.getElementById('footer-season-pill');
  if (footerPill) {
    if (validId !== 'default') {
      footerPill.textContent = `موسم ${meta.nameAr}`;
      footerPill.classList.add('is-visible');
    } else {
      footerPill.textContent = '';
      footerPill.classList.remove('is-visible');
    }
  }

  // Preview Banner (when opened via Theme Manager Preview button)
  const previewBanner = document.getElementById('preview-banner');
  const previewLabel = document.getElementById('preview-banner-label');
  if (previewBanner && previewLabel) {
    if (source === 'preview') {
      previewLabel.textContent = `معاينة حية: ثيم ${meta.nameAr}`;
      previewBanner.hidden = false;
    } else {
      previewBanner.hidden = true;
    }
  }

  return validId;
}

export function getCurrentAppliedTheme() {
  return currentAppliedTheme || 'default';
}
