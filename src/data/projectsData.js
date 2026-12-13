const seq = (prefix, count = 8) =>
  Array.from({ length: count }, (_, idx) => `${prefix}/${String(idx + 1).padStart(2, "0")}.webp`);

export const projectsData = [
  {
    id: "ghaith",
    number: "01",
    category: "islamic",
    storeType: "play",
    storeUrl: "https://play.google.com/store/apps/details?id=com.ghaith.muslim.app",
    accent: "#9F2D46",
    stageTintLight: "#FAF0F2",
    stageTintDark: "#241318",
    icon: "projects/ghaith/icon.webp",
    banner: {
      ar: "projects/ghaith/banner.webp",
      en: "projects/ghaith/banner-showcase.webp",
    },
    screens: {
      ar: seq("projects/ghaith/ar", 8),
      en: seq("projects/ghaith/en", 8),
    },
    name: {
      ar: "غيث المسلم — رفيقك اليومي",
      en: "Ghaith Muslim — Daily Companion",
    },
    watermark: "GHAITH",
    tagline: {
      ar: "منظومة إسلامية شاملة: القرآن، الحديث، الأذكار، مواقيت الصلاة والقبلة",
      en: "All-in-one Islamic companion: Quran, Hadith, Azkar, Prayer Times & Qibla",
    },
    summary: {
      ar: "أحد أضخم التطبيقات في أعمالي بأكثر من 900 ملف برمجي؛ يجمع القرآن الكريم، ومكتبة الحديث الشريف، والأذكار، ومواقيت الصلاة الدقيقة، وبوصلة القبلة، والتقويم الهجري، والسبحة.",
      en: "My largest production codebase (900+ Dart files, v3.0.0) unifying the Holy Quran, curated Hadith library, daily Azkar, precise prayer timings via Adhan, Qibla compass, and digital Tasbih.",
    },
    challenge: {
      ar: "توحيد 8 وحدات إسلامية متنوعة (صوتيات، نص قرآني، مواقيت جغرافية، بوصلة حساسات، إشعارات مجدولة) في تطبيق واحد سريع وسهل التصفح.",
      en: "Unifying eight rich Islamic modules — audio streaming, Mushaf text, geolocation prayer times, sensor Qibla compass, and scheduled notifications — inside one cohesive, fast experience.",
    },
    solution: {
      ar: "تنظيم المشروع عبر بنية معيارية متماسكة باستخدام BLoC وHive وAdhan وإشعارات مجدولة بالخلفية مع ثيمات ليلية ونهارية مريحة للعين.",
      en: "Structured across modular feature boundaries with BLoC state isolation, Hive caching, Adhan astronomical calculations, and bilingual RTL/LTR Light & Dark themes.",
    },
    highlights: {
      ar: [
        "قرآن كريم + مكتبة حديث متكاملة + أذكار الصباح والمساء",
        "مواقيت صلاة دقيقة حسب الموقع وبوصلة قبلة تفاعلية",
        "ثيم عنابي دافئ في الوضعين الفاتح والداكن مع دعم 10+ لغات بالمتجر",
      ],
      en: [
        "Holy Quran, categorized Hadith books & morning/evening Azkar",
        "Accurate location-based prayer alerts & sensor Qibla compass",
        "Refined crimson identity across Light & Dark themes (v3.0.0)",
      ],
    },
    stack: ["Flutter", "BLoC", "Adhan", "Just Audio", "Hive", "Easy Localization"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "902" },
      { label: { ar: "إصدار الإنتاج", en: "Live Version" }, value: "v3.0" },
      { label: { ar: "الأقسام المدمجة", en: "Core Modules" }, value: "8+" },
    ],
  },
  {
    id: "ayaat",
    number: "02",
    category: "islamic",
    storeType: "play",
    storeUrl: "https://play.google.com/store/apps/details?id=com.quran.ayaatquranmajeed",
    accent: "#C59B42",
    stageTintLight: "#F9F5EA",
    stageTintDark: "#211C12",
    icon: "projects/ayaat/icon.webp",
    banner: {
      ar: "projects/ayaat/banner-ar.webp",
      en: "projects/ayaat/banner-en.webp",
    },
    screens: {
      ar: seq("projects/ayaat/ar", 8),
      en: seq("projects/ayaat/en", 8),
    },
    name: {
      ar: "آيات — القرآن الكريم وتفسيره",
      en: "Ayaat: Quran & Tafsir",
    },
    watermark: "AYAAT",
    tagline: {
      ar: "مصحف بالرسم العثماني (604 صفحات) مع تظليل التلاوة المتزامن والختمة",
      en: "Uthmanic 604-page Mushaf with synced ayah highlighting, Tafsir & Khatma",
    },
    summary: {
      ar: "تطبيق آيات للقرآن الكريم يعرض صفحات مجمع الملك فهد بالرسم العثماني بدقة عالية، مع تظليل مباشر للآية أثناء التلاوة، ومكتبة تفاسير قابلة للتنزيل، ونظام ختمة بـ 4 فواصل ملونة.",
      en: "A full-featured Ayaat Quran companion rendering KFGQPC 604 pages with real-time verse-by-verse audio highlighting, downloadable Tafsir books, range repetition for revision, and Khatma tracking.",
    },
    challenge: {
      ar: "مزامنة توقيت الصوت بالمللي ثانية مع تظليل الآيات داخل صفحات الرسم العثماني، وإتاحة تنزيل التفاسير والعمل بتوافق تام مع الشاشات.",
      en: "Synchronizing millisecond audio timestamps with live ayah highlighting across 604 Uthmanic Mushaf pages while managing downloadable Tafsir books seamlessly.",
    },
    solution: {
      ar: "استخدام محرك qcf_quran_plus مع طبقة مزامنة تلاوة مخصصة عبر mp3quran.net v3، وبطاقات تفسير مدمجة، ومشغل صوتي عائم بتصميم كبسولة أنيق.",
      en: "Built on qcf_quran_plus paired with a custom timestamp synchronization engine, floating capsule audio player, StorageMigrationManager, and high-res ayah share cards.",
    },
    highlights: {
      ar: [
        "تظليل متزامن سطراً بسطر أثناء الاستماع وتكرار آيات المراجعة",
        "مكتبة تفاسير قابلة للتنزيل (الميسر، السعدي، ابن كثير) والترجمة",
        "جدول ختمة ذكي لـ 29 يوماً مع ضبط تقويم أم القرى الهجري",
      ],
      en: [
        "Synced verse-by-verse highlighting & passage repeat controls",
        "Downloadable Arabic Tafsirs + built-in English translation",
        "29-day Khatma planner, 4 color bookmarks & Hijri offset",
      ],
    },
    stack: ["Flutter", "qcf_quran_plus", "audio_service", "BLoC / Cubit", "GoRouter", "Hive"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "414" },
      { label: { ar: "صفحات المصحف", en: "Mushaf Pages" }, value: "604" },
      { label: { ar: "الشاشات المصممة", en: "Reference Screens" }, value: "39+" },
    ],
  },
  {
    id: "athir",
    number: "03",
    category: "islamic",
    storeType: "play",
    storeUrl: "https://play.google.com/store/apps/details?id=com.quranyfy.app",
    accent: "#10B981",
    stageTintLight: "#ECF9F4",
    stageTintDark: "#0F221C",
    icon: "projects/athir/icon.webp",
    banner: {
      ar: "projects/athir/banner-ar.webp",
      en: "projects/athir/banner-en.webp",
    },
    screens: {
      ar: seq("projects/athir/ar", 8),
      en: seq("projects/athir/en", 8),
    },
    name: {
      ar: "أثير — تلاوات القرآن الكريم",
      en: "Athir: Quran Recitations",
    },
    watermark: "ATHIR",
    tagline: {
      ar: "استمع لـ 244 قارئاً بـ 16 رواية مع أصوات الطبيعة والتحميل دون إنترنت",
      en: "Stream 244 Quran reciters across 16 Riwayat with ambient mixer & offline mode",
    },
    summary: {
      ar: "منصة صوتية هادئة للاستماع إلى القرآن الكريم تضم 244 قارئاً ومزيج أصوات طبيعة متزامن، ومؤقت نوم ذكي، وخرائط حرارية لمتابعة ورد الاستماع اليومي.",
      en: "A serene audio-first Quran streaming and offline listening app with 244 reciters, nature ambient audio mixing, lock-screen playback controls, custom playlists, and habit streak heatmaps.",
    },
    challenge: {
      ar: "بناء تجربة استماع طويلة ومستقرة بالخلفية مع مزامنة عرض الآيات، وتنزيل السور موثوقاً دون تلف الملفات عند انقطاع الشبكة.",
      en: "Building reliable background audio streaming with synchronized verse display, atomic offline surah downloads, and high test coverage across complex playback states.",
    },
    solution: {
      ar: "تطوير مشغل مبني على just_audio وaudio_service مع تحقق ذري من الملفات المحملة محلياً عبر Hive، و1,383 اختباراً آلياً يضمن استقرار الأداء بنسبة 100%.",
      en: "Architected an offline-first audio engine using just_audio & audio_service, atomic file verification, mp3quran.net v3 integration, and 1,383 automated tests with 0 analyzer issues.",
    },
    highlights: {
      ar: [
        "244 قارئاً وتصنيف حسب 16 رواية وإصدارات متعددة للمصحف",
        "مازج أصوات طبيعة (مطر، أمواج، طيور) ومؤقت نوم متدرج",
        "إحصائيات استماع أسبوعية وخرائط حرارية للأهداف اليومية",
      ],
      en: [
        "244 reciters filterable across 16 authentic Riwayat",
        "Synchronized ambient nature sound mixer & smart sleep timer",
        "Interactive listening habit charts & Friday Kahf reminders",
      ],
    },
    stack: ["Flutter", "just_audio", "Hive", "Dio", "fl_chart", "Clean Arch"],
    metrics: [
      { label: { ar: "اختبار آلي ناجح", en: "Passed Tests" }, value: "1,383" },
      { label: { ar: "القراء المدعومون", en: "Quran Reciters" }, value: "244" },
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "357" },
    ],
  },
  {
    id: "itqan",
    number: "04",
    category: "islamic",
    storeType: "play",
    storeUrl: "https://play.google.com/store/apps/details?id=com.devahmedelsersy.itqan_quran",
    accent: "#1D6FE8",
    stageTintLight: "#EDF4FF",
    stageTintDark: "#121D32",
    icon: "projects/itqan/icon.webp",
    banner: {
      ar: "projects/itqan/banner-ar.webp",
      en: "projects/itqan/banner-en.webp",
    },
    screens: {
      ar: seq("projects/itqan/ar", 8),
      en: seq("projects/itqan/en", 8),
    },
    name: {
      ar: "إتقان: حفظ القرآن وتسميعه",
      en: "Itqan: Quran Memorization",
    },
    watermark: "ITQAN",
    tagline: {
      ar: "تسميع صوتي ذكي يعمل محلياً دون إنترنت ومراجعة متباعدة لحفظ القرآن الكريم",
      en: "100% offline on-device voice recitation checking (Tasmee) & spaced review",
    },
    summary: {
      ar: "تطبيق مجاني وخالٍ من الإعلانات لحفظ ومراجعة القرآن الكريم، يعتمد على نموذج ذكاء اصطناعي صوتي يعمل بالكامل على الجهاز (sherpa_onnx) لتصحيح التسميع كلمة بكلمة دون إرسال أي صوت لخوادم خارجية.",
      en: "An offline, ad-free Quran memorization companion powered by on-device streaming ASR (sherpa_onnx) for word-by-word voice checking, custom quizzes, mistakes notebook, and a 604-page mastery map.",
    },
    challenge: {
      ar: "توفير تعرف صوتي دقيق لتلاوة القرآن والتشكيل والحركات بالكامل على هاتف المستخدم دون اتصال بالإنترنت أو تكاليف خوادم أو انتهاك لخصوصية الصوت.",
      en: "Delivering accurate streaming Quranic Arabic voice recognition and tajweed heuristics completely offline on Android devices with zero cloud latency or privacy exposure.",
    },
    solution: {
      ar: "دمج محرك sherpa_onnx (Zipformer2-CTC) داخل بنية Feature-First Clean Architecture مع قاعدة بيانات Drift SQLite وخطوط DigitalKhatt لعرض 604 صفحة وتوليد اختبارات ذكية تلقائياً.",
      en: "Engineered a Feature-First Clean Architecture app integrating sherpa_onnx Zipformer2-CTC locally, Drift SQLite persistence, DigitalKhatt 604-page Mushaf rendering, and 71 automated test suites.",
    },
    highlights: {
      ar: [
        "تسميع صوتي محلي (100% Offline) ورصد الكلمات الناقصة والمستبدلة",
        "خريطة إتقان تفاعلية لصفحات المصحف الـ 604 ودفتر أخطاء ذكي",
        "اختبارات مخصصة وبحث صوتي فوري دون إنترنت",
      ],
      en: [
        "On-device streaming voice Tasmee with word-by-word verification",
        "604-page color-coded memorization map & mistakes notebook",
        "Offline voice search & adaptive daily spaced review",
      ],
    },
    stack: ["Flutter", "sherpa_onnx", "Drift SQLite", "BLoC / Cubit", "GoRouter", "GetIt"],
    metrics: [
      { label: { ar: "الملفات البرمجية", en: "Dart Files" }, value: "244" },
      { label: { ar: "ملفات الاختبار", en: "Test Suites" }, value: "71" },
      { label: { ar: "الاعتماد على الشبكة", en: "Network Needed" }, value: "0%" },
    ],
  },
  {
    id: "snapsave",
    number: "05",
    category: "media",
    storeType: "github",
    storeUrl: "https://ahmedelsersyx10.github.io/snapsave-releases/",
    accent: "#00C2A8",
    stageTintLight: "#EAFAF7",
    stageTintDark: "#0B1B1D",
    icon: "projects/snapsave/icon.webp",
    banner: {
      ar: "projects/snapsave/banner.webp",
      en: "projects/snapsave/banner.webp",
    },
    screens: {
      ar: seq("projects/snapsave/screens", 4),
      en: seq("projects/snapsave/screens", 4),
    },
    name: {
      ar: "SnapSave — محرك حفظ وتشغيل الميديا",
      en: "SnapSave — Native Media Downloader",
    },
    watermark: "SNAPSAVE",
    tagline: {
      ar: "تنزيل وتحويل الفيديو والصوت محلياً عبر yt-dlp وFFmpeg مع مشغل مدمج",
      en: "On-device yt-dlp & FFmpeg extraction, Android Share Sheet & SHA-256 updater",
    },
    summary: {
      ar: "تطبيق أندرويد سريع ومجاني دون إعلانات يلتقط روابط المشاركة من أي تطبيق عبر Android ACTION_SEND، ويدمج الفيديو عالي الدقة مع الصوت محلياً عبر FFmpeg مع محدث ذاتي موثق بتحقق SHA-256 الرقمي.",
      en: "An ad-free Android media downloader powered natively by yt-dlp and FFmpeg. Captures links directly from Android Share Sheet, plays videos via media_kit and background audio via just_audio, and updates engine/APKs securely with SHA-256 verification.",
    },
    challenge: {
      ar: "تشغيل استخراج ودمج تدفقات الفيديو عالية الدقة (1080p/4K DASH) وتحويل MP3 بوسوم ID3v2 محلياً في الخلفية عبر Android Method/Event Channels دون تعليق الواجهة.",
      en: "Orchestrating native yt-dlp extraction, FFmpeg DASH muxing, and concurrent foreground downloads over Android platform channels with live speed/ETA streaming.",
    },
    solution: {
      ar: "بناء قنوات ربط أصلية مع Kotlin Foreground Service وقاعدة بيانات Drift SQLite، ومشغل فيديو media_kit، ومحدّث محرك صامت مع صفحة إصدارات رسمية.",
      en: "Engineered dedicated Method/Event Channels bridging Kotlin Foreground Services with Drift SQLite, media_kit video playback, silent yt-dlp updates, and 25 automated test suites.",
    },
    highlights: {
      ar: [
        "استقبال فوري من قائمة المشاركة (Android Share Intent)",
        "دمج FFmpeg للفيديو 4K وتحويل MP3 حتى 320 kbps محلياً",
        "مشغل فيديو media_kit + صوت بالخلفية + تحقق SHA-256",
      ],
      en: [
        "One-tap Android ACTION_SEND Share Sheet extraction",
        "On-device FFmpeg DASH merging & 320 kbps MP3 conversion",
        "Built-in media_kit player, background audio & SHA-256 verifier",
      ],
    },
    stack: ["Flutter", "yt-dlp", "FFmpeg", "media_kit", "Drift SQLite", "Platform Channels"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "120" },
      { label: { ar: "ملفات الاختبار", en: "Test Suites" }, value: "25" },
      { label: { ar: "الإصدار الحالي", en: "Release" }, value: "v1.0.2" },
    ],
  },
  {
    id: "expenses",
    number: "06",
    category: "finance",
    storeType: "play",
    storeUrl: "https://play.google.com/store/apps/details?id=com.my_expenses.app",
    accent: "#4A90E2",
    stageTintLight: "#EFF6FF",
    stageTintDark: "#121C2D",
    icon: "projects/expenses/icon.webp",
    banner: {
      ar: "projects/expenses/banner.webp",
      en: "projects/expenses/banner.webp",
    },
    screens: {
      ar: seq("projects/expenses/screens", 5),
      en: seq("projects/expenses/screens", 5),
    },
    name: {
      ar: "مصروفاتي — إدارة المال والمحافظ",
      en: "My Expenses — Smart Finance",
    },
    watermark: "FINANCE",
    tagline: {
      ar: "تتبع المصروفات والمحافظ المتعددة مع رسوم بيانية تفاعلية وتقارير PDF",
      en: "Multi-wallet finance tracker with interactive charts, budgets & PDF reports",
    },
    summary: {
      ar: "تطبيق مالي شخصي يساعد المستخدمين على إدارة محافظ الكاش والحسابات البنكية، ومراقبة الميزانيات، وتحليل الإنفاق الأسبوعي عبر رسوم بيانية تفاعلية وتصدير تقارير PDF بسهولة.",
      en: "A modern personal finance application managing Cash & Bank wallets, category budgets with overshoot alerts, smart weekly spending insights, interactive fl_chart analytics, and PDF exports.",
    },
    challenge: {
      ar: "تبسيط تسجيل المعاملات اليومية في ثوانٍ مع تقديم تحليلات مالية واضحة باللغتين العربية والإنجليزية وتقارير قابلة للمشاركة.",
      en: "Making daily income and expense entry effortless while delivering interactive multi-period financial charts, budget alerts, and PDF reporting in both RTL Arabic and LTR English.",
    },
    solution: {
      ar: "تطبيق Clean Architecture مع BLoC/Cubit، ومكتبة fl_chart لرسوم الدخل والمصروفات، ونظام ميزانيات ذكي يحلل تغير الإنفاق الأسبوعي تلقائياً.",
      en: "Built with Feature-First Clean Architecture, BLoC/Cubit, GoRouter, fl_chart visualizations, custom Changa/Inter typography, and automated PDF generation via pdf & share_plus.",
    },
    highlights: {
      ar: [
        "محافظ متعددة (نقدي وبنكي) مع رصيد إجمالي لحظي",
        "نظام ميزانيات وتنبيهات التجاوز مع ملخص ذكي أسبوعي",
        "رسوم بيانية تفاعلية وتصدير تقارير مالية PDF",
      ],
      en: [
        "Separate Cash & Bank wallets with unified real-time balance",
        "Per-category budgeting bars & weekly comparative smart summary",
        "Interactive fl_chart breakdowns & instant PDF report export",
      ],
    },
    stack: ["Flutter", "BLoC / Cubit", "fl_chart", "GoRouter", "PDF Export", "ScreenUtil"],
    metrics: [
      { label: { ar: "وضع العرض", en: "Themes" }, value: "2 Modes" },
      { label: { ar: "المعمارية", en: "Architecture" }, value: "Clean" },
      { label: { ar: "التقارير", en: "Exports" }, value: "PDF + Charts" },
    ],
  },
];
