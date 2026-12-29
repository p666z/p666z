/**
 * P666Z — Owner Admin Dashboard Controller
 * ------------------------------------------------------------
 * - Fixed owner username: p666z
 * - Real Firebase Auth + Firestore verification when configured
 * - Clear, honest Local Preview Mode fallback when Firebase config is pending
 * - Live Theme Manager with 1:1 miniature previews + real iframe live preview
 * - Asia/Baghdad Automatic Seasonal Scheduler with overlap priority
 * - Statistics Manager preserving real GAS/Firestore counts separately from overrides
 * - Immutable Audit Log Viewer (query limit <= 100)
 */

import { SITE_CONFIG, isFirebaseConfigured } from './config.js';
import { THEME_CATALOG, THEME_IDS, SEASONAL_THEME_IDS, createDefaultSiteConfig } from './theme-catalog.js';
import { loadThemeArtwork, resolveEffectiveTheme, formatBaghdadClock, getBaghdadDateParts } from './theme-engine.js';
import {
  getBackendMode,
  observeAdminAuth,
  signInOwner,
  signOutOwner,
  callSecureBootstrap,
  getSiteConfig,
  saveSiteConfig,
  getPublicStatsDoc,
  saveStatsOverrides,
  fetchGasStats,
  computeDisplayedStats,
  loadAuditLogs
} from './firebase-service.js';

const toastEl = document.getElementById('toast');
let toastTimer;

let siteConfig = createDefaultSiteConfig();
let statsDoc = {
  realVisitors: 0,
  realLikes: 0,
  visitorsOverride: null,
  likesOverride: null,
  useVisitorsOverride: false,
  useLikesOverride: false
};
let gasCounts = { visitors: null, likes: null };
let auditLogs = [];
let previewModalThemeId = 'default';
let isLocalPreviewSession = false;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2900);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatNum(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return new Intl.NumberFormat('en').format(Math.trunc(v));
}

function formatDate(iso) {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat('ar-IQ', {
      timeZone: 'Asia/Baghdad',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(iso));
  } catch (_) {
    return String(iso).slice(0, 16);
  }
}

/* ============================================================
   AUTH & SHELL SWITCHING
   ============================================================ */
function showAuthScreen(errorMsg = '') {
  document.getElementById('auth-screen').hidden = false;
  document.getElementById('admin-shell').hidden = true;
  const errEl = document.getElementById('auth-error');
  if (errEl) {
    if (errorMsg) {
      errEl.textContent = errorMsg;
      errEl.hidden = false;
    } else {
      errEl.hidden = true;
    }
  }
}

async function showDashboard() {
  document.getElementById('auth-screen').hidden = true;
  document.getElementById('admin-shell').hidden = false;

  const chip = document.getElementById('backend-mode-chip');
  const chipText = document.getElementById('backend-mode-text');
  const isLive = getBackendMode() === 'firebase';
  if (chip && chipText) {
    chip.className = `mode-chip ${isLive ? 'is-live' : 'is-local'}`;
    chipText.textContent = isLive ? 'Firebase متصل ومؤمّن' : 'وضع معاينة محلي (غير مرتبط)';
  }

  const warn = document.getElementById('workspace-setup-banner');
  if (warn) warn.hidden = isLive;

  await refreshAllData();
}

async function refreshAllData() {
  const [cfg, st, gas, logs] = await Promise.all([
    getSiteConfig().catch(() => createDefaultSiteConfig()),
    getPublicStatsDoc().catch(() => statsDoc),
    fetchGasStats().catch(() => ({ visitors: null, likes: null })),
    loadAuditLogs(40).catch(() => [])
  ]);
  siteConfig = cfg;
  statsDoc = st;
  gasCounts = gas;
  auditLogs = logs;

  renderOverview();
  await renderThemeManager();
  renderScheduleManager();
  renderStatsManager();
  renderAuditLogs();
}

/* ============================================================
   TAB NAVIGATION
   ============================================================ */
