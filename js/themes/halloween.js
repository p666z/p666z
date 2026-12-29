/**
 * P666Z — Halloween SVG Artwork Pack (Lazy-Loaded)
 * Studio-grade custom vector illustrations:
 * - Detailed glowing Jack-o'-lantern pumpkins
 * - Corner spider webs with silk sheen
 * - Articulated spiders on silk threads
 * - Animated bats (flapping wing groups)
 * - Friendly illustrated ghosts
 * - Tilted witch hat for logo/portrait decoration
 * - Crescent moon with mystic cloud wisps
 */

export const halloweenArtwork = {
  id: 'halloween',

  // Corner spider web (mirrored via CSS for opposite corners)
  spiderWeb: `
    <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="hw-web-grad" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e9dcff" stop-opacity="0.72"/>
          <stop offset="65%" stop-color="#b898f2" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#7f57c2" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g stroke="url(#hw-web-grad)" stroke-width="1.4" stroke-linecap="round">
        <line x1="0" y1="0" x2="215" y2="12"/>
        <line x1="0" y1="0" x2="195" y2="78"/>
        <line x1="0" y1="0" x2="158" y2="148"/>
        <line x1="0" y1="0" x2="96" y2="192"/>
        <line x1="0" y1="0" x2="22" y2="215"/>
        <path d="M40 2 Q35 20 34 38 Q22 33 4 38"/>
        <path d="M84 5 Q72 28 73 48 Q52 46 39 66 Q24 62 9 76"/>
        <path d="M128 7 Q108 40 112 68 Q82 67 66 96 Q44 92 26 116 Q16 112 12 124"/>
        <path d="M174 10 Q148 52 152 88 Q112 90 92 128 Q64 128 44 156 Q28 153 16 168"/>
        <path d="M210 12 Q182 68 188 108 Q144 112 118 156 Q86 156 62 186 Q40 186 20 206"/>
      </g>
      <circle cx="152" cy="88" r="1.8" fill="#efe6ff" opacity="0.7"/>
      <circle cx="66" cy="96" r="1.4" fill="#ffb84d" opacity="0.55"/>
      <circle cx="118" cy="156" r="1.6" fill="#efe6ff" opacity="0.45"/>
    </svg>
  `,

  // Detailed Jack-o'-lantern pumpkin with soft carved inner fire glow
  pumpkin: `
    <svg viewBox="0 0 180 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="hw-pk-glow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stop-color="#ff9d2e" stop-opacity="0.55"/>
          <stop offset="60%" stop-color="#ff6a00" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#ff6a00" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="hw-pk-body" x1="30" y1="45" x2="145" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffb13b"/>
          <stop offset="45%" stop-color="#f26b14"/>
          <stop offset="100%" stop-color="#9e2f0a"/>
        </linearGradient>
        <linearGradient id="hw-pk-side" x1="90" y1="50" x2="90" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ff8c24"/>
          <stop offset="100%" stop-color="#7c2108"/>
        </linearGradient>
        <linearGradient id="hw-pk-stem" x1="78" y1="15" x2="108" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6b8e3d"/>
          <stop offset="60%" stop-color="#3f5a20"/>
          <stop offset="100%" stop-color="#273a13"/>
        </linearGradient>
        <linearGradient id="hw-pk-fire" x1="90" y1="82" x2="90" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff4b0"/>
          <stop offset="55%" stop-color="#ffc233"/>
          <stop offset="100%" stop-color="#ff7a00"/>
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="145" rx="68" ry="18" fill="url(#hw-pk-glow)"/>
      <!-- Curled vine -->
      <path d="M98 44 C112 30 132 34 128 46 C125 54 114 52 117 44" stroke="#5c7d32" stroke-width="4" stroke-linecap="round"/>
      <path d="M77 45 C62 32 45 40 50 51" stroke="#476325" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Stem -->
      <path d="M81 52 C80 34 86 20 97 16 C105 22 103 34 102 52 Z" fill="url(#hw-pk-stem)" stroke="#1e2d0e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M87 24 C89 34 88 42 87 48" stroke="#90b85c" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
      <!-- Outer lobes -->
      <ellipse cx="52" cy="100" rx="34" ry="47" fill="url(#hw-pk-side)" stroke="#4d1404" stroke-width="2.2"/>
      <ellipse cx="128" cy="100" rx="34" ry="47" fill="url(#hw-pk-side)" stroke="#4d1404" stroke-width="2.2"/>
      <!-- Mid lobes -->
      <ellipse cx="70" cy="101" rx="31" ry="50" fill="url(#hw-pk-body)" stroke="#5c1a06" stroke-width="2"/>
      <ellipse cx="110" cy="101" rx="31" ry="50" fill="url(#hw-pk-body)" stroke="#5c1a06" stroke-width="2"/>
      <!-- Center lobe -->
      <ellipse cx="90" cy="102" rx="28" ry="52" fill="url(#hw-pk-body)" stroke="#5c1a06" stroke-width="2"/>
      <!-- Highlight rib -->
      <path d="M68 62 C55 82 54 115 65 135" stroke="#ffd280" stroke-width="2.4" stroke-linecap="round" opacity="0.48"/>
      <path d="M90 57 C82 78 82 115 88 140" stroke="#ffe1a8" stroke-width="2" stroke-linecap="round" opacity="0.32"/>
      <!-- Carved Glowing Eyes -->
      <path class="hw-jack-glow" d="M56 92 L72 74 L81 94 Z" fill="url(#hw-pk-fire)" stroke="#571504" stroke-width="2" stroke-linejoin="round"/>
      <path class="hw-jack-glow" d="M124 92 L108 74 L99 94 Z" fill="url(#hw-pk-fire)" stroke="#571504" stroke-width="2" stroke-linejoin="round"/>
      <!-- Nose -->
      <path class="hw-jack-glow" d="M84 104 L90 93 L96 104 Z" fill="url(#hw-pk-fire)" stroke="#571504" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Grin -->
      <path class="hw-jack-glow" d="M52 112 Q70 124 76 116 L80 124 L90 118 L99 125 L105 116 Q116 123 128 111 Q120 138 90 139 Q62 138 52 112 Z" fill="url(#hw-pk-fire)" stroke="#571504" stroke-width="2" stroke-linejoin="round"/>
      <!-- Soft inner sparkle -->
      <circle cx="90" cy="126" r="2.2" fill="#fffbe0" opacity="0.85"/>
    </svg>
  `,

  // Hanging spider on silk thread
  spider: `
    <svg viewBox="0 0 80 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="40" y1="0" x2="40" y2="80" stroke="#e4d6ff" stroke-width="1.3" stroke-dasharray="2 1" opacity="0.7"/>
      <g class="hw-spider-body" transform="translate(0, 12)">
        <!-- Left legs -->
        <path d="M32 76 C18 68 10 56 14 44" stroke="#181224" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M31 82 C14 78 6 69 7 58" stroke="#181224" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 88 C16 90 9 99 12 111" stroke="#181224" stroke-width="2.9" stroke-linecap="round"/>
        <path d="M34 92 C23 102 20 112 25 122" stroke="#181224" stroke-width="2.7" stroke-linecap="round"/>
        <!-- Right legs -->
        <path d="M48 76 C62 68 70 56 66 44" stroke="#181224" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M49 82 C66 78 74 69 73 58" stroke="#181224" stroke-width="3" stroke-linecap="round"/>
        <path d="M48 88 C64 90 71 99 68 111" stroke="#181224" stroke-width="2.9" stroke-linecap="round"/>
        <path d="M46 92 C57 102 60 112 55 122" stroke="#181224" stroke-width="2.7" stroke-linecap="round"/>
        <!-- Abdomen + Head -->
        <ellipse cx="40" cy="79" rx="12" ry="15" fill="#170f24" stroke="#8b65c4" stroke-width="1.4"/>
        <path d="M35 72 Q40 67 45 72" stroke="#ff9a2e" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
        <circle cx="40" cy="95" r="8.5" fill="#1f1530" stroke="#8b65c4" stroke-width="1.3"/>
        <!-- Glowing Amber Eyes -->
        <circle cx="36.5" cy="96" r="2.2" fill="#ffb833"/>
        <circle cx="43.5" cy="96" r="2.2" fill="#ffb833"/>
        <circle cx="37.2" cy="95.3" r="0.8" fill="#fff"/>
        <circle cx="44.2" cy="95.3" r="0.8" fill="#fff"/>
      </g>
    </svg>
  `,

  // Detailed animated bat
  bat: `
    <svg viewBox="0 0 120 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="hw-bat-grad" x1="0" y1="0" x2="120" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#3c2359"/>
          <stop offset="50%" stop-color="#1d112d"/>
          <stop offset="100%" stop-color="#12081c"/>
        </linearGradient>
      </defs>
      <g class="hw-bat-wing-l">
        <path d="M55 34 C44 16 24 10 6 16 C12 24 10 34 4 42 C18 39 27 45 33 52 C40 43 48 44 55 46 Z" fill="url(#hw-bat-grad)" stroke="#8b66c4" stroke-width="1.4" stroke-linejoin="round"/>
      </g>
      <g class="hw-bat-wing-r">
        <path d="M65 34 C76 16 96 10 114 16 C108 24 110 34 116 42 C102 39 93 45 87 52 C80 43 72 44 65 46 Z" fill="url(#hw-bat-grad)" stroke="#8b66c4" stroke-width="1.4" stroke-linejoin="round"/>
      </g>
      <ellipse cx="60" cy="39" rx="10" ry="13" fill="#211333" stroke="#9b75d4" stroke-width="1.4"/>
      <path d="M53 29 L50 18 L57 25 Z" fill="#211333" stroke="#9b75d4" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M67 29 L70 18 L63 25 Z" fill="#211333" stroke="#9b75d4" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="56.5" cy="34" r="1.9" fill="#ff9f2e"/>
      <circle cx="63.5" cy="34" r="1.9" fill="#ff9f2e"/>
    </svg>
  `,

  // Friendly stylized ghost with lavender translucent glow
  ghost: `
    <svg viewBox="0 0 110 128" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="hw-ghost-body" x1="55" y1="8" x2="55" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fdfaff" stop-opacity="0.96"/>
          <stop offset="68%" stop-color="#e3d5ff" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#b294f0" stop-opacity="0.35"/>
        </linearGradient>
      </defs>
      <path d="M55 12 C28 12 18 35 18 62 L18 104 C25 97 32 112 40 105 C48 98 52 114 60 106 C68 98 73 113 82 105 C88 99 92 108 92 104 L92 62 C92 35 82 12 55 12 Z" fill="url(#hw-ghost-body)" stroke="#d4c0ff" stroke-width="1.6"/>
      <!-- Little waving arms -->
      <path d="M22 62 C10 56 8 68 18 76" stroke="#ede4ff" stroke-width="9" stroke-linecap="round"/>
      <path d="M88 62 C100 56 102 68 92 76" stroke="#ede4ff" stroke-width="9" stroke-linecap="round"/>
      <!-- Rosy cheeks -->
      <ellipse cx="38" cy="59" rx="5.5" ry="3.2" fill="#ff9f6e" opacity="0.5"/>
      <ellipse cx="72" cy="59" rx="5.5" ry="3.2" fill="#ff9f6e" opacity="0.5"/>
      <!-- Cute eyes -->
      <ellipse cx="44" cy="49" rx="5" ry="7" fill="#1e1330"/>
      <ellipse cx="66" cy="49" rx="5" ry="7" fill="#1e1330"/>
      <circle cx="45.8" cy="46.5" r="1.8" fill="#fff"/>
      <circle cx="67.8" cy="46.5" r="1.8" fill="#fff"/>
      <!-- Surprised little mouth -->
      <ellipse cx="55" cy="63" rx="4.2" ry="5.5" fill="#2d1d47"/>
    </svg>
  `,

  // Witch hat (used for Seasonal Logo / Portrait accent)
  witchHat: `
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="hw-hat-cone" x1="25" y1="10" x2="90" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6b3aa0"/>
          <stop offset="55%" stop-color="#351954"/>
          <stop offset="100%" stop-color="#190a29"/>
        </linearGradient>
        <linearGradient id="hw-hat-brim" x1="8" y1="70" x2="112" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#4e2678"/>
          <stop offset="50%" stop-color="#220f36"/>
          <stop offset="100%" stop-color="#411e66"/>
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="76" rx="52" ry="13" fill="url(#hw-hat-brim)" stroke="#9e74d4" stroke-width="1.6"/>
      <path d="M32 71 L53 16 C56 8 69 7 79 16 C70 21 69 27 72 34 L88 71 Q60 80 32 71 Z" fill="url(#hw-hat-cone)" stroke="#8b5dc7" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Orange Hat Band -->
      <path d="M34 65 Q60 73 86 65 L88 72 Q60 80 32 72 Z" fill="#ff7a18" stroke="#853000" stroke-width="1"/>
      <!-- Gold Buckle -->
      <rect x="52" y="65" width="16" height="10" rx="2.5" fill="#ffc247" stroke="#663700" stroke-width="1.4"/>
      <rect x="56" y="67.8" width="8" height="4.4" rx="1" fill="#2c1345"/>
      <!-- Little sparkle -->
      <path d="M92 24 L94 30 L100 32 L94 34 L92 40 L90 34 L84 32 L90 30 Z" fill="#ffd26a"/>
    </svg>
  `,

  // Mystic crescent moon with soft halo & wisps
  moon: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="hw-moon-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffd97d" stop-opacity="0.38"/>
          <stop offset="55%" stop-color="#9a6ce0" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#120b1f" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="hw-moon-face" x1="40" y1="35" x2="125" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff4c4"/>
          <stop offset="60%" stop-color="#f5c451"/>
          <stop offset="100%" stop-color="#d48622"/>
        </linearGradient>
      </defs>
      <circle cx="90" cy="90" r="84" fill="url(#hw-moon-halo)"/>
      <path d="M108 38 C76 38 50 64 50 96 C50 128 76 154 108 154 C122 154 135 149 145 140 C134 143 122 142 111 136 C86 123 76 92 89 67 C95 55 105 46 117 41 C114 39 111 38 108 38 Z" fill="url(#hw-moon-face)"/>
      <circle cx="72" cy="86" r="5" fill="#d99a32" opacity="0.25"/>
      <circle cx="80" cy="118" r="7" fill="#d99a32" opacity="0.2"/>
      <!-- Stars -->
      <path d="M132 52 L134.5 60 L142.5 62.5 L134.5 65 L132 73 L129.5 65 L121.5 62.5 L129.5 60 Z" fill="#ffe7a3"/>
      <path d="M40 58 L41.5 63 L46.5 64.5 L41.5 66 L40 71 L38.5 66 L33.5 64.5 L38.5 63 Z" fill="#d8c0ff"/>
      <circle cx="148" cy="98" r="2.2" fill="#ffe7a3" opacity="0.8"/>
      <circle cx="118" cy="90" r="1.8" fill="#d8c0ff" opacity="0.8"/>
    </svg>
  `,

  // Mini pumpkin for brand mark / section ornament
  miniPumpkin: `
    <svg viewBox="0 0 40 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M19 10 C19 6 22 3 25 3" stroke="#5e8731" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="13" cy="22" rx="8.5" ry="11" fill="#d9580e"/>
      <ellipse cx="27" cy="22" rx="8.5" ry="11" fill="#d9580e"/>
      <ellipse cx="20" cy="22" rx="8.5" ry="12" fill="#ff841f"/>
      <path d="M14 19 L17 15 L19 20 Z M26 19 L23 15 L21 20 Z" fill="#fff09c"/>
      <path d="M14 25 Q20 30 26 25" stroke="#fff09c" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // Builds the full layered stage injected only when Halloween is active
  buildStage() {
    return `
      <div class="season-layer hw-stage" aria-hidden="true">
        <div class="hw-corner-web hw-web-tr">${this.spiderWeb}</div>
        <div class="hw-corner-web hw-web-tl">${this.spiderWeb}</div>
        <div class="hw-moon-wrap">${this.moon}</div>
        <div class="hw-hanging-spider hw-spider-1">${this.spider}</div>
        <div class="hw-hanging-spider hw-spider-2">${this.spider}</div>
        <div class="hw-bat hw-bat-1">${this.bat}</div>
        <div class="hw-bat hw-bat-2">${this.bat}</div>
        <div class="hw-bat hw-bat-3">${this.bat}</div>
        <div class="hw-ghost hw-ghost-1">${this.ghost}</div>
        <div class="hw-pumpkin-corner hw-pk-left">${this.pumpkin}</div>
        <div class="hw-pumpkin-corner hw-pk-right">${this.pumpkin}</div>
        <div class="hw-mist"></div>
      </div>
    `;
  },

  // Decorative badge attached to the brand logo
  logoMarkAttachment() {
    return `<span class="logo-hat hw-logo-hat" aria-hidden="true">${this.witchHat}</span>`;
  },

  logoNameAttachment() {
    return `<span class="logo-accent-icon hw-logo-pk" aria-hidden="true">${this.miniPumpkin}</span>`;
  },

  portraitAttachment() {
    return `<span class="portrait-hat hw-portrait-hat" aria-hidden="true">${this.witchHat}</span>`;
  },

  // Footer / section subtle sticker
  cardSticker() {
    return `<span class="card-corner-sticker hw-card-bat" aria-hidden="true">${this.bat}</span>`;
  },

  // Preview miniature SVG scene for Theme Manager 1:1 card
  previewDecor() {
    return `
      <div class="pv-decor pv-hw">
        <div class="pv-web-tl">${this.spiderWeb}</div>
        <div class="pv-moon">${this.moon}</div>
        <div class="pv-bat">${this.bat}</div>
        <div class="pv-spider">${this.spider}</div>
        <div class="pv-ghost">${this.ghost}</div>
        <div class="pv-pumpkin">${this.pumpkin}</div>
      </div>
    `;
  }
};
