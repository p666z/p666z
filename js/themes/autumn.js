/**
 * P666Z — Warm Autumn SVG Artwork Pack (Lazy-Loaded)
 * Studio-grade custom vector illustrations:
 * - Detailed maple leaves (copper & amber)
 * - Golden oak leaves
 * - Cozy warm lantern with glowing glass flame
 * - Illustrated acorns & botanical twig
 */

export const autumnArtwork = {
  id: 'autumn',

  mapleLeaf: `
    <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="au-maple" x1="20" y1="15" x2="90" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e8943a"/>
          <stop offset="55%" stop-color="#c85324"/>
          <stop offset="100%" stop-color="#7c2812"/>
        </linearGradient>
      </defs>
      <path d="M55 12 L62 34 L78 26 L71 46 L94 46 L81 60 L90 72 L67 70 L64 82 L55 76 L46 82 L43 70 L20 72 L29 60 L16 46 L39 46 L32 26 L48 34 Z" fill="url(#au-maple)" stroke="#5c1d0b" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M55 76 L55 98" stroke="#5c2813" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M55 74 L55 24 M55 56 L32 48 M55 56 L78 48 M55 66 L36 65 M55 66 L74 65" stroke="#ffcf8c" stroke-width="1.3" stroke-linecap="round" opacity="0.58"/>
    </svg>
  `,

  oakLeaf: `
    <svg viewBox="0 0 90 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="au-oak" x1="20" y1="10" x2="70" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f0b64f"/>
          <stop offset="60%" stop-color="#c9742a"/>
          <stop offset="100%" stop-color="#873e16"/>
        </linearGradient>
      </defs>
      <path d="M45 10 C56 14 58 26 53 31 C65 29 72 40 62 49 C74 52 72 67 60 69 C68 77 60 90 49 87 C48 93 46 96 45 96 C44 96 42 93 41 87 C30 90 22 77 30 69 C18 67 16 52 28 49 C18 40 25 29 37 31 C32 26 34 14 45 10 Z" fill="url(#au-oak)" stroke="#612c10" stroke-width="1.6"/>
      <path d="M45 95 L45 112" stroke="#5e2d12" stroke-width="3" stroke-linecap="round"/>
      <path d="M45 90 L45 20 M45 48 L30 40 M45 48 L60 40 M45 68 L30 62 M45 68 L60 62" stroke="#ffe4b0" stroke-width="1.2" opacity="0.55"/>
    </svg>
  `,

  lantern: `
    <svg viewBox="0 0 110 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="au-lan-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#ffdc7a" stop-opacity="0.7"/>
          <stop offset="60%" stop-color="#eb8c34" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#eb8c34" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="au-flame" x1="55" y1="70" x2="55" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff9cf"/>
          <stop offset="55%" stop-color="#ffc247"/>
          <stop offset="100%" stop-color="#e36d1e"/>
        </linearGradient>
      </defs>
      <circle cx="55" cy="86" r="52" fill="url(#au-lan-glow)"/>
      <!-- Ring -->
      <circle cx="55" cy="20" r="9" stroke="#5c3621" stroke-width="3.2"/>
      <!-- Cap -->
      <path d="M32 48 C34 32 76 32 78 48 Z" fill="#4f2a18" stroke="#2d170c" stroke-width="1.8"/>
      <rect x="26" y="48" width="58" height="9" rx="3" fill="#703b21" stroke="#2d170c" stroke-width="1.6"/>
      <!-- Glass body -->
      <path d="M32 57 H78 L72 118 H38 Z" fill="#fff2cc" fill-opacity="0.7" stroke="#5c3621" stroke-width="2"/>
      <!-- Warm inner flame -->
      <path class="au-flame-flicker" d="M55 66 C66 82 65 98 55 104 C45 98 44 82 55 66 Z" fill="url(#au-flame)"/>
      <!-- Bars -->
      <line x1="55" y1="57" x2="55" y2="118" stroke="#5c3621" stroke-width="2" opacity="0.6"/>
      <!-- Base -->
      <rect x="28" y="118" width="54" height="11" rx="4" fill="#4f2a18" stroke="#2d170c" stroke-width="1.8"/>
    </svg>
  `,

  acorn: `
    <svg viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="au-nut" x1="22" y1="36" x2="62" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#d9893d"/>
          <stop offset="100%" stop-color="#874217"/>
        </linearGradient>
      </defs>
      <path d="M40 20 C42 10 48 6 54 6" stroke="#4f2c16" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 44 C22 72 34 84 40 88 C46 84 58 72 58 44 Z" fill="url(#au-nut)" stroke="#4d2209" stroke-width="1.8"/>
      <path d="M16 42 C16 24 64 24 64 42 C64 48 16 48 16 42 Z" fill="#6e3e22" stroke="#3b1d0d" stroke-width="1.8"/>
      <path d="M26 30 L34 44 M38 28 L46 44 M50 30 L56 42 M54 30 L42 44 M42 28 L28 44" stroke="#452310" stroke-width="1.4" opacity="0.6"/>
      <path d="M30 52 C29 62 32 70 36 74" stroke="#f7cfa0" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    </svg>
  `,

  branch: `
    <svg viewBox="0 0 180 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 62 C52 54 118 32 172 18" stroke="#61361e" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M62 47 C68 28 84 18 98 22 C88 38 74 44 62 47 Z" fill="#d97a2e" stroke="#612c10" stroke-width="1.4"/>
      <path d="M108 36 C122 46 132 62 126 74 C112 62 106 48 108 36 Z" fill="#c85324" stroke="#5c1d0b" stroke-width="1.4"/>
      <path d="M136 26 C146 12 162 8 172 12 C164 26 148 30 136 26 Z" fill="#e8a446" stroke="#612c10" stroke-width="1.4"/>
      <circle cx="88" cy="52" r="4.8" fill="#a8321e"/>
      <circle cx="96" cy="58" r="4.2" fill="#c84c28"/>
    </svg>
  `,

  buildStage() {
    const leaves = Array.from({ length: 14 }, (_, i) => {
      const left = ((i * 59 + 5) % 94) + 3;
      const delay = ((i * 1.4) % 10).toFixed(1);
      const dur = (11 + (i % 6) * 2.1).toFixed(1);
      const size = 20 + (i % 3) * 10;
      const svg = i % 2 === 0 ? this.mapleLeaf : this.oakLeaf;
      return `<span class="au-falling-leaf" style="left:${left}%;width:${size}px;height:${size}px;animation-delay:-${delay}s;animation-duration:${dur}s">${svg}</span>`;
    }).join('');
    return `
      <div class="season-layer au-stage" aria-hidden="true">
        <div class="au-leaves-field">${leaves}</div>
        <div class="au-branch-tl">${this.branch}</div>
        <div class="au-lantern-corner">${this.lantern}</div>
        <div class="au-acorn-corner">${this.acorn}</div>
        <div class="au-maple-corner">${this.mapleLeaf}</div>
      </div>
    `;
  },

  logoMarkAttachment() {
    return `<span class="logo-hat au-logo-leaf" aria-hidden="true">${this.mapleLeaf}</span>`;
  },

  logoNameAttachment() {
    return `<span class="logo-accent-icon au-logo-acorn" aria-hidden="true">${this.acorn}</span>`;
  },

  portraitAttachment() {
    return `<span class="portrait-hat au-portrait-leaf" aria-hidden="true">${this.mapleLeaf}</span>`;
  },

  cardSticker() {
    return `<span class="card-corner-sticker au-card-oak" aria-hidden="true">${this.oakLeaf}</span>`;
  },

  previewDecor() {
    return `
      <div class="pv-decor pv-au">
        <div class="pv-branch">${this.branch}</div>
        <div class="pv-maple">${this.mapleLeaf}</div>
        <div class="pv-oak">${this.oakLeaf}</div>
        <div class="pv-lantern">${this.lantern}</div>
        <div class="pv-acorn">${this.acorn}</div>
      </div>
    `;
  }
};
