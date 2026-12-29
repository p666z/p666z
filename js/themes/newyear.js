/**
 * P666Z — New Year SVG Artwork Pack (Lazy-Loaded)
 * Studio-grade custom vector illustrations:
 * - Multi-layered blooming fireworks (Gold & Silver)
 * - Glossy metallic balloons bouquet
 * - Festive party hat with gold stripes & pom-pom
 * - Celebration ribbons / streamers
 * - Starburst sparkles & confetti pieces
 * - Countdown decorative emblem (dynamically uses upcoming year in Baghdad time!)
 */

function getTargetNewYear() {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Baghdad',
      year: 'numeric',
      month: 'numeric'
    }).formatToParts(new Date());
    const year = Number(parts.find(p => p.type === 'year')?.value || new Date().getFullYear());
    const month = Number(parts.find(p => p.type === 'month')?.value || 1);
    return month >= 6 ? year + 1 : year;
  } catch (_) {
    return new Date().getFullYear() + 1;
  }
}

export const newyearArtwork = {
  id: 'newyear',

  fireworkGold: `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="ny-fw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff4bd" stop-opacity="0.72"/>
          <stop offset="40%" stop-color="#f2c96b" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#f2c96b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="88" fill="url(#ny-fw-glow)"/>
      <g stroke-linecap="round">
        <line x1="100" y1="100" x2="100" y2="16" stroke="#ffdf7d" stroke-width="2.4" stroke-dasharray="14 6 4 10"/>
        <line x1="100" y1="100" x2="100" y2="184" stroke="#f2c96b" stroke-width="2.2" stroke-dasharray="12 6 4 10"/>
        <line x1="100" y1="100" x2="16" y2="100" stroke="#e2eaf5" stroke-width="2.2" stroke-dasharray="12 6 4 10"/>
        <line x1="100" y1="100" x2="184" y2="100" stroke="#ffdf7d" stroke-width="2.4" stroke-dasharray="14 6 4 10"/>
        <line x1="100" y1="100" x2="40" y2="40" stroke="#ffdf7d" stroke-width="2" stroke-dasharray="12 6 4 8"/>
        <line x1="100" y1="100" x2="160" y2="40" stroke="#dbe7f5" stroke-width="2" stroke-dasharray="10 6 4 8"/>
        <line x1="100" y1="100" x2="40" y2="160" stroke="#dbe7f5" stroke-width="2" stroke-dasharray="10 6 4 8"/>
        <line x1="100" y1="100" x2="160" y2="160" stroke="#f2c96b" stroke-width="2.2" stroke-dasharray="12 6 4 8"/>
        <line x1="100" y1="100" x2="68" y2="22" stroke="#f8dfa0" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="132" y2="22" stroke="#f8dfa0" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="178" y2="68" stroke="#c8d8ee" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="178" y2="132" stroke="#f8dfa0" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="132" y2="178" stroke="#c8d8ee" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="68" y2="178" stroke="#f8dfa0" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="22" y2="132" stroke="#c8d8ee" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
        <line x1="100" y1="100" x2="22" y2="68" stroke="#f8dfa0" stroke-width="1.6" stroke-dasharray="8 8 3 8"/>
      </g>
      <g fill="#fff4bd">
        <circle cx="100" cy="14" r="3.4"/>
        <circle cx="186" cy="100" r="3.2"/>
        <circle cx="100" cy="186" r="3"/>
        <circle cx="14" cy="100" r="3"/>
        <circle cx="38" cy="38" r="2.6"/>
        <circle cx="162" cy="38" r="2.8"/>
        <circle cx="162" cy="162" r="2.8"/>
        <circle cx="38" cy="162" r="2.6"/>
      </g>
      <circle cx="100" cy="100" r="6" fill="#ffffff"/>
    </svg>
  `,

  balloons: `
    <svg viewBox="0 0 150 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="ny-bal-gold" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#fff4bf"/>
          <stop offset="45%" stop-color="#e8be5a"/>
          <stop offset="100%" stop-color="#8c6216"/>
        </radialGradient>
        <radialGradient id="ny-bal-silver" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </radialGradient>
        <radialGradient id="ny-bal-navy" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#6b8dd6"/>
          <stop offset="50%" stop-color="#27407a"/>
          <stop offset="100%" stop-color="#0f1c3d"/>
        </radialGradient>
      </defs>
      <!-- Strings -->
      <path d="M52 118 Q62 152 74 202" stroke="#dbe4f0" stroke-width="1.3" opacity="0.6"/>
      <path d="M100 108 Q88 152 76 202" stroke="#f2c96b" stroke-width="1.3" opacity="0.7"/>
      <path d="M74 96 Q76 146 75 202" stroke="#e2e8f0" stroke-width="1.3" opacity="0.65"/>
      <!-- Back Navy Balloon -->
      <ellipse cx="48" cy="78" rx="28" ry="35" transform="rotate(-12 48 78)" fill="url(#ny-bal-navy)" stroke="#8faae0" stroke-width="1"/>
      <ellipse cx="38" cy="64" rx="5" ry="11" transform="rotate(-12 38 64)" fill="#fff" opacity="0.3"/>
      <!-- Back Silver Balloon -->
      <ellipse cx="102" cy="68" rx="27" ry="34" transform="rotate(14 102 68)" fill="url(#ny-bal-silver)"/>
      <ellipse cx="94" cy="54" rx="5" ry="10" transform="rotate(14 94 54)" fill="#fff" opacity="0.5"/>
      <!-- Front Gold Balloon -->
      <ellipse cx="75" cy="56" rx="31" ry="39" fill="url(#ny-bal-gold)" stroke="#ffe599" stroke-width="1"/>
      <path d="M71 95 L79 95 L75 101 Z" fill="#b88825"/>
      <ellipse cx="63" cy="40" rx="6.5" ry="13" transform="rotate(-16 63 40)" fill="#fff" opacity="0.55"/>
      <circle cx="88" cy="50" r="2.2" fill="#fff" opacity="0.8"/>
    </svg>
  `,

  partyHat: `
    <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ny-hat-bg" x1="25" y1="20" x2="85" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#355294"/>
          <stop offset="55%" stop-color="#172752"/>
          <stop offset="100%" stop-color="#0a1226"/>
        </linearGradient>
        <linearGradient id="ny-hat-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0a6"/>
          <stop offset="100%" stop-color="#d49e2a"/>
        </linearGradient>
      </defs>
      <path d="M22 86 L55 18 L88 86 Q55 96 22 86 Z" fill="url(#ny-hat-bg)" stroke="#f2c96b" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Diagonal Gold Stripes -->
      <path d="M36 58 Q55 64 74 58 L78 66 Q55 73 32 66 Z" fill="url(#ny-hat-gold)"/>
      <path d="M44 40 Q55 44 66 40 L69 47 Q55 52 41 47 Z" fill="#dbe4f0" opacity="0.85"/>
      <!-- Trim -->
      <path d="M20 84 Q55 96 90 84" stroke="url(#ny-hat-gold)" stroke-width="6" stroke-linecap="round"/>
      <!-- Starburst Pom-pom -->
      <path d="M55 4 L58.5 13 L68 13.5 L60.5 19.5 L63 29 L55 23.5 L47 29 L49.5 19.5 L42 13.5 L51.5 13 Z" fill="url(#ny-hat-gold)" stroke="#fff7d6" stroke-width="1"/>
      <circle cx="48" cy="76" r="2.2" fill="#fff0a6"/>
      <circle cx="64" cy="78" r="2" fill="#dbe4f0"/>
    </svg>
  `,

  sparkles: `
    <svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M45 8 L51 34 L77 40 L51 46 L45 72 L39 46 L13 40 L39 34 Z" fill="#f7d67c"/>
      <path d="M72 12 L74.5 22 L84.5 24.5 L74.5 27 L72 37 L69.5 27 L59.5 24.5 L69.5 22 Z" fill="#dbe6f5"/>
      <path d="M20 58 L22 66 L30 68 L22 70 L20 78 L18 70 L10 68 L18 66 Z" fill="#ffe7a3"/>
    </svg>
  `,

  ribbon: `
    <svg viewBox="0 0 220 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 42 C48 8 76 74 114 40 C152 6 180 68 212 34" stroke="#f2c96b" stroke-width="5" stroke-linecap="round" opacity="0.88"/>
      <path d="M14 58 C56 26 88 86 128 50 C166 16 190 72 214 48" stroke="#dbe4f0" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 0" opacity="0.72"/>
      <circle cx="64" cy="24" r="3.4" fill="#fff0a6"/>
      <circle cx="154" cy="64" r="3" fill="#e2eaf5"/>
    </svg>
  `,

  countdownBadge(year) {
    return `
      <svg viewBox="0 0 180 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ny-yr-grad" x1="0" y1="0" x2="180" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fff0a6"/>
            <stop offset="50%" stop-color="#e5b84b"/>
            <stop offset="100%" stop-color="#c9d6e8"/>
          </linearGradient>
        </defs>
        <rect x="4" y="6" width="172" height="64" rx="18" fill="rgba(16,28,58,0.72)" stroke="url(#ny-yr-grad)" stroke-width="1.6"/>
        <text x="90" y="26" text-anchor="middle" fill="#cbd5e1" font-family="DM Sans, sans-serif" font-size="9" letter-spacing="3">HAPPY NEW YEAR</text>
        <text x="90" y="56" text-anchor="middle" fill="url(#ny-yr-grad)" font-family="DM Sans, sans-serif" font-size="28" font-weight="700" letter-spacing="5">${year}</text>
      </svg>
    `;
  },

  buildStage() {
    const targetYear = getTargetNewYear();
    const confetti = Array.from({ length: 20 }, (_, i) => {
      const left = ((i * 47 + 9) % 96) + 2;
      const delay = ((i * 0.9) % 9).toFixed(1);
      const dur = (9 + (i % 6) * 1.9).toFixed(1);
      const colors = ['#f2c96b', '#dbe4f0', '#ffdf7d', '#8fb1eb', '#ffffff'];
      const color = colors[i % colors.length];
      const w = i % 2 === 0 ? 10 : 6;
      const h = i % 2 === 0 ? 4 : 6;
      const rad = i % 2 === 0 ? '2px' : '50%';
      return `<span class="ny-confetti-piece" style="left:${left}%;width:${w}px;height:${h}px;background:${color};border-radius:${rad};animation-delay:-${delay}s;animation-duration:${dur}s"></span>`;
    }).join('');
    return `
      <div class="season-layer ny-stage" aria-hidden="true">
        <div class="ny-confetti-field">${confetti}</div>
        <div class="ny-firework ny-fw-1">${this.fireworkGold}</div>
        <div class="ny-firework ny-fw-2">${this.fireworkGold}</div>
        <div class="ny-firework ny-fw-3">${this.fireworkGold}</div>
        <div class="ny-balloons-corner">${this.balloons}</div>
        <div class="ny-ribbon-top">${this.ribbon}</div>
        <div class="ny-ribbon-bottom">${this.ribbon}</div>
        <div class="ny-countdown-badge">${this.countdownBadge(targetYear)}</div>
      </div>
    `;
  },

  logoMarkAttachment() {
    return `<span class="logo-hat ny-logo-hat" aria-hidden="true">${this.partyHat}</span>`;
  },

  logoNameAttachment() {
    return `<span class="logo-accent-icon ny-logo-sparkle" aria-hidden="true">${this.sparkles}</span>`;
  },

  portraitAttachment() {
    return `<span class="portrait-hat ny-portrait-hat" aria-hidden="true">${this.partyHat}</span>`;
  },

  cardSticker() {
    return `<span class="card-corner-sticker ny-card-sparkle" aria-hidden="true">${this.sparkles}</span>`;
  },

  previewDecor() {
    const targetYear = getTargetNewYear();
    return `
      <div class="pv-decor pv-ny">
        <div class="pv-fw-1">${this.fireworkGold}</div>
        <div class="pv-fw-2">${this.fireworkGold}</div>
        <div class="pv-balloons">${this.balloons}</div>
        <div class="pv-party-hat">${this.partyHat}</div>
        <div class="pv-badge">${this.countdownBadge(targetYear)}</div>
      </div>
    `;
  }
};
