/* ==========================================================================
   Aztra Space — بيانات الاستوديو والواجهة (نصوص عامة للموقع كله)
   --------------------------------------------------------------------------
   - لتعديل نص عام: ابحث عنه هنا (en = الإنجليزية، ar = العربية).
   - التطبيقات ليست هنا: كل تطبيق له ملفه  apps/<slug>/app.js
   ========================================================================== */

function L(en, ar) { return { en: en, ar: ar }; }

window.AZTRA = {
  site: {
    name: "Aztra Space",
    url: "https://aztraspace.github.io",      // عنوان الموقع (يُستخدم في sitemap وOpen Graph)
    email: "aztraspace@gmail.com",
    github: "https://github.com/aztraspace",
    instagram: "https://instagram.com/aztraspace",
    since: 2026,
    arabicFont: "google",                    // "google" = يُحمَّل من Google Fonts، "local" = من assets/fonts/ (انظر README)
    googleVerification: ""                   // رمز التحقق من Google Search Console (اختياري)
  },
  apps: [],   // تُملأ تلقائياً من apps/<slug>/app.js

  ui: {
    en: {
      skip: "Skip to content",
      "nav.apps": "Our Apps", "nav.about": "About", "nav.contact": "Contact", "nav.menu": "Menu",
      "lang.switch": "العربية", "lang.short": "AR", "lang.label": "Switch language to Arabic",
      "theme.label": "Toggle light / dark mode",

      "home.title": "Aztra Space — Independent App Studio",
      "home.desc": "Discover thoughtfully designed mobile apps by Aztra Space, an independent app studio focused on simplicity, functionality, and user experience.",
      "hero.eyebrow": "Independent app studio",
      "hero.title": "Thoughtfully designed.<br><em>Purposefully built.</em>",
      "hero.sub": "Independent mobile apps built to make everyday life a little better.",
      "hero.cta": "Explore apps",

      "about.title": "About Aztra Space",
      "about.text": "Aztra Space is an independent app studio founded by a solo developer, with a focus on thoughtful design, meaningful functionality, and simple user experiences.",
      "about.text2": "Every app starts with an idea and is built with purpose, care, and attention to detail.",
      "phil.title": "Our philosophy",
      "ab1.t": "Thoughtful Design", "ab1.p": "Clean interfaces and intuitive experiences, with attention to every detail.",
      "ab2.t": "Respect for Privacy", "ab2.p": "Transparent privacy practices, with respect for your personal information.",
      "ab3.t": "Independent Development", "ab3.p": "Built independently, with a focus on quality and meaningful improvements.",

      "apps.title": "Our Apps",
      "apps.sub": "Discover apps designed to make everyday life better.",
      "apps.view": "Explore app",
      "apps.nojs": "Apps:",
      "status.soon": "Coming soon to Google Play",
      "status.live": "Available on Google Play",

      "contact.title": "Get in touch",
      "contact.text": "Have a question, an idea, or feedback? We'd love to hear from you.",
      "contact.send": "Email us", "contact.copy": "Copy email", "contact.copied": "Email address copied", "contact.fail": "Couldn't copy automatically. Please copy the address manually.",

      "foot.tag": "Independent app studio.",
      "foot.apps": "Apps", "foot.legal": "Legal", "foot.follow": "Find us online",
      "foot.privacy": "Privacy — {app}", "foot.terms": "Terms of use",
      "foot.rights": "All rights reserved.",
      "foot.top": "Back to top",

      "app.back": "All apps",
      "app.play": "Get it on Google Play", "app.playSoon": "Google Play — Coming soon",
      "app.privacy": "Privacy policy",
      "info.dev": "Developer", "info.cat": "Category", "info.plat": "Platform", "info.price": "Price", "info.ver": "Version",
      "app.shots": "Screenshots",
      "app.prev": "Previous", "app.next": "Next", "app.close": "Close",
      "app.features": "Features",
      "app.steps": "How it works",
      "app.privacyH": "Privacy",
      "app.privacy.link": "Read the privacy policy",
      "app.langs": "Languages supported by this app",
      "app.faq": "Frequently asked questions",
      "app.cta.t": "Questions about {app}?",
      "app.cta.p": "Email the studio and mention the app's name.",
      "app.notfound": "App not found",
      "app.region": "Screenshots, swipe to browse",

      "doc.updated": "Last updated", "doc.backto": "Back to {app}",
      "doc.trans": "",
      "terms.title": "Terms of use — Aztra Space",
      "terms.desc": "Terms for using the Aztra Space website and apps.",
      "terms.h1": "Terms of use",

      "nf.title": "Page not found — Aztra Space",
      "nf.h": "Page not found", "nf.p": "This page doesn't exist or has moved.", "nf.home": "Back to home"
    },
    ar: {
      skip: "تخطَّ إلى المحتوى",
      "nav.apps": "تطبيقاتنا", "nav.about": "من نحن", "nav.contact": "تواصل", "nav.menu": "القائمة",
      "lang.switch": "English", "lang.short": "EN", "lang.label": "تبديل اللغة إلى الإنجليزية",
      "theme.label": "تبديل الوضع الفاتح / الداكن",

      "home.title": "Aztra Space — استوديو مستقل لتطوير التطبيقات",
      "home.desc": "اكتشف تطبيقات جوّال مصمّمة بعناية من Aztra Space، استوديو مستقل يركّز على البساطة والوظائف المفيدة وتجربة الاستخدام.",
      "hero.eyebrow": "استوديو مستقل لتطوير التطبيقات",
      "hero.title": "مصمّمة بعناية.<br><em>مطوّرة بهدف.</em>",
      "hero.sub": "تطبيقات جوّال مستقلة، صُمّمت لتجعل الحياة اليومية أفضل.",
      "hero.cta": "استكشف التطبيقات",

      "about.title": "عن Aztra Space",
      "about.text": "AZTRA SPACE استوديو مستقل لتطوير التطبيقات، أسسه مطوّر مستقل، ويركّز على التصميم المدروس والوظائف المفيدة وتجارب الاستخدام البسيطة.",
      "about.text2": "يبدأ كل تطبيق بفكرة، ويُطوَّر بهدف واضح وعناية بالتفاصيل.",
      "phil.title": "فلسفتنا",
      "ab1.t": "التصميم المدروس", "ab1.p": "واجهات واضحة وتجارب استخدام سهلة، مع عناية بكل تفصيل.",
      "ab2.t": "احترام الخصوصية", "ab2.p": "ممارسات خصوصية شفافة، مع احترام لمعلوماتك الشخصية.",
      "ab3.t": "التطوير المستقل", "ab3.p": "تطوير مستقل يركّز على الجودة والتحسينات ذات المعنى.",

      "apps.title": "تطبيقاتنا",
      "apps.sub": "اكتشف تطبيقات صُمّمت لتجعل الحياة اليومية أفضل.",
      "apps.view": "استكشف التطبيق",
      "apps.nojs": "التطبيقات:",
      "status.soon": "قريباً على Google Play",
      "status.live": "متاح على Google Play",

      "contact.title": "تواصل معنا",
      "contact.text": "لديك سؤال أو فكرة أو ملاحظة؟ يسعدنا سماعها.",
      "contact.send": "راسلنا", "contact.copy": "نسخ البريد", "contact.copied": "تم نسخ البريد الإلكتروني", "contact.fail": "تعذّر النسخ تلقائياً. يُرجى نسخ العنوان يدوياً.",

      "foot.tag": "استوديو مستقل لتطوير التطبيقات.",
      "foot.apps": "التطبيقات", "foot.legal": "قانوني", "foot.follow": "تجدنا على الإنترنت",
      "foot.privacy": "الخصوصية — {app}", "foot.terms": "شروط الاستخدام",
      "foot.rights": "جميع الحقوق محفوظة.",
      "foot.top": "العودة للأعلى",

      "app.back": "جميع التطبيقات",
      "app.play": "حمّله من Google Play", "app.playSoon": "Google Play — قريباً",
      "app.privacy": "سياسة الخصوصية",
      "info.dev": "المطوّر", "info.cat": "الفئة", "info.plat": "المنصة", "info.price": "السعر", "info.ver": "الإصدار",
      "app.shots": "لقطات الشاشة",
      "app.prev": "السابق", "app.next": "التالي", "app.close": "إغلاق",
      "app.features": "الميزات",
      "app.steps": "كيف يعمل",
      "app.privacyH": "الخصوصية",
      "app.privacy.link": "اقرأ سياسة الخصوصية",
      "app.langs": "اللغات المدعومة في هذا التطبيق",
      "app.faq": "الأسئلة الشائعة",
      "app.cta.t": "أسئلة حول {app}؟",
      "app.cta.p": "راسل الاستوديو واذكر اسم التطبيق.",
      "app.notfound": "التطبيق غير موجود",
      "app.region": "لقطات الشاشة، اسحب للتصفّح",

      "doc.updated": "آخر تحديث", "doc.backto": "العودة إلى {app}",
      "doc.trans": "هذا النص العربي ترجمة للنسخة الإنجليزية؛ وعند أي اختلاف تُعتمد النسخة الإنجليزية.",
      "terms.title": "شروط الاستخدام — Aztra Space",
      "terms.desc": "شروط استخدام موقع Aztra Space وتطبيقاته.",
      "terms.h1": "شروط الاستخدام",

      "nf.title": "الصفحة غير موجودة — Aztra Space",
      "nf.h": "الصفحة غير موجودة", "nf.p": "هذه الصفحة غير موجودة أو تم نقلها.", "nf.home": "العودة للرئيسية"
    }
  },

  /* --------------------------------- الشروط --------------------------------- */
  terms: {
    updated: "2026-12-10",
    en: [
      { h: "Using the website and apps", p: ["These terms apply to the Aztra Space website and to apps published by Aztra Space (“the studio”). By using them you agree to these terms. If you don't agree, please don't use them."] },
      { h: "Personal use", p: ["Apps are provided for your personal, non-commercial use unless stated otherwise on the app's page. Please don't copy, resell, reverse-engineer or redistribute them or their content, except where the law allows it."] },
      { h: "Provided “as is”", p: ["The studio works to make its apps reliable, but they are provided “as is”, without warranties of any kind. To the extent the law allows, the studio is not liable for any loss arising from using the website or apps, including loss of data. Please keep your own backups of anything important."] },
      { h: "Your data", p: ["Each app has its own privacy policy that explains how it handles information. It is available from the app's page and from the footer of this website."] },
      { h: "Intellectual property", p: ["The names, logos, designs, text and code of Aztra Space and its apps belong to the studio unless stated otherwise. Third-party names such as Google Play and Android belong to their owners."] },
      { h: "Stores and third parties", p: ["Apps are distributed through third-party stores such as Google Play. The store's own terms also apply when you download or use an app from it."] },
      { h: "Changes", p: ["These terms may be updated from time to time. The latest version is always published on this page with its date."] },
      { h: "Contact", p: ["Questions about these terms? Write to aztraspace@gmail.com."] }
    ],
    ar: [
      { h: "استخدام الموقع والتطبيقات", p: ["تنطبق هذه الشروط على موقع Aztra Space وعلى التطبيقات التي ينشرها («الاستوديو»). باستخدامك لها فإنك توافق على هذه الشروط. وإن لم توافق فنرجو عدم استخدامها."] },
      { h: "الاستخدام الشخصي", p: ["تُقدَّم التطبيقات لاستخدامك الشخصي غير التجاري ما لم يُذكر خلاف ذلك في صفحة التطبيق. يُرجى عدم نسخها أو إعادة بيعها أو فكّ هندستها أو إعادة توزيعها أو توزيع محتواها، إلا حيث يسمح القانون بذلك."] },
      { h: "تُقدَّم «كما هي»", p: ["يسعى الاستوديو لتكون تطبيقاته موثوقة، لكنها تُقدَّم «كما هي» دون ضمانات من أي نوع. وبالقدر الذي يسمح به القانون، لا يتحمّل الاستوديو مسؤولية أي خسارة ناتجة عن استخدام الموقع أو التطبيقات، بما في ذلك فقدان البيانات. نرجو الاحتفاظ بنسخك الاحتياطية الخاصة لكل ما هو مهم."] },
      { h: "بياناتك", p: ["لكل تطبيق سياسة خصوصية خاصة به توضّح كيفية تعامله مع المعلومات. وهي متاحة من صفحة التطبيق ومن تذييل هذا الموقع."] },
      { h: "الملكية الفكرية", p: ["الأسماء والشعارات والتصاميم والنصوص والأكواد الخاصة بـ Aztra Space وتطبيقاته ملك للاستوديو ما لم يُذكر خلاف ذلك. أما أسماء الأطراف الأخرى مثل Google Play وAndroid فهي ملك لأصحابها."] },
      { h: "المتاجر والأطراف الثالثة", p: ["تُوزَّع التطبيقات عبر متاجر خارجية مثل Google Play، وتسري شروط المتجر نفسه أيضاً عند تنزيل أي تطبيق منه أو استخدامه."] },
      { h: "التغييرات", p: ["قد تُحدَّث هذه الشروط من وقت لآخر. وتُنشر أحدث نسخة دائماً في هذه الصفحة مع تاريخها."] },
      { h: "التواصل", p: ["أسئلة حول هذه الشروط؟ راسل aztraspace@gmail.com."] }
    ]
  }
};

/* تستدعيها ملفات apps/<slug>/app.js لتسجيل التطبيق */
window.AZTRA_APP = function (app) { window.AZTRA.apps.push(app); };
