/**
 * P666Z — Spring Blossom SVG Artwork Pack (Lazy-Loaded)
 * Studio-grade custom vector illustrations:
 * - Layered cherry blossom blooms with golden stamens
 * - Graceful animated butterflies (soft flapping wings)
 * - Fresh pastel tulips
 * - Flowering branch corner garland
 * - Falling sakura petals
 */

export const springArtwork = {
  id: 'spring',

  blossom: `
    <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="sp-petal" cx="50%" cy="25%" r="72%">
          <stop offset="0%" stop-color="#fff4f7"/>
          <stop offset="65%" stop-color="#f7b2c6"/>
          <stop offset="100%" stop-color="#e47395"/>
        </radialGradient>
      </defs>
      <g transform="translate(55,55)">
        <path d="M0 -4 C-14 -16 -22 -36 -4 -44 L0 -36 L4 -44 C22 -36 14 -16 0 -4 Z" fill="url(#sp-petal)" stroke="#d16083" stroke-width="1"/>
        <path d="M0 -4 C-14 -16 -22 -36 -4 -44 L0 -36 L4 -44 C22 -36 14 -16 0 -4 Z" fill="url(#sp-petal)" stroke="#d16083" stroke-width="1" transform="rotate(72)"/>
        <path d="M0 -4 C-14 -16 -22 -36 -4 -44 L0 -36 L4 -44 C22 -36 14 -16 0 -4 Z" fill="url(#sp-petal)" stroke="#d16083" stroke-width="1" transform="rotate(144)"/>
        <path d="M0 -4 C-14 -16 -22 -36 -4 -44 L0 -36 L4 -44 C22 -36 14 -16 0 -4 Z" fill="url(#sp-petal)" stroke="#d16083" stroke-width="1" transform="rotate(216)"/>
        <path d="M0 -4 C-14 -16 -22 -36 -4 -44 L0 -36 L4 -44 C22 -36 14 -16 0 -4 Z" fill="url(#sp-petal)" stroke="#d16083" stroke-width="1" transform="rotate(288)"/>
        <circle cx="0" cy="0" r="10" fill="#fce1e9"/>
        <circle cx="0" cy="0" r="5" fill="#f2b84b"/>
        <circle cx="-7" cy="-5" r="2" fill="#e89a2c"/>
        <circle cx="7" cy="-5" r="2" fill="#e89a2c"/>
        <circle cx="5" cy="7" r="2" fill="#e89a2c"/>
        <circle cx="-5" cy="7" r="2" fill="#e89a2c"/>
      </g>
    </svg>
  `,

  butterfly: `
    <svg viewBox="0 0 110 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sp-wing-1" x1="12" y1="12" x2="55" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffd4e3"/>
          <stop offset="55%" stop-color="#e47c9b"/>
          <stop offset="100%" stop-color="#87b89f"/>
        </linearGradient>
      </defs>
      <g class="sp-wing-l">
        <path d="M53 42 C38 14 10 12 12 36 C13 48 34 50 53 46 Z" fill="url(#sp-wing-1)" stroke="#b34d6c" stroke-width="1.3"/>
        <path d="M53 48 C34 52 22 68 32 76 C44 82 52 64 53 50 Z" fill="#f2a2bc" stroke="#b34d6c" stroke-width="1.2"/>
        <circle cx="28" cy="30" r="3.2" fill="#fff" opacity="0.72"/>
      </g>
      <g class="sp-wing-r">
        <path d="M57 42 C72 14 100 12 98 36 C97 48 76 50 57 46 Z" fill="url(#sp-wing-1)" stroke="#b34d6c" stroke-width="1.3"/>
        <path d="M57 48 C76 52 88 68 78 76 C66 82 58 64 57 50 Z" fill="#f2a2bc" stroke="#b34d6c" stroke-width="1.2"/>
        <circle cx="82" cy="30" r="3.2" fill="#fff" opacity="0.72"/>
      </g>
      <ellipse cx="55" cy="48" rx="3.4" ry="18" fill="#4f3d44"/>
      <path d="M53 31 C48 20 42 18 39 20 M57 31 C62 20 68 18 71 20" stroke="#4f3d44" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,

  tulip: `
    <svg viewBox="0 0 90 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M45 64 V130" stroke="#4d8f72" stroke-width="5" stroke-linecap="round"/>
      <path d="M45 108 C22 104 14 82 22 68 C34 80 42 92 45 108 Z" fill="#64ab8b" stroke="#316950" stroke-width="1.4"/>
      <path d="M45 114 C68 108 76 86 68 74 C56 84 48 98 45 114 Z" fill="#4d8f72" stroke="#316950" stroke-width="1.4"/>
      <path d="M26 42 C26 24 45 12 45 12 C45 12 64 24 64 42 C64 58 55 68 45 68 C35 68 26 58 26 42 Z" fill="#f49ab4" stroke="#bd5072" stroke-width="1.6"/>
      <path d="M26 42 C34 32 45 36 45 68 C35 68 26 58 26 42 Z" fill="#e47395"/>
      <path d="M64 42 C56 32 45 36 45 68 C55 68 64 58 64 42 Z" fill="#ffc4d6"/>
    </svg>
  `,

  branch: `
    <svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M0 24 C64 28 128 52 228 84" stroke="#6e4b40" stroke-width="4" stroke-linecap="round"/>
      <path d="M84 36 C96 20 118 14 134 18" stroke="#6e4b40" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="translate(44,24) scale(0.32)">
        <circle cx="0" cy="-22" r="18" fill="#ffc9da"/><circle cx="21" cy="-7" r="18" fill="#f7a8c2"/>
        <circle cx="13" cy="18" r="18" fill="#ffc9da"/><circle cx="-13" cy="18" r="18" fill="#f7a8c2"/>
        <circle cx="-21" cy="-7" r="18" fill="#ffc9da"/><circle cx="0" cy="0" r="10" fill="#f2b84b"/>
      </g>
      <g transform="translate(124,22) scale(0.36)">
        <circle cx="0" cy="-22" r="18" fill="#ffe1ea"/><circle cx="21" cy="-7" r="18" fill="#f7a8c2"/>
        <circle cx="13" cy="18" r="18" fill="#ffe1ea"/><circle cx="-13" cy="18" r="18" fill="#f7a8c2"/>
        <circle cx="-21" cy="-7" r="18" fill="#ffe1ea"/><circle cx="0" cy="0" r="10" fill="#f2b84b"/>
      </g>
      <g transform="translate(168,60) scale(0.28)">
        <circle cx="0" cy="-22" r="18" fill="#ffc9da"/><circle cx="21" cy="-7" r="18" fill="#e47c9b"/>
        <circle cx="13" cy="18" r="18" fill="#ffc9da"/><circle cx="-13" cy="18" r="18" fill="#e47c9b"/>
        <circle cx="-21" cy="-7" r="18" fill="#ffc9da"/><circle cx="0" cy="0" r="10" fill="#f2b84b"/>
      </g>
      <path d="M98 44 C110 42 120 50 116 62 C104 58 98 52 98 44 Z" fill="#64ab8b"/>
      <path d="M196 72 C206 60 220 62 224 74 C212 78 202 78 196 72 Z" fill="#4d8f72"/>
    </svg>
  `,

  petal: `
    <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14 2 C24 2 26 14 14 22 C2 14 4 2 14 2 Z" fill="#f9b8cc" opacity="0.88"/>
    </svg>
  `,

  buildStage() {
    const petals = Array.from({ length: 16 }, (_, i) => {
      const left = ((i * 51 + 4) % 95) + 2;
      const delay = ((i * 1.1) % 9).toFixed(1);
      const dur = (10 + (i % 5) * 2.2).toFixed(1);
      const size = 14 + (i % 3) * 6;
      return `<span class="sp-falling-petal" style="left:${left}%;width:${size}px;height:${size}px;animation-delay:-${delay}s;animation-duration:${dur}s">${this.petal}</span>`;
    }).join('');
    return `
      <div class="season-layer sp-stage" aria-hidden="true">
        <div class="sp-petals-field">${petals}</div>
        <div class="sp-branch-tl">${this.branch}</div>
        <div class="sp-butterfly sp-bf-1">${this.butterfly}</div>
        <div class="sp-butterfly sp-bf-2">${this.butterfly}</div>
        <div class="sp-tulip-corner">${this.tulip}</div>
        <div class="sp-blossom-corner">${this.blossom}</div>
      </div>
    `;
  },

  logoMarkAttachment() {
    return `<span class="logo-hat sp-logo-bloom" aria-hidden="true">${this.blossom}</span>`;
  },

  logoNameAttachment() {
    return `<span class="logo-accent-icon sp-logo-bf" aria-hidden="true">${this.butterfly}</span>`;
  },

  portraitAttachment() {
    return `<span class="portrait-hat sp-portrait-bloom" aria-hidden="true">${this.blossom}</span>`;
  },

  cardSticker() {
    return `<span class="card-corner-sticker sp-card-bf" aria-hidden="true">${this.butterfly}</span>`;
  },

  previewDecor() {
    return `
      <div class="pv-decor pv-sp">
        <div class="pv-sp-branch">${this.branch}</div>
        <div class="pv-bf">${this.butterfly}</div>
        <div class="pv-bloom">${this.blossom}</div>
        <div class="pv-tulip">${this.tulip}</div>
      </div>
    `;
  }
};
