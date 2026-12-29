/**
 * P666Z — Christmas SVG Artwork Pack (Lazy-Loaded)
 * Studio-grade custom vector illustrations:
 * - Plush Santa hat with stitched fur trim & pom-pom
 * - Layered Pine Christmas tree with gold ornaments & star topper
 * - Detailed geometric snowflakes
 * - Ribbon-wrapped gift boxes
 * - Striped candy canes
 * - Golden holiday bells with holly leaves & berries
 * - Stylized festive reindeer silhouette with red collar
 * - Twinkling Christmas string lights garland
 * - Holly sprig accent
 */

export const christmasArtwork = {
  id: 'christmas',

  santaHat: `
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="xm-hat-red" x1="20" y1="15" x2="90" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e63946"/>
          <stop offset="55%" stop-color="#b81d2b"/>
          <stop offset="100%" stop-color="#780d18"/>
        </linearGradient>
        <linearGradient id="xm-fur" x1="15" y1="68" x2="95" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <!-- Hat body -->
      <path d="M22 68 C26 32 52 10 82 22 C94 27 101 38 103 48 C92 42 84 39 76 41 C80 51 82 60 82 68 Z" fill="url(#xm-hat-red)" stroke="#610811" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Soft fold highlight -->
      <path d="M35 55 C41 34 55 24 72 26" stroke="#ff8a95" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>
      <!-- Fluffy white trim -->
      <path d="M16 70 C16 61 25 58 31 61 C36 55 47 56 52 60 C58 55 68 56 73 61 C80 58 88 63 87 71 C87 79 79 83 72 80 C65 85 55 85 49 81 C42 85 32 84 27 80 C20 82 16 77 16 70 Z" fill="url(#xm-fur)" stroke="#cbd5e1" stroke-width="1.2"/>
      <!-- Pom-pom -->
      <circle cx="105" cy="51" r="10.5" fill="url(#xm-fur)" stroke="#cbd5e1" stroke-width="1.2"/>
      <circle cx="102" cy="48" r="3" fill="#ffffff" opacity="0.9"/>
    </svg>
  `,

  tree: `
    <svg viewBox="0 0 180 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="xm-pine-1" x1="90" y1="30" x2="90" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#28855c"/>
          <stop offset="65%" stop-color="#15543a"/>
          <stop offset="100%" stop-color="#0b3122"/>
        </linearGradient>
        <linearGradient id="xm-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0a6"/>
          <stop offset="55%" stop-color="#e5b84b"/>
          <stop offset="100%" stop-color="#9e7216"/>
        </linearGradient>
      </defs>
      <!-- Trunk -->
      <rect x="78" y="182" width="24" height="32" rx="4" fill="#5e3a21" stroke="#3b2312" stroke-width="1.8"/>
      <!-- Bottom tier -->
      <path d="M90 105 L24 186 Q90 198 156 186 Z" fill="url(#xm-pine-1)" stroke="#09291c" stroke-width="2" stroke-linejoin="round"/>
      <!-- Snow dusting -->
      <path d="M40 176 Q58 184 74 176 Q90 186 108 176 Q126 185 140 176" stroke="#f0f7ff" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
      <!-- Middle tier -->
      <path d="M90 66 L36 142 Q90 154 144 142 Z" fill="url(#xm-pine-1)" stroke="#09291c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M51 132 Q70 140 90 132 Q112 140 129 132" stroke="#f0f7ff" stroke-width="2.8" stroke-linecap="round" opacity="0.75"/>
      <!-- Top tier -->
      <path d="M90 28 L52 96 Q90 106 128 96 Z" fill="url(#xm-pine-1)" stroke="#09291c" stroke-width="2" stroke-linejoin="round"/>
      <!-- Garland -->
      <path d="M62 84 Q90 98 118 84" stroke="url(#xm-gold)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M48 128 Q90 144 132 128" stroke="url(#xm-gold)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M36 170 Q90 188 144 170" stroke="url(#xm-gold)" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Ornaments -->
      <circle class="xm-bulb-twinkle" cx="76" cy="76" r="6" fill="#d92b3a" stroke="#ffd885" stroke-width="1"/>
      <circle class="xm-bulb-twinkle xm-delay-1" cx="104" cy="84" r="5.5" fill="url(#xm-gold)"/>
      <circle class="xm-bulb-twinkle xm-delay-2" cx="62" cy="118" r="7" fill="url(#xm-gold)"/>
      <circle class="xm-bulb-twinkle" cx="112" cy="116" r="6.8" fill="#d92b3a" stroke="#ffd885" stroke-width="1"/>
      <circle class="xm-bulb-twinkle xm-delay-1" cx="88" cy="128" r="5.5" fill="#fff2cc"/>
      <circle class="xm-bulb-twinkle xm-delay-2" cx="50" cy="162" r="7.5" fill="#d92b3a" stroke="#ffd885" stroke-width="1"/>
      <circle class="xm-bulb-twinkle" cx="102" cy="158" r="7.2" fill="url(#xm-gold)"/>
      <circle class="xm-bulb-twinkle xm-delay-1" cx="130" cy="166" r="6.5" fill="#fff2cc"/>
      <circle class="xm-bulb-twinkle xm-delay-2" cx="74" cy="176" r="6.2" fill="#e63946"/>
      <!-- Star Topper -->
      <g class="xm-star-glow">
        <circle cx="90" cy="24" r="18" fill="#ffdf7d" opacity="0.28"/>
        <path d="M90 4 L95.5 17.5 L110 19 L99 28.5 L102.5 43 L90 35 L77.5 43 L81 28.5 L70 19 L84.5 17.5 Z" fill="url(#xm-gold)" stroke="#fff4cc" stroke-width="1"/>
      </g>
    </svg>
  `,

  giftBox: `
    <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="xm-gift-body" x1="18" y1="42" x2="92" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e03140"/>
          <stop offset="100%" stop-color="#8c1522"/>
        </linearGradient>
        <linearGradient id="xm-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0a6"/>
          <stop offset="100%" stop-color="#cfa032"/>
        </linearGradient>
      </defs>
      <!-- Bow loops -->
      <path d="M55 34 C44 10 22 14 28 30 C32 39 48 36 55 34 Z" fill="url(#xm-ribbon)" stroke="#8c6211" stroke-width="1.4"/>
      <path d="M55 34 C66 10 88 14 82 30 C78 39 62 36 55 34 Z" fill="url(#xm-ribbon)" stroke="#8c6211" stroke-width="1.4"/>
      <!-- Box body -->
      <rect x="20" y="45" width="70" height="52" rx="6" fill="url(#xm-gift-body)" stroke="#5c0b14" stroke-width="1.8"/>
      <!-- Lid -->
      <rect x="14" y="32" width="82" height="17" rx="5" fill="#c82838" stroke="#5c0b14" stroke-width="1.8"/>
      <!-- Vertical Ribbon -->
      <rect x="48" y="32" width="14" height="65" fill="url(#xm-ribbon)"/>
      <!-- Horizontal Ribbon -->
      <rect x="20" y="64" width="70" height="12" fill="url(#xm-ribbon)" opacity="0.92"/>
      <!-- Center knot -->
      <circle cx="55" cy="34" r="6" fill="#ffdf7d" stroke="#8c6211" stroke-width="1.3"/>
    </svg>
  `,

  giftBoxGreen: `
    <svg viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M46 28 C36 8 18 12 24 26 C27 33 40 30 46 28 Z" fill="#e63946" stroke="#750c17" stroke-width="1.3"/>
      <path d="M46 28 C56 8 74 12 68 26 C65 33 52 30 46 28 Z" fill="#e63946" stroke="#750c17" stroke-width="1.3"/>
      <rect x="16" y="38" width="60" height="44" rx="5" fill="#186144" stroke="#0c3625" stroke-width="1.8"/>
      <rect x="12" y="27" width="68" height="14" rx="4" fill="#217c57" stroke="#0c3625" stroke-width="1.8"/>
      <rect x="40" y="27" width="12" height="55" fill="#e63946"/>
      <circle cx="46" cy="28" r="5" fill="#ff6b78" stroke="#750c17" stroke-width="1.2"/>
    </svg>
  `,

  candyCane: `
    <svg viewBox="0 0 64 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M42 96 V36 C42 20 18 20 18 36" stroke="#fffdf7" stroke-width="14" stroke-linecap="round"/>
      <path d="M42 96 V36 C42 20 18 20 18 36" stroke="#d42636" stroke-width="14" stroke-linecap="round" stroke-dasharray="9 11"/>
      <path d="M42 96 V36 C42 20 18 20 18 36" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.55" transform="translate(-3,0)"/>
    </svg>
  `,

  bell: `
    <svg viewBox="0 0 110 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="xm-bell-gold" x1="25" y1="20" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff0a6"/>
          <stop offset="50%" stop-color="#e5b84b"/>
          <stop offset="100%" stop-color="#9e6d12"/>
        </linearGradient>
      </defs>
      <!-- Holly Leaves -->
      <path d="M55 24 C36 6 16 14 20 34 C34 30 46 32 55 24 Z" fill="#1e754f" stroke="#0c3d28" stroke-width="1.4"/>
      <path d="M55 24 C74 6 94 14 90 34 C76 30 64 32 55 24 Z" fill="#1e754f" stroke="#0c3d28" stroke-width="1.4"/>
      <!-- Bell body -->
      <path d="M35 66 C35 38 42 26 55 26 C68 26 75 38 75 66 L85 78 H25 Z" fill="url(#xm-bell-gold)" stroke="#7a5108" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="55" cy="83" r="6.5" fill="#c7952c" stroke="#7a5108" stroke-width="1.4"/>
      <!-- Highlight -->
      <path d="M44 40 C42 50 42 60 39 68" stroke="#fff8d6" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
      <!-- Red Berries -->
      <circle cx="55" cy="24" r="5" fill="#d92b3a" stroke="#6e0b14" stroke-width="1"/>
      <circle cx="48" cy="27" r="4" fill="#e63946" stroke="#6e0b14" stroke-width="1"/>
      <circle cx="62" cy="27" r="4" fill="#e63946" stroke="#6e0b14" stroke-width="1"/>
    </svg>
  `,

  reindeer: `
    <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Antlers -->
      <path d="M42 40 C36 22 24 18 16 20 M28 24 L26 12 M34 29 L42 18" stroke="#5e3a1f" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M68 40 C74 22 86 18 94 20 M82 24 L84 12 M76 29 L68 18" stroke="#5e3a1f" stroke-width="4.2" stroke-linecap="round"/>
      <!-- Ears -->
      <ellipse cx="32" cy="48" rx="11" ry="6" transform="rotate(-24 32 48)" fill="#9c6b43" stroke="#59361a" stroke-width="1.5"/>
      <ellipse cx="78" cy="48" rx="11" ry="6" transform="rotate(24 78 48)" fill="#9c6b43" stroke="#59361a" stroke-width="1.5"/>
      <!-- Head -->
      <path d="M35 46 C35 34 75 34 75 46 C77 64 70 86 55 88 C40 86 33 64 35 46 Z" fill="#b37f52" stroke="#59361a" stroke-width="1.8"/>
      <!-- Snout -->
      <ellipse cx="55" cy="72" rx="17" ry="13" fill="#e8c8a2"/>
      <!-- Eyes -->
      <circle cx="46" cy="54" r="3.4" fill="#1e140d"/>
      <circle cx="64" cy="54" r="3.4" fill="#1e140d"/>
      <circle cx="47" cy="53" r="1.2" fill="#fff"/>
      <circle cx="65" cy="53" r="1.2" fill="#fff"/>
      <!-- Glowing Red Nose -->
      <circle cx="55" cy="68" r="6.8" fill="#e63946"/>
      <circle cx="53" cy="66" r="2.2" fill="#ff9ea8"/>
      <!-- Festive Scarf -->
      <path d="M36 86 Q55 96 74 86" stroke="#c82838" stroke-width="8" stroke-linecap="round"/>
      <circle cx="55" cy="92" r="4.5" fill="#f2c96b"/>
    </svg>
  `,

  holly: `
    <svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 28 C26 10 8 14 6 32 C20 28 30 34 40 28 Z" fill="#1e754f" stroke="#0c3d28" stroke-width="1.4"/>
      <path d="M40 28 C54 10 72 14 74 32 C60 28 50 34 40 28 Z" fill="#258f61" stroke="#0c3d28" stroke-width="1.4"/>
      <circle cx="40" cy="28" r="5.5" fill="#d92b3a"/>
      <circle cx="33" cy="23" r="4.5" fill="#e63946"/>
      <circle cx="47" cy="23" r="4.5" fill="#e63946"/>
      <circle cx="38" cy="26" r="1.4" fill="#ffb3ba"/>
    </svg>
  `,

  snowflake: `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="#e8f4ff" stroke-width="2.2" stroke-linecap="round">
        <line x1="32" y1="6" x2="32" y2="58"/>
        <line x1="9" y1="19" x2="55" y2="45"/>
        <line x1="55" y1="19" x2="9" y2="45"/>
        <path d="M26 13 L32 19 L38 13 M26 51 L32 45 L38 51"/>
        <path d="M12 28 L19 25 L16 18 M48 46 L45 39 L52 36"/>
        <path d="M52 28 L45 25 L48 18 M16 46 L19 39 L12 36"/>
      </g>
      <circle cx="32" cy="32" r="4" fill="#fff"/>
    </svg>
  `,

  lightsGarland: `
    <svg viewBox="0 0 1200 72" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M0 12 Q100 50 200 18 Q300 54 400 18 Q500 52 600 16 Q700 54 800 18 Q900 52 1000 16 Q1100 50 1200 14" stroke="#183d2c" stroke-width="3" fill="none"/>
      <g class="xm-bulb-twinkle">
        <circle cx="65" cy="31" r="7" fill="#e63946"/><circle cx="65" cy="31" r="14" fill="#e63946" opacity="0.22"/>
        <circle cx="255" cy="35" r="7" fill="#ffd166"/><circle cx="255" cy="35" r="14" fill="#ffd166" opacity="0.25"/>
        <circle cx="465" cy="34" r="7" fill="#2ec4b6"/><circle cx="465" cy="34" r="14" fill="#2ec4b6" opacity="0.2"/>
        <circle cx="665" cy="35" r="7" fill="#e63946"/><circle cx="665" cy="35" r="14" fill="#e63946" opacity="0.22"/>
        <circle cx="865" cy="35" r="7" fill="#ffd166"/><circle cx="865" cy="35" r="14" fill="#ffd166" opacity="0.25"/>
        <circle cx="1065" cy="32" r="7" fill="#e63946"/><circle cx="1065" cy="32" r="14" fill="#e63946" opacity="0.22"/>
      </g>
      <g class="xm-bulb-twinkle xm-delay-1">
        <circle cx="135" cy="31" r="7" fill="#ffd166"/><circle cx="135" cy="31" r="14" fill="#ffd166" opacity="0.24"/>
        <circle cx="335" cy="35" r="7" fill="#e63946"/><circle cx="335" cy="35" r="14" fill="#e63946" opacity="0.22"/>
        <circle cx="535" cy="33" r="7" fill="#ffd166"/><circle cx="535" cy="33" r="14" fill="#ffd166" opacity="0.24"/>
        <circle cx="735" cy="34" r="7" fill="#2ec4b6"/><circle cx="735" cy="34" r="14" fill="#2ec4b6" opacity="0.2"/>
        <circle cx="935" cy="34" r="7" fill="#e63946"/><circle cx="935" cy="34" r="14" fill="#e63946" opacity="0.22"/>
        <circle cx="1135" cy="29" r="7" fill="#ffd166"/><circle cx="1135" cy="29" r="14" fill="#ffd166" opacity="0.24"/>
      </g>
    </svg>
  `,

  buildStage() {
    const flakes = Array.from({ length: 18 }, (_, i) => {
      const left = ((i * 53 + 7) % 98) + 1;
      const delay = ((i * 1.3) % 10).toFixed(1);
      const dur = (10 + (i % 7) * 2.2).toFixed(1);
      const size = (10 + (i % 4) * 5);
      return `<span class="xm-flake" style="left:${left}%;width:${size}px;height:${size}px;animation-delay:-${delay}s;animation-duration:${dur}s">${this.snowflake}</span>`;
    }).join('');
    return `
      <div class="season-layer xm-stage" aria-hidden="true">
        <div class="xm-garland-top">${this.lightsGarland}</div>
        <div class="xm-snow-field">${flakes}</div>
        <div class="xm-tree-corner">${this.tree}</div>
        <div class="xm-gifts-corner">
          <div class="xm-gift-main">${this.giftBox}</div>
          <div class="xm-gift-sub">${this.giftBoxGreen}</div>
          <div class="xm-cane">${this.candyCane}</div>
        </div>
        <div class="xm-bell-corner">${this.bell}</div>
        <div class="xm-reindeer-corner">${this.reindeer}</div>
      </div>
    `;
  },

  logoMarkAttachment() {
    return `<span class="logo-hat xm-logo-hat" aria-hidden="true">${this.santaHat}</span>`;
  },

  logoNameAttachment() {
    return `<span class="logo-accent-icon xm-logo-holly" aria-hidden="true">${this.holly}</span>`;
  },

  portraitAttachment() {
    return `<span class="portrait-hat xm-portrait-hat" aria-hidden="true">${this.santaHat}</span>`;
  },

  cardSticker() {
    return `<span class="card-corner-sticker xm-card-holly" aria-hidden="true">${this.holly}</span>`;
  },

  previewDecor() {
    return `
      <div class="pv-decor pv-xm">
        <div class="pv-garland">${this.lightsGarland}</div>
        <div class="pv-santa">${this.santaHat}</div>
        <div class="pv-tree">${this.tree}</div>
        <div class="pv-gift">${this.giftBox}</div>
        <div class="pv-bell">${this.bell}</div>
        <div class="pv-flake-1">${this.snowflake}</div>
        <div class="pv-flake-2">${this.snowflake}</div>
      </div>
    `;
  }
};
