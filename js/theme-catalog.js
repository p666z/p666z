/**
 * P666Z Theme Catalog
 * Central metadata registry for the Default Editorial theme
 * and the 5 seasonal festive themes.
 * Artwork assets live separately in js/themes/<id>.js and css/themes/<id>.css
 * so only the active theme's assets are ever downloaded.
 */

export const THEME_IDS = ['default', 'halloween', 'christmas', 'newyear', 'autumn', 'spring'];
export const SEASONAL_THEME_IDS = ['halloween', 'christmas', 'newyear', 'autumn', 'spring'];

export const DEFAULT_OVERLAP_PRIORITY = ['newyear', 'christmas', 'halloween', 'autumn', 'spring'];

export const THEME_CATALOG = {
  default: {
    id: 'default',
    nameAr: 'الهوية الأساسية',
    nameEn: 'Signature Editorial',
    badge: 'أساسي',
    shortDesc: 'التصميم الهادئ المتوازن بألوان الزيتون والعاج مع دعم الوضعين الفاتح والداكن.',
    seasonLabel: 'متاح دائماً',
    themeColor: '#f5f2eb',
    themeColorDark: '#111512',
    isDark: false,
    allowModeToggle: true,
    palette: ['#3d5a4b', '#87a896', '#f5f2eb', '#d8cbb8', '#17211c'],
    defaultSchedule: null,
    logoAccent: 'ر',
    greeting: 'مساحة شخصية · متصل الآن'
  },
  halloween: {
    id: 'halloween',
    nameAr: 'هالوين',
    nameEn: 'Halloween',
    badge: '01 · أولوية قصوى',
    shortDesc: 'أجواء ليلية غنية بالقرع المضيء، خيوط العنكبوت، الخفافيش المتحركة، الأشباح، وقبعات الساحر.',
    seasonLabel: '24 أكتوبر — 2 نوفمبر',
    themeColor: '#120b1f',
    themeColorDark: '#120b1f',
    isDark: true,
    allowModeToggle: false,
    palette: ['#ff7a18', '#5b2a86', '#0d0817', '#c4a7f5', '#f5a623'],
    defaultSchedule: {
      enabled: true,
      startMonth: 10,
      startDay: 24,
      endMonth: 11,
      endDay: 2,
      priority: 30
    },
    logoAccent: 'قرع',
    greeting: 'ليلة الهالوين · أهلاً بالضيوف'
  },
  christmas: {
    id: 'christmas',
    nameAr: 'كريسماس',
    nameEn: 'Christmas',
    badge: '02 · أولوية قصوى',
    shortDesc: 'دفء الأعياد مع قبعة سانتا على الشعار، شجرة الميلاد، أضواء متلألئة، هدايا، وتساقط ثلوج ناعم.',
    seasonLabel: '18 ديسمبر — 27 ديسمبر',
    themeColor: '#0f231b',
    themeColorDark: '#0f231b',
    isDark: true,
    allowModeToggle: false,
    palette: ['#c82838', '#16523a', '#f7fafc', '#e6c57a', '#7c1721'],
    defaultSchedule: {
      enabled: true,
      startMonth: 12,
      startDay: 18,
      endMonth: 12,
      endDay: 27,
      priority: 40
    },
    logoAccent: 'سانتا',
    greeting: 'أجواء الأعياد · كل عام وأنتم بخير'
  },
  newyear: {
    id: 'newyear',
    nameAr: 'رأس السنة',
    nameEn: 'New Year',
    badge: '03 · أولوية قصوى',
    shortDesc: 'احتفال فاخر بألوان الليل والذهب والفضة مع ألعاب نارية متفتحة، كونفيتي، بالونات، ولمعان النجوم.',
    seasonLabel: '28 ديسمبر — 5 يناير',
    themeColor: '#090e1c',
    themeColorDark: '#090e1c',
    isDark: true,
    allowModeToggle: false,
    palette: ['#f2c96b', '#dbe4f0', '#0a1226', '#253966', '#b8892a'],
    defaultSchedule: {
      enabled: true,
      startMonth: 12,
      startDay: 28,
      endMonth: 1,
      endDay: 5,
      priority: 50
    },
    logoAccent: 'نجوم',
    greeting: 'سنة جديدة سعيدة · احتفال خاص'
  },
  autumn: {
    id: 'autumn',
    nameAr: 'الخريف الدافئ',
    nameEn: 'Warm Autumn',
    badge: '04 · موسمي',
    shortDesc: 'ألوان النحاس والقرفة والعنبر مع أوراق القيقب المتساقطة، فوانيس دافئة، وبلوط مرسوم بتفاصيل ناعمة.',
    seasonLabel: '1 أكتوبر — 23 أكتوبر',
    themeColor: '#faf1e6',
    themeColorDark: '#1c120d',
    isDark: false,
    allowModeToggle: false,
    palette: ['#c85a2a', '#d98c3f', '#faf1e6', '#5e301d', '#8c3b21'],
    defaultSchedule: {
      enabled: true,
      startMonth: 10,
      startDay: 1,
      endMonth: 10,
      endDay: 23,
      priority: 15
    },
    logoAccent: 'أوراق',
    greeting: 'أجواء الخريف · دفء وهدوء'
  },
  spring: {
    id: 'spring',
    nameAr: 'الربيع المزهر',
    nameEn: 'Spring Blossom',
    badge: '05 · موسمي',
    shortDesc: 'إشراقة الربيع بتوليفات الورد والياسمين والأخضر الندي مع فراشات مرفرفة وزهور متفتحة.',
    seasonLabel: '20 مارس — 15 أبريل',
    themeColor: '#fbf5f6',
    themeColorDark: '#151f1b',
    isDark: false,
    allowModeToggle: false,
    palette: ['#e47c9b', '#4d8f72', '#fbf5f6', '#ffd6e2', '#f2b84b'],
    defaultSchedule: {
      enabled: true,
      startMonth: 3,
      startDay: 20,
      endMonth: 4,
      endDay: 15,
      priority: 10
    },
    logoAccent: 'زهور',
    greeting: 'ربيع مزهر · بداية متجددة'
  }
};

export function createDefaultSiteConfig() {
  const themeSchedules = {};
  for (const id of SEASONAL_THEME_IDS) {
    themeSchedules[id] = { ...THEME_CATALOG[id].defaultSchedule };
  }
  return {
    activeTheme: 'default',
    autoScheduleEnabled: false,
    overlapPriority: [...DEFAULT_OVERLAP_PRIORITY],
    timezone: 'Asia/Baghdad',
    themeSchedules,
    updatedAt: null,
    updatedBy: 'p666z'
  };
}