const TAB_TITLES = {
  dashboard: 'لوحة التحكم العامة',
  themes: 'إدارة الثيمات الاحتفالية',
  schedule: 'الجدولة التلقائية للمناسبات',
  stats: 'إدارة الإحصائيات',
  logs: 'سجل التعديلات'
};

function switchTab(tabId) {
  document.querySelectorAll('.nav-item[data-tab]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel[data-panel]').forEach(panel => {
    panel.hidden = panel.dataset.panel !== tabId;
  });
  const titleEl = document.getElementById('topbar-title');
  if (titleEl) titleEl.textContent = TAB_TITLES[tabId] || 'لوحة الإدارة';
  document.getElementById('sidebar')?.classList.remove('is-open');
}

/* ============================================================
   DASHBOARD OVERVIEW
   ============================================================ */
function renderOverview() {
  const resolved = computeDisplayedStats(statsDoc, gasCounts);
  const eff = resolveEffectiveTheme(siteConfig);
  const themeMeta = THEME_CATALOG[eff.themeId];

  document.getElementById('kpi-views').textContent = formatNum(resolved.displayedVisitors);
  document.getElementById('kpi-views-sub').textContent = resolved.visitorsOverridden
    ? `مخصّص يدوياً (الحقيقي: ${formatNum(resolved.realVisitors)})`
    : 'يعرض العدد الحقيقي المباشر';

  document.getElementById('kpi-likes').textContent = formatNum(resolved.displayedLikes);
  document.getElementById('kpi-likes-sub').textContent = resolved.likesOverridden
    ? `مخصّص يدوياً (الحقيقي: ${formatNum(resolved.realLikes)})`
    : 'يعرض العدد الحقيقي المباشر';

  document.getElementById('kpi-theme').textContent = themeMeta.nameAr;
  document.getElementById('kpi-theme-sub').textContent = eff.source === 'auto'
    ? 'مفعّل تلقائياً حسب تاريخ بغداد'
    : 'مختار يدوياً من المدير';

  document.getElementById('kpi-schedule').textContent = siteConfig.autoScheduleEnabled ? 'مفعّل' : 'متوقف';
  document.getElementById('kpi-schedule-sub').textContent = siteConfig.autoScheduleEnabled
    ? 'يتحكم تلقائياً بتبديل المناسبات'
    : 'الأولوية للثيم اليدوي المختار';

  const recentEl = document.getElementById('overview-recent-logs');
  if (recentEl) {
    if (!auditLogs.length) {
      recentEl.innerHTML = '<p style="color:var(--muted);margin:0;">لا توجد تعديلات مسجلة بعد.</p>';
    } else {
      recentEl.innerHTML = auditLogs.slice(0, 6).map(renderAuditRowHtml).join('');
    }
  }
}

/* ============================================================
   THEME MANAGER (WITH 1:1 LIVE MINIATURE SVG PREVIEWS)
   ============================================================ */
