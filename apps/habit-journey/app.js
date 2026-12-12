/* ==========================================================================
   Habit Journey — ملف بيانات التطبيق (هذا هو الملف الوحيد الذي تعدّله لكل تطبيق)
   --------------------------------------------------------------------------
   - L("English", "العربية") = نص بلغتين.
   - الحقول الاختيارية (version, steps, highlights, languages, sections...) إن حذفتها
     يختفي القسم الخاص بها تلقائياً من صفحة التطبيق.
   - الصور تكون في نفس المجلد:
       icon.webp (512)، icon-192.webp، cover.webp (1024×500)، og.jpg (1200×630)، shots/*.webp
   ========================================================================== */
AZTRA_APP({
  slug: "habit-journey",                 // يجب أن يطابق اسم المجلد
  name: "Habit Journey",
  category: L("Productivity", "الإنتاجية"),
  schemaCategory: "ProductivityApplication",   // لـ SEO: GameApplication, EducationApplication, UtilitiesApplication...
  platform: "Android",
  price: L("Free", "مجاني"),              // ← تأكد من السعر الصحيح
  version: "",                           // ← مثال: "1.0.0" (إن تُرك فارغاً يُخفى)
  playUrl: "",                           // ← ألصق رابط Google Play بعد النشر فيتفعّل الزر
  privacyUpdated: "2026-12-06",

  tagline: L("Small habits. Big journeys.", "عادات صغيرة. رحلات كبيرة."),
  short: L(
    "Build better habits, stay consistent, and turn your daily progress into a rewarding journey through 30 unique stages.",
    "ابنِ عادات أفضل، وحافظ على استمراريتك، وحوّل تقدّمك اليومي إلى رحلة ممتعة عبر 30 مرحلة فريدة."
  ),

  /* لقطات الشاشة (المعرض) */
  shots: [
    { f: "1_build.webp",   a: L("The Today screen with progress, XP and daily quests", "شاشة اليوم مع التقدّم والنقاط والمهام اليومية") },
    { f: "2_ways.webp",    a: L("Habit types: yes/no, counters, timers, goals and checklists", "أنواع العادات: نعم/لا وعدّادات ومؤقّتات وأهداف وقوائم") },
    { f: "3_plan.webp",    a: L("Daily plan on a timeline with start times and deadlines", "خطة اليوم على خط زمني بأوقات بدء ومواعيد نهائية") },
    { f: "4_stages.webp",  a: L("The journey of 30 stages", "الرحلة بمراحلها الثلاثين") },
    { f: "5_themes.webp",  a: L("A different theme for every stage", "ثيم مختلف لكل مرحلة") },
    { f: "6_rewards.webp", a: L("XP, quests, badges and streak shields", "نقاط XP ومهام وأوسمة ودروع السلاسل") },
    { f: "7_dark.webp",    a: L("Light and dark appearance", "المظهر الفاتح والداكن") }
  ],
  hero: ["4_stages.webp", "1_build.webp", "3_plan.webp"],   // اللقطات الثلاث في أعلى الصفحة

  /* أقسام الشرح: لقطة كبيرة بجانب عنوان وفقرة (يتبدّل جانب اللقطة تلقائياً) */
  sections: [
    { shot: "1_build.webp",
      t: L("Take control of your day", "تحكّم بيومك"),
      p: L("The Today screen brings your habits, progress, XP and daily quests together, so you can see at once what is done and what is left.",
           "تجمع شاشة اليوم عاداتك وتقدّمك ونقاط XP ومهامك اليومية في مكان واحد، لترى فوراً ما أنجزته وما تبقّى.") },
    { shot: "2_ways.webp",
      t: L("Build habits your way", "ابنِ عاداتك بطريقتك"),
      p: L("Choose from nine habit types: yes/no, one-time task, quit a bad habit, counter, long-term goal, timer, stopwatch, focus session and checklist. Schedules can be daily, on chosen weekdays, several times a week or on specific dates.",
           "اختر من تسعة أنواع من العادات: نعم/لا، مهمة لمرة واحدة، ترك عادة سيئة، عدّاد، هدف طويل المدى، مؤقّت، ساعة إيقاف، جلسة تركيز وقائمة تحقق. ويمكن أن يكون الجدول يومياً أو في أيام محددة أو عدة مرات في الأسبوع أو في تواريخ محددة.") },
    { shot: "3_plan.webp",
      t: L("Plan your day with clarity", "خطّط يومك بوضوح"),
      p: L("Give each habit a start time and a deadline and see the whole day laid out. Reminders reach you at the times you choose.",
           "أعطِ كل عادة وقت بدء وموعداً نهائياً وشاهد يومك كاملاً مرتّباً. وتصلك التذكيرات في الأوقات التي تختارها.") },
    { shot: "4_stages.webp",
      t: L("Unlock 30 unique stages", "افتح 30 مرحلة فريدة"),
      p: L("Consistency moves you along a journey of 30 stages. Each stage unlocks a new world with its own look.",
           "يدفعك الالتزام للتقدّم في رحلة من 30 مرحلة، وتفتح كل مرحلة عالماً جديداً بمظهر خاص.") },
    { shot: "5_themes.webp",
      t: L("A new look at every stage", "مظهر جديد في كل مرحلة"),
      p: L("Every stage comes with its own colours and background, in both light and dark appearance.",
           "لكل مرحلة ألوانها وخلفيتها الخاصة، بالمظهرين الفاتح والداكن.") },
    { shot: "6_rewards.webp",
      t: L("Make progress rewarding", "اجعل التقدّم مجزياً"),
      p: L("Earn XP for what you complete, finish daily and weekly quests that carry no penalty, collect badges, and use streak shields to protect a day you missed.",
           "اكسب نقاط XP على ما تنجزه، وأتمّ مهام يومية وأسبوعية بلا عقوبة، واجمع الأوسمة، واستخدم دروع السلسلة لحماية يوم فاتك.") },
    { shot: "7_dark.webp",
      t: L("Make it yours", "اجعله لك"),
      p: L("Switch between light and dark appearance, or follow your phone's setting.",
           "بدّل بين المظهر الفاتح والداكن، أو اتبع إعداد هاتفك.") }
  ],

  /* ملخّص خصوصية خاص بهذا التطبيق (اختياري) */
  highlights: {
    title: L("Your data. Your device.", "بياناتك. على جهازك."),
    text: L("Your habits are personal. Keep them that way.", "عاداتك شأنك الخاص. فلتبقَ كذلك."),
    items: [L("No account", "لا يتطلب حساباً"), L("No tracking", "دون تتبّع"), L("Fully offline", "يعمل دون إنترنت"), L("No ads", "دون إعلانات"), L("20 languages", "يدعم 20 لغة")]
  },

  /* خطوات الاستخدام (اختياري) */
  steps: [
    { t: L("Add your habits", "أضِف عاداتك"), p: L("Pick a type and a schedule that fits your day.", "اختر النوع والجدول المناسب ليومك.") },
    { t: L("Do them daily", "أنجزها يومياً"), p: L("Tick, count or time each habit as you go.", "علّم أو عُدّ أو قِس وقت كل عادة أثناء إنجازها.") },
    { t: L("Earn XP", "اكسب النقاط"), p: L("Build streaks, finish quests and collect badges.", "ابنِ السلاسل وأنجز المهام واجمع الأوسمة.") },
    { t: L("Unlock new stages", "افتح مراحل جديدة"), p: L("Reach new stages and unlock a new world each time.", "بلوغ مراحل جديدة يفتح لك عالماً جديداً في كل مرة.") }
  ],

  /* اللغات المدعومة (اختياري — إن حذفته يختفي القسم) */
  languages: ["English", "العربية", "বাংলা", "Deutsch", "Español", "Français", "हिन्दी", "Bahasa Indonesia", "Italiano", "日本語", "한국어", "Bahasa Melayu", "Nederlands", "Polski", "Português (Brasil)", "Русский", "ไทย", "Türkçe", "Tiếng Việt", "简体中文"],

  faq: [
    { q: L("Is Habit Journey available yet?", "هل Habit Journey متاح الآن؟"),
      a: L("It is coming soon to Google Play. The button on this page switches on as soon as the app is live.", "سيصدر قريباً على Google Play. وسيتفعّل الزر في هذه الصفحة فور نشر التطبيق.") },
    { q: L("Which devices does it run on?", "على أي الأجهزة يعمل؟"),
      a: L("Habit Journey is built for Android.", "تم تصميم Habit Journey لنظام أندرويد.") },
    { q: L("Do I need an account or internet?", "هل أحتاج إلى حساب أو إنترنت؟"),
      a: L("No. There is nothing to sign up for, and the app does not use the internet at all.", "لا. لا يوجد تسجيل، والتطبيق لا يستخدم الإنترنت إطلاقاً.") },
    { q: L("Where is my data stored?", "أين تُخزَّن بياناتي؟"),
      a: L("Only on your device, in the app's private storage. The studio cannot see it, and app backups are turned off. Uninstalling the app or clearing its storage deletes your data for good, so export a backup file yourself before changing phones.", "على جهازك فقط، داخل التخزين الخاص بالتطبيق. لا يستطيع الاستوديو رؤيتها، والنسخ الاحتياطي التلقائي للتطبيق معطّل. حذف التطبيق أو مسح تخزينه يحذف بياناتك نهائياً، لذا صدّر ملف نسخة احتياطية بنفسك قبل تغيير الهاتف.") },
    { q: L("Are there ads or tracking?", "هل توجد إعلانات أو تتبّع؟"),
      a: L("No ads, no analytics and no tracking.", "لا إعلانات ولا تحليلات ولا تتبّع.") },
    { q: L("What happens if I miss a day?", "ماذا يحدث إذا فاتني يوم؟"),
      a: L("Streak shields can protect a missed day, and quests never carry a penalty. How strict the app is about missed habits is your choice: Light, Normal or Strict.", "يمكن لدروع السلسلة حماية يوم فاتك، ولا عقوبة على المهام. وأنت من يختار مدى صرامة التطبيق مع العادات الفائتة: خفيف أو عادي أو صارم.") },
    { q: L("Which languages are supported?", "ما اللغات المدعومة؟"),
      a: L("20 languages, including Arabic with a full right-to-left layout. You can switch language inside the app.", "20 لغة، منها العربية مع تخطيط كامل من اليمين إلى اليسار. ويمكنك تغيير اللغة من داخل التطبيق.") },
    { q: L("Why does it ask for permissions?", "لماذا يطلب التطبيق صلاحيات؟"),
      a: L("Notifications and exact alarms deliver your reminders on time, start-up access restores them after a restart, and vibration is for optional haptic feedback. A few optional permissions are used only if you turn on app blocking during focus sessions. Details are in the privacy policy.", "الإشعارات والتنبيهات الدقيقة لتصلك التذكيرات في وقتها، وصلاحية التشغيل عند الإقلاع لاستعادتها بعد إعادة التشغيل، والاهتزاز للتجاوب اللمسي الاختياري. وهناك صلاحيات اختيارية قليلة لا تُستخدم إلا إذا فعّلت حظر التطبيقات أثناء جلسات التركيز. التفاصيل في سياسة الخصوصية.") },
    { q: L("How do I report a bug or suggest an idea?", "كيف أبلّغ عن خلل أو أقترح فكرة؟"),
      a: L("Use “Report a bug / Suggest an idea” inside the app, or email aztraspace@gmail.com.", "استخدم «الإبلاغ عن خلل / اقتراح فكرة» من داخل التطبيق، أو راسل aztraspace@gmail.com.") }
  ],

  privacy: {
    title: L("Habit Journey — Privacy Policy", "Habit Journey — سياسة الخصوصية"),
    desc: L("What Habit Journey does with your information: your data stays on your device and is never collected.", "ما يفعله Habit Journey بمعلوماتك: تبقى بياناتك على جهازك ولا تُجمَع أبداً."),
    intro: L(
      "Habit Journey (“the app”) is developed by Aztra Space (“we”). This policy explains what the app does with your information. In short: **your data stays on your device, and we do not collect it.**",
      "يطوّر Aztra Space تطبيق Habit Journey («التطبيق»). توضّح هذه السياسة ما يفعله التطبيق بمعلوماتك. باختصار: **تبقى بياناتك على جهازك ونحن لا نجمعها.**"
    ),
    sections: [
      { h: L("Information we collect", "المعلومات التي نجمعها"),
        p: L(["None. The app has no accounts, no sign-in, no advertising, no analytics and no tracking. The app does not request internet access, so it cannot send your data anywhere."],
             ["لا شيء. لا يحتوي التطبيق على حسابات ولا تسجيل دخول ولا إعلانات ولا تحليلات ولا تتبّع. ولا يطلب التطبيق صلاحية الإنترنت، فلا يستطيع إرسال بياناتك إلى أي مكان."]) },
      { h: L("Information stored on your device", "المعلومات المخزّنة على جهازك"),
        p: L(["The habits, notes, progress, settings and reminder times you enter are stored locally on your device, inside the app's private storage. We cannot see them. App backups are turned off, so this data is not copied to any cloud by the app. Uninstalling the app or clearing its storage deletes it permanently."],
             ["العادات والملاحظات والتقدّم والإعدادات وأوقات التذكير التي تدخلها تُخزَّن محلياً على جهازك داخل التخزين الخاص بالتطبيق. ولا نستطيع رؤيتها. النسخ الاحتياطي للتطبيق معطّل، فلا ينسخ التطبيق هذه البيانات إلى أي سحابة. وحذف التطبيق أو مسح تخزينه يحذفها نهائياً."]) },
      { h: L("Permissions", "الصلاحيات"),
        ul: L([
          "**Notifications**: to show the habit reminders you set.",
          "**Exact alarms**: to deliver a reminder at the exact time you chose.",
          "**Run at start-up**: to restore your reminders after the phone restarts.",
          "**Vibration**: for optional haptic feedback.",
          "**Usage access, Display over other apps, Foreground service** (optional, Focus habits only): when you turn on “Block apps while focusing” and a focus session is running, the app checks on your device which app is on screen and, if it is one you chose, covers it with a “back to focus” screen. This information is never stored, recorded or sent anywhere. You can revoke these permissions at any time in Android settings.",
          "**Do Not Disturb access** (optional): to silence notifications during a focus session and restore your previous setting afterwards."
        ], [
          "**الإشعارات**: لعرض تذكيرات العادات التي تضبطها.",
          "**التنبيهات الدقيقة**: لإيصال التذكير في الوقت الدقيق الذي اخترته.",
          "**التشغيل عند الإقلاع**: لاستعادة تذكيراتك بعد إعادة تشغيل الهاتف.",
          "**الاهتزاز**: للتجاوب اللمسي الاختياري.",
          "**الوصول إلى بيانات الاستخدام، والعرض فوق التطبيقات الأخرى، والخدمة في المقدمة** (اختيارية، لعادات التركيز فقط): عند تفعيل «حظر التطبيقات أثناء التركيز» وأثناء جلسة تركيز جارية، يتحقق التطبيق على جهازك من التطبيق الظاهر على الشاشة، فإن كان أحد ما اخترته غطّاه بشاشة «العودة إلى التركيز». هذه المعلومة لا تُخزَّن ولا تُسجَّل ولا تُرسَل إلى أي مكان. ويمكنك سحب هذه الصلاحيات في أي وقت من إعدادات أندرويد.",
          "**الوصول إلى «عدم الإزعاج»** (اختياري): لكتم الإشعارات أثناء جلسة التركيز واستعادة إعدادك السابق بعدها."
        ]),
        p2: L(["These are used only on your device and only for the features above."], ["تُستخدم هذه الصلاحيات على جهازك فقط وللميزات المذكورة أعلاه فقط."]) },
      { h: L("Feedback emails", "رسائل الملاحظات"),
        p: L(["“Report a bug / Suggest an idea” opens your own email app with a message addressed to the developer. Nothing is sent unless you press Send in your email app; the message contains only what you typed plus the app version, Android version, phone model and language."],
             ["يفتح «الإبلاغ عن خلل / اقتراح فكرة» تطبيق البريد لديك برسالة موجّهة إلى المطوّر. ولا يُرسَل شيء ما لم تضغط «إرسال» في تطبيق البريد؛ وتتضمن الرسالة فقط ما كتبته مع إصدار التطبيق وإصدار أندرويد وطراز الهاتف واللغة."]) },
      { h: L("Children", "الأطفال"),
        p: L(["The app does not knowingly collect any information from anyone, including children."], ["لا يجمع التطبيق عن علم أي معلومات من أي شخص، بما في ذلك الأطفال."]) },
      { h: L("Changes", "التغييرات"),
        p: L(["If this policy changes, the new version will be published at this same address with a new date."], ["إذا تغيّرت هذه السياسة فستُنشر النسخة الجديدة على العنوان نفسه مع تاريخ جديد."]) },
      { h: L("Contact", "التواصل"),
        p: L(["Aztra Space — aztraspace@gmail.com"], ["Aztra Space — aztraspace@gmail.com"]) }
    ]
  }
});
