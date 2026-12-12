# موقع Aztra Space — الدليل (للمبتدئين)

موقع ثابت (HTML/CSS/JS) يعمل على GitHub Pages بلا خادم. عربي/إنجليزي مع RTL، فاتح/داكن.

## 1) هيكل الملفات
- `assets/js/data.js` — بيانات الاستوديو (الاسم، البريد، GitHub، Instagram، **رابط الموقع `site.url`**) ونصوص الواجهة والشروط.
- `apps/<slug>/app.js` — **ملف بيانات التطبيق الوحيد**: الاسم، الوصف، الفئة، السعر، الإصدار، رابط Google Play، المزايا، اللقطات، اللغات (اختيارية)، الأسئلة الشائعة، سياسة الخصوصية.
- `apps/<slug>/` — صور التطبيق أيضاً: `icon.webp`, `icon-192.webp`, `cover.webp`, `og.jpg`, `shots/*.webp`.
- `assets/css/style.css` — التصميم. الألوان في أعلاه كمتغيرات (`--green --teal --night --white`).
- `tools/build.js` — يولّد الصفحات وخريطة الموقع.

## 2) إضافة تطبيق جديد
1. انسخ مجلد `apps/habit-journey` وسمّه باسم التطبيق الجديد بحروف إنجليزية صغيرة (مثل `apps/my-game`).
2. ضع صور التطبيق مكان القديمة (بنفس الأسماء).
3. افتح `apps/my-game/app.js` وعدّل القيم (غيّر `slug` ليطابق اسم المجلد). احذف أي قسم لا تحتاجه (مثل `languages` أو `steps`) فيختفي تلقائياً.
4. شغّل `node tools/build.js` (يحتاج Node.js؛ في Termux: `pkg install nodejs`). هذا يضيف التطبيق للصفحة الرئيسية والفوتر وخريطة الموقع.
   - ملاحظة صريحة: الموقع الثابت لا يستطيع قراءة قائمة المجلدات، لذا يوجد سجل `apps/index.js` يولّده هذا الأمر. بدون Node: أضف اسم المجلد يدوياً في `apps/index.js` وانسخ ملف `index.html` من تطبيق موجود وعدّل عنوانه ووصفه.
5. ارفع الملفات (القسم 4).

## 3) عند نشر التطبيق على Google Play
في `app.js` ضع الرابط في `playUrl` (يتحوّل الزر المعطّل إلى زر فعّال) واكتب `version` و`price` الصحيحين. القيمة الحالية للسعر "مجاني" افتراضية — تحقق منها.

## 4) رفع الموقع واستبدال الملفات في GitHub
المستودع: `aztraspace.github.io` (فرع main، ملف `.nojekyll` موجود).
- **Termux:** انسخ المحتوى الجديد فوق مجلد المستودع، واحذف القديم (`assets/img/apps/`, `tools/new_app.py`, `tools/prerender.js`)، ثم:
  `git add -A && git commit -m "Redesign" && git push`
- **من الكمبيوتر (رفع بالويب):** اسحب الملفات والمجلدات إلى المستودع (Add file → Upload files). الرفع لا يحذف الملفات القديمة، فاحذف المذكورة أعلاه يدوياً.
- بعد دقيقة افتح `https://aztraspace.github.io`. أبقِ رابط الخصوصية القديم حتى تحدّث Play Console بالرابط الجديد: `https://aztraspace.github.io/apps/habit-journey/privacy/`.

## 5) دومين مخصص
بعد شراء الدومين: شغّل `python3 tools/set_domain.py https://yourdomain.com` ثم `node tools/build.js`، وأضف الدومين في Settings → Pages.

## 6) الشعار والخط
الشعار الآن SVG: `assets/img/aztra-mark-dark.svg` (للوضع الفاتح) و`aztra-mark-light.svg` (للداكن) و`aztra-icon.svg` (الأيقونة المربعة) و`favicon.svg`. الخطوط بصيغة WOFF2.
الاسم نص حيّ بخط Inter: AZTRA وزن 800 + SPACE وزن 400، أحرف كبيرة، letter-spacing ‎.2em‎ (15px؛ على الهاتف 13px/.14em).

## 7) الخط العربي محلياً (اختياري)
افتراضياً يُحمَّل Cairo من Google Fonts. لاستضافته محلياً: نزّل Cairo (وزن 400 و600 و800) بصيغة woff2 من موقع google-webfonts-helper، وسمّها `cairo-400.woff2` و`cairo-600.woff2` و`cairo-800.woff2` وضعها في `assets/fonts/`، ثم غيّر في `assets/js/data.js` السطر `arabicFont: "google"` إلى `"local"`.

## 8) Google Search Console
1) افتح search.google.com/search-console وأضف الموقع (URL prefix).
2) اختر طريقة "وسم HTML" وانسخ قيمة content فقط.
3) ضعها في `data.js` داخل `googleVerification: "..."` ثم شغّل `node tools/build.js` وارفع الملفات.
4) اضغط Verify ثم أرسل `https://aztraspace.github.io/sitemap.xml` من قسم Sitemaps.