async function renderThemeManager() {
  const grid = document.getElementById('theme-grid');
  if (!grid) return;

  const eff = resolveEffectiveTheme(siteConfig);
  const artworks = {};
  await Promise.all(SEASONAL_THEME_IDS.map(async id => {
    artworks[id] = await loadThemeArtwork(id).catch(() => null);
  }));

  grid.innerHTML = THEME_IDS.map(id => {
    const meta = THEME_CATALOG[id];
    const isActive = eff.themeId === id;
    const isManualActive = siteConfig.activeTheme === id;
    const decor = artworks[id] ? artworks[id].previewDecor() : '';
    const accentBg = meta.palette[0];
    const btnColor = meta.isDark && id === 'newyear' ? '#0a1226' : '#ffffff';
    const swatches = meta.palette.map(c => `<span class="swatch" style="background:${c}" title="${c}"></span>`).join('');
    const sched = siteConfig.themeSchedules?.[id];
    const seasonNote = sched
      ? `${sched.startDay}/${sched.startMonth} – ${sched.endDay}/${sched.endMonth}`
      : meta.seasonLabel;

    return `
      <article class="theme-card ${isActive ? 'is-active' : ''}">
        <div class="preview-square pv-bg-${id}">
          ${isActive ? `<span class="pv-active-tag">${eff.source === 'auto' ? 'مفعّل تلقائياً' : 'الثيم النشط'}</span>` : ''}
          ${decor}
          <div class="pv-mini-site">
            <span class="pv-mini-mark" style="background:${accentBg};color:${btnColor};">ر</span>
            <p class="pv-mini-title">رضا الموسوي</p>
            <p class="pv-mini-handle" dir="ltr">@p666z</p>
            <span class="pv-mini-btn" style="background:${accentBg};color:${btnColor};">تابعني</span>
          </div>
        </div>
        <div class="theme-body">
          <div class="theme-head">
            <div>
              <h4>${escapeHtml(meta.nameAr)}</h4>
              <small>${escapeHtml(meta.nameEn)}</small>
            </div>
            <span class="badge ${id === 'halloween' || id === 'christmas' || id === 'newyear' ? 'badge-warn' : 'badge-muted'}">${escapeHtml(meta.badge)}</span>
          </div>
          <p class="theme-desc">${escapeHtml(meta.shortDesc)}</p>
          <div class="palette-row">
            ${swatches}
            <span class="theme-season-note">${escapeHtml(seasonNote)}</span>
          </div>
          <div class="theme-actions">
            <button class="btn btn-secondary btn-sm" type="button" data-action="preview-theme" data-theme="${id}">معاينة</button>
            ${isManualActive && !siteConfig.autoScheduleEnabled && id !== 'default'
              ? `<button class="btn btn-danger btn-sm" type="button" data-action="deactivate-theme" data-theme="${id}">إيقاف</button>`
              : `<button class="btn btn-primary btn-sm" type="button" data-action="activate-theme" data-theme="${id}">${isActive ? 'مفعّل' : 'تفعيل'}</button>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-action="preview-theme"]').forEach(btn => {
    btn.addEventListener('click', () => openPreviewModal(btn.dataset.theme));
  });
  grid.querySelectorAll('[data-action="activate-theme"]').forEach(btn => {
    btn.addEventListener('click', () => activateTheme(btn.dataset.theme));
  });
  grid.querySelectorAll('[data-action="deactivate-theme"]').forEach(btn => {
    btn.addEventListener('click', () => activateTheme('default', 'إيقاف الثيم الموسمي والعودة للهوية الأساسية'));
  });
}

async function activateTheme(themeId, customSummary = '') {
  const meta = THEME_CATALOG[themeId];
  if (!meta) return;
  const next = {
    ...siteConfig,
    activeTheme: themeId,
    // Manual activation disables auto-schedule so the owner's choice takes immediate priority
    autoScheduleEnabled: false
  };
  try {
    siteConfig = await saveSiteConfig(next, customSummary || `تفعيل ثيم ${meta.nameAr} يدوياً`, 'theme');
    auditLogs = await loadAuditLogs(40).catch(() => auditLogs);
    renderOverview();
    await renderThemeManager();
    renderScheduleManager();
    renderAuditLogs();
    showToast(`تم تفعيل ثيم ${meta.nameAr} بنجاح`);
  } catch (err) {
    showToast(err?.message || 'تعذّر حفظ الثيم');
  }
}

/* ============================================================
   LIVE IFRAME PREVIEW MODAL
   ============================================================ */
function openPreviewModal(themeId) {
  previewModalThemeId = THEME_IDS.includes(themeId) ? themeId : 'default';
  const meta = THEME_CATALOG[previewModalThemeId];
  const modal = document.getElementById('preview-modal');
  const iframe = document.getElementById('preview-iframe');
  const title = document.getElementById('preview-modal-title');
  const extLink = document.getElementById('preview-open-tab');
  const targetUrl = `../?previewTheme=${encodeURIComponent(previewModalThemeId)}`;

  if (title) title.textContent = `معاينة حية: ${meta.nameAr} (${meta.nameEn})`;
  if (iframe) iframe.src = targetUrl;
  if (extLink) extLink.href = targetUrl;
  modal.hidden = false;
}

