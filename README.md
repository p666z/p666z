# P666Z — الموقع الشخصي ومركز التحكم بالثيمات الاحتفالية

تطوير شامل للموقع الشخصي لـ **رضا الموسوي (`@p666z`)** على GitHub Pages مع:

- إعادة تصميم كاملة للهوية البصرية (Arabic RTL + Responsive Mobile First).
- **5 ثيمات احتفالية غنية برسومات SVG مخصصة** (بدون Emojis):
  1. **Halloween** — قرع مضيء، عناكب وخيوط، خفافيش متحركة، شبح، قمر، وقبعة ساحر.
  2. **Christmas** — قبعة سانتا على الشعار والصورة، شجرة ميلاد، أضواء متلألئة، هدايا، عكاز حلوى، جرس، رنّة، وثلوج متساقطة.
  3. **New Year** — ألعاب نارية ذهبية، كونفيتي، بالونات، قبعة حفلة، شرائط، وعداد سنة ديناميكي.
  4. **Autumn (الخريف الدافئ)** — أوراق قيقب وبلوط، فانوس دافئ، بلوط، وغصن خريفي.
  5. **Spring (الربيع المزهر)** — أزهار كرز، فراشات مرفرفة، توليب، وبتلات متساقطة.
- **تحميل كسول (Lazy Loading)** بحيث يتم تحميل CSS وSVG للثيم النشط فقط.
- **تحوّل الشعار الموسمي** مع الحفاظ على الهوية الأصلية ووضوح القراءة.
- **لوحة إدارة المالك** متاحة على:
  - `/p666z/admin/`
  - `/p666z/p666z/` (تحويل مباشر إلى لوحة الإدارة)
- **فصل تام بين التفاعلات الحقيقية وOverrides اليدوية** مع الحفاظ على بيانات `GAS_URL` الحالية.
- **جدولة تلقائية للمناسبات بتوقيت `Asia/Baghdad`** مع التحكم بأولوية التداخل.
- **أمان خادمي كامل**:
  - `firestore.rules` (تحقق مزدوج عبر Custom Claims ووثيقة `admins/{uid}`).
  - `functions/index.js` (تهيئة ذرية لمرة واحدة للمالك `p666z` محمية بـ `BOOTSTRAP_SECRET`).
  - `worker/src/index.js` (بديل Cloudflare Worker مناسب لخطة Firebase Spark المجانية).

## خطوات التفعيل المباشر مع Firebase

1. أنشئ مشروعاً في [Firebase Console](https://console.firebase.google.com/) أو استخدم مشروعك الحالي.
2. فعّل **Authentication -> Email/Password** وأضف `p666z.github.io` ضمن **Authorized Domains**.
3. أنشئ قاعدة بيانات **Firestore Database**.
4. الصق بيانات Web App العامة داخل `js/config.js` واجعل `enabled: true`.
5. انشر القواعد والفهارس:
   ```bash
   npx firebase-tools@latest deploy --only firestore:rules,firestore:indexes
   ```
6. اختر أحد خيارات التهيئة الأولى الآمنة للمالك `p666z`:
   - **Firebase Cloud Functions v2** (يتطلب Blaze):
     ```bash
     npx firebase-tools@latest functions:secrets:set BOOTSTRAP_SECRET
     npx firebase-tools@latest deploy --only functions
     ```
   - **أو Cloudflare Worker** (مناسب لخطة Spark المجانية):
     ```bash
     cd worker
     wrangler secret put BOOTSTRAP_SECRET
     wrangler secret put FIREBASE_PROJECT_ID
     wrangler secret put FIREBASE_SERVICE_ACCOUNT_JSON
     wrangler deploy
     ```
7. ضع رابط دالة/Worker التهيئة في `SITE_CONFIG.bootstrapEndpoint` داخل `js/config.js`.
8. افتح لوحة الإدارة، اضغط **«التهيئة الأولى الآمنة للمالك»**، أدخل `BOOTSTRAP_SECRET` وكلمة مرور قوية، ثم يُغلق مسار التهيئة تلقائياً للأبد (`409 Conflict`).

> **ملاحظة:** لا تضع أي كلمات مرور أو مفاتيح سرية داخل المستودع أو ملفات HTML/JS العامة. عند ترك `FIREBASE_CONFIG.enabled = false` يعمل الموقع بلوحة معاينة محلية تحفظ التغييرات مؤقتاً في المتصفح مع استمرار قراءة الإحصائيات الحقيقية من Google Apps Script.