function closePreviewModal() {
  const modal = document.getElementById('preview-modal');
  const iframe = document.getElementById('preview-iframe');
  modal.hidden = true;
  if (iframe) iframe.src = 'about:blank';
}

/* ============================================================
   AUTO SCHEDULE MANAGER (ASIA/BAGHDAD)
   ============================================================ */
function renderScheduleManager() {
  const toggle = document.getElementById('auto-schedule-toggle');
  if (toggle) toggle.checked = Boolean(siteConfig.autoScheduleEnabled);

  const today = getBaghdadDateParts();
  const simEl = document.getElementById('schedule-sim-status');
  if (simEl) {
    const eff = resolveEffectiveTheme({ ...siteConfig, autoScheduleEnabled: true });
    const meta = THEME_CATALOG[eff.themeId];
    simEl.textContent = `اليوم في بغداد (${today.day}/${today.month}/${today.year}): التفعيل التلقائي يختار "${meta.nameAr}"`;
  }

  const list = document.getElementById('schedule-list');
  if (!list) return;
  const order = siteConfig.overlapPriority?.length ? siteConfig.overlapPriority : [...SEASONAL_THEME_IDS];

  list.innerHTML = order.map((id, idx) => {
    const meta = THEME_CATALOG[id];
    const s = siteConfig.themeSchedules?.[id] || meta.defaultSchedule;
    return `
      <div class="schedule-item" data-theme="${id}">
        <div style="display:flex;align-items:center;gap:12px;">
          <label class="switch" title="تفعيل جدولة ${escapeHtml(meta.nameAr)}">
            <input type="checkbox" class="sched-enabled" ${s.enabled !== false ? 'checked' : ''}>
            <span class="switch-slider"></span>
          </label>
          <div>
            <strong style="color:var(--ink-strong);display:block;">${escapeHtml(meta.nameAr)}</strong>
            <small style="color:var(--muted);">أولوية #${idx + 1} عند التداخل</small>
          </div>
        </div>
        <div class="schedule-date-group">
          <div>
            <label>يوم البداية</label>
            <input type="number" class="sched-sd" min="1" max="31" value="${s.startDay}">
          </div>
          <div>
            <label>شهر البداية</label>
            <input type="number" class="sched-sm" min="1" max="12" value="${s.startMonth}">
          </div>
        </div>
        <div class="schedule-date-group">
          <div>
            <label>يوم النهاية</label>
            <input type="number" class="sched-ed" min="1" max="31" value="${s.endDay}">
          </div>
          <div>
            <label>شهر النهاية</label>
            <input type="number" class="sched-em" min="1" max="12" value="${s.endMonth}">
          </div>
        </div>
        <div class="priority-controls">
          <button class="btn btn-secondary btn-sm" type="button" data-move="up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="رفع الأولوية">↑</button>
          <button class="btn btn-secondary btn-sm" type="button" data-move="down" data-idx="${idx}" ${idx === order.length - 1 ? 'disabled' : ''} title="خفض الأولوية">↓</button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-move]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const nextOrder = [...(siteConfig.overlapPriority?.length ? siteConfig.overlapPriority : [...SEASONAL_THEME_IDS])];
      const swap = btn.dataset.move === 'up' ? idx - 1 : idx + 1;
      if (swap < 0 || swap >= nextOrder.length) return;
      [nextOrder[idx], nextOrder[swap]] = [nextOrder[swap], nextOrder[idx]];
      siteConfig.overlapPriority = nextOrder;
      renderScheduleManager();
    });
  });
}

async function saveScheduleFromForm() {
  const autoEnabled = Boolean(document.getElementById('auto-schedule-toggle')?.checked);
  const nextSchedules = { ...siteConfig.themeSchedules };
  const nextPriority = [];

  document.querySelectorAll('.schedule-item[data-theme]').forEach((row, idx) => {
    const id = row.dataset.theme;
    nextPriority.push(id);
    const clamp = (v, min, max, fallback) => {
      const n = Math.trunc(Number(v));
      return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    };
    nextSchedules[id] = {
      enabled: Boolean(row.querySelector('.sched-enabled')?.checked),
      startDay: clamp(row.querySelector('.sched-sd')?.value, 1, 31, 1),
      startMonth: clamp(row.querySelector('.sched-sm')?.value, 1, 12, 1),
      endDay: clamp(row.querySelector('.sched-ed')?.value, 1, 31, 1),
      endMonth: clamp(row.querySelector('.sched-em')?.value, 1, 12, 1),
      priority: (10 - idx) * 10
    };
  });

  try {
    siteConfig = await saveSiteConfig(
      { ...siteConfig, autoScheduleEnabled: autoEnabled, overlapPriority: nextPriority, themeSchedules: nextSchedules },
      autoEnabled ? 'حفظ الجدولة التلقائية وتفعيلها' : 'حفظ الجدولة التلقائية (متوقفة)',
      'schedule'
    );
    auditLogs = await loadAuditLogs(40).catch(() => auditLogs);
    renderOverview();
    await renderThemeManager();
    renderScheduleManager();
    renderAuditLogs();
    showToast('تم حفظ إعدادات الجدولة بنجاح');
  } catch (err) {
    showToast(err?.message || 'تعذّر حفظ الجدولة');
  }
}

/* ============================================================
   STATISTICS MANAGER (REAL VS OVERRIDE SEPARATION)
   ============================================================ */
function renderStatsManager() {
  const resolved = computeDisplayedStats(statsDoc, gasCounts);

  // Likes
  document.getElementById('stat-likes-real').textContent = formatNum(resolved.realLikes);
  document.getElementById('stat-likes-displayed').textContent = formatNum(resolved.displayedLikes);
  document.getElementById('stat-likes-mode').textContent = resolved.likesOverridden ? 'قيمة يدوية (Override)' : 'العدد الحقيقي';
  document.getElementById('stat-likes-mode').className = `badge ${resolved.likesOverridden ? 'badge-warn' : 'badge-accent'}`;
  document.getElementById('input-likes-new').value = resolved.displayedLikes;

  // Views
  document.getElementById('stat-views-real').textContent = formatNum(resolved.realVisitors);
  document.getElementById('stat-views-displayed').textContent = formatNum(resolved.displayedVisitors);
  document.getElementById('stat-views-mode').textContent = resolved.visitorsOverridden ? 'قيمة يدوية (Override)' : 'العدد الحقيقي';
  document.getElementById('stat-views-mode').className = `badge ${resolved.visitorsOverridden ? 'badge-warn' : 'badge-accent'}`;
  document.getElementById('input-views-new').value = resolved.displayedVisitors;
}

async function saveSingleStatOverride(kind, mode) {
  const resolved = computeDisplayedStats(statsDoc, gasCounts);
  const input = document.getElementById(kind === 'likes' ? 'input-likes-new' : 'input-views-new');
  const rawVal = Math.max(0, Math.min(100000000, Math.trunc(Number(input?.value || 0))));

  const next = {
    ...statsDoc,
    realVisitors: resolved.realVisitors,
    realLikes: resolved.realLikes
  };

  let summary = '';
  if (kind === 'likes') {
    if (mode === 'reset') {
      next.useLikesOverride = false;
      next.likesOverride = null;
      summary = 'إعادة عدد الإعجابات إلى القيمة الحقيقية';
    } else {
      next.useLikesOverride = true;
      next.likesOverride = rawVal;
      summary = `تعديل عدد الإعجابات المعروض إلى ${formatNum(rawVal)}`;
    }
  } else {
    if (mode === 'reset') {
      next.useVisitorsOverride = false;
      next.visitorsOverride = null;
      summary = 'إعادة عدد الزيارات إلى القيمة الحقيقية';
    } else {
      next.useVisitorsOverride = true;
      next.visitorsOverride = rawVal;
      summary = `تعديل عدد المشاهدات المعروض إلى ${formatNum(rawVal)}`;
    }
  }

  try {
    statsDoc = await saveStatsOverrides(next, summary);
    auditLogs = await loadAuditLogs(40).catch(() => auditLogs);
    renderOverview();
    renderStatsManager();
    renderAuditLogs();
    showToast(mode === 'reset' ? 'تمت استعادة العدد الحقيقي بنجاح' : 'تم حفظ القيمة الجديدة بنجاح');
  } catch (err) {
    showToast(err?.message || 'تعذّر حفظ الإحصائيات');
  }
}

/* ============================================================
   AUDIT LOGS
   ============================================================ */
const CATEGORY_META = {
  theme: { label: 'ثيم', cls: 'badge-accent' },
  schedule: { label: 'جدولة', cls: 'badge-info' },
  stats: { label: 'إحصائيات', cls: 'badge-warn' },
  auth: { label: 'دخول', cls: 'badge-muted' },
  system: { label: 'نظام', cls: 'badge-muted' }
};

function renderAuditRowHtml(log) {
  const cat = CATEGORY_META[log.category] || CATEGORY_META.system;
  return `
    <div class="audit-item">
      <span class="badge ${cat.cls}">${escapeHtml(cat.label)}</span>
      <div>
        <strong style="color:var(--ink-strong);display:block;font-size:13px;">${escapeHtml(log.summary || log.action)}</strong>
        <span class="audit-meta">بواسطة ${escapeHtml(log.actor || 'p666z')}</span>
      </div>
      <span class="audit-time">${escapeHtml(formatDate(log.createdAt))}</span>
    </div>
  `;
}

function renderAuditLogs() {
  const el = document.getElementById('audit-list');
  if (!el) return;
  if (!auditLogs.length) {
    el.innerHTML = '<p style="color:var(--muted);margin:0;">لا توجد سجلات تعديلات حتى الآن.</p>';
    return;
  }
  el.innerHTML = auditLogs.map(renderAuditRowHtml).join('');
}

/* ============================================================
   INITIALIZE
   ============================================================ */
function wireEvents() {
  // Sidebar tabs
  document.querySelectorAll('.nav-item[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Mobile sidebar toggle
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('is-open');
  });

  // Login form
  document.getElementById('login-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const user = document.getElementById('login-username').value;
    const pass = document.getElementById('login-password').value;
    const btn = document.getElementById('login-submit');
    btn.disabled = true;
    try {
      if (!isFirebaseConfigured()) {
        if (String(user).trim().toLowerCase() !== SITE_CONFIG.adminUsername) {
          throw new Error('اسم المستخدم الإداري الثابت هو p666z فقط.');
        }
        isLocalPreviewSession = true;
        await showDashboard();
        showToast('دخلت في وضع المعاينة المحلية (لتفعيل الحماية الخادمية اربط Firebase)');
      } else {
        await signInOwner(user, pass);
        document.getElementById('login-password').value = '';
        showToast('مرحباً بعودتك يا p666z');
      }
    } catch (err) {
      showAuthScreen(err?.message || 'فشل تسجيل الدخول');
    } finally {
      btn.disabled = false;
    }
  });

  // Local preview shortcut when Firebase not configured
  document.getElementById('enter-local-preview')?.addEventListener('click', async () => {
    if (isFirebaseConfigured()) return;
    isLocalPreviewSession = true;
    await showDashboard();
    showToast('تم فتح لوحة الإدارة في وضع المعاينة المحلية');
  });

  // Bootstrap toggle & submit
  document.getElementById('toggle-bootstrap')?.addEventListener('click', () => {
    const box = document.getElementById('bootstrap-box');
    box.hidden = !box.hidden;
  });

  document.getElementById('bootstrap-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const secret = document.getElementById('bs-secret').value;
    const pw = document.getElementById('bs-password').value;
    const status = document.getElementById('bs-status');
    const btn = document.getElementById('bs-submit');
    btn.disabled = true;
    status.hidden = true;
    try {
      if (pw.length < 10) throw new Error('اختر كلمة مرور قوية (10 أحرف على الأقل).');
      await callSecureBootstrap(secret, pw);
      status.className = 'status-banner is-ok';
      status.textContent = 'تم إنشاء حساب المدير p666z بنجاح وأُغلق مسار التهيئة نهائياً. يمكنك الآن تسجيل الدخول.';
      status.hidden = false;
      document.getElementById('bs-secret').value = '';
      document.getElementById('bs-password').value = '';
    } catch (err) {
      status.className = 'status-banner is-danger';
      status.textContent = err?.message || 'تعذّرت التهيئة الأولى.';
      status.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });

  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    if (isLocalPreviewSession) {
      isLocalPreviewSession = false;
      showAuthScreen();
      return;
    }
    await signOutOwner();
    showToast('تم تسجيل الخروج');
  });

  // Refresh button
  document.getElementById('refresh-btn')?.addEventListener('click', async () => {
    await refreshAllData();
    showToast('تم تحديث البيانات');
  });

  // Schedule save
  document.getElementById('save-schedule-btn')?.addEventListener('click', saveScheduleFromForm);

  // Statistics quick delta buttons
  document.querySelectorAll('.delta-btn[data-target][data-delta]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const current = Math.trunc(Number(target.value || 0));
      target.value = Math.max(0, current + Number(btn.dataset.delta));
    });
  });

  document.getElementById('save-likes-btn')?.addEventListener('click', () => saveSingleStatOverride('likes', 'save'));
  document.getElementById('reset-likes-btn')?.addEventListener('click', () => saveSingleStatOverride('likes', 'reset'));
  document.getElementById('save-views-btn')?.addEventListener('click', () => saveSingleStatOverride('views', 'save'));
  document.getElementById('reset-views-btn')?.addEventListener('click', () => saveSingleStatOverride('views', 'reset'));

  // Preview Modal
  document.getElementById('preview-close')?.addEventListener('click', closePreviewModal);
  document.getElementById('preview-modal')?.addEventListener('click', e => {
    if (e.target.id === 'preview-modal') closePreviewModal();
  });
  document.getElementById('preview-activate-btn')?.addEventListener('click', async () => {
    await activateTheme(previewModalThemeId);
    closePreviewModal();
  });
  document.querySelectorAll('.viewport-switch button[data-vp]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.viewport-switch button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.getElementById('preview-iframe')?.classList.toggle('is-mobile', btn.dataset.vp === 'mobile');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.getElementById('preview-modal')?.hidden) closePreviewModal();
  });
}

function initClock() {
  const el = document.getElementById('baghdad-clock');
  if (!el) return;
  const tick = () => { el.textContent = `بغداد: ${formatBaghdadClock()}`; };
  tick();
  setInterval(tick, 30000);
}

async function init() {
  wireEvents();
  initClock();

  const preNotice = document.getElementById('auth-mode-notice');
  const localBtn = document.getElementById('enter-local-preview');
  const passField = document.getElementById('login-password-group');
  if (!isFirebaseConfigured()) {
    if (preNotice) preNotice.hidden = false;
    if (localBtn) localBtn.hidden = false;
    if (passField) passField.querySelector('input').required = false;
  }

  await observeAdminAuth(async state => {
    if (state.mode === 'local-preview') {
      if (!isLocalPreviewSession) showAuthScreen();
      return;
    }
    if (state.isAdmin) {
      await showDashboard();
    } else {
      showAuthScreen(state.error || '');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
