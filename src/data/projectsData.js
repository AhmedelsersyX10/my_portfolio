import catalog from "./catalog.json";

const seq = (prefix, count = 8) =>
  Array.from({ length: count }, (_, idx) => `${prefix}/${String(idx + 1).padStart(2, "0")}.webp`);

const caseStudies = [
  {
    id: "ghaith",
    number: "01",
    category: "islamic",
    accent: "#8C2338",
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
      ar: "غيث المسلم للقرآن والأذكار",
      en: "Ghaith Muslim: Quran & Prayer",
    },
    watermark: "GHAITH",
    tagline: {
      ar: "القرآن، 246 قارئاً، 179 إذاعة، الحديث، الأذكار، مواقيت الصلاة وغريب القرآن",
      en: "Quran, 246 reciters, 179 radio stations, Hadith, Azkar & Prayer Times",
    },
    summary: {
      ar: "أضخم تطبيق في أعمالي بأكثر من 1,030 ملفاً برمجياً و20 وحدة ميزة؛ يجمع المصحف بالترجمة الإنجليزية، و246 قارئاً، و179 إذاعة قرآنية، ومكتبة الحديث و73 كتاباً إسلامياً، والأذكار، ومواقيت الصلاة، والتقويم الهجري، وغريب القرآن.",
      en: "My largest production codebase (1,034 Dart files, v3.0.0) unifying the Quran with English translation, 246 reciters, 179 live Quran radio stations, Hadith & 73 Islamic library books, Quran vocabulary, Azkar, Prayer Times, and Hijri calendar.",
    },
    challenge: {
      ar: "توحيد 20 وحدة إسلامية متنوعة (صوتيات وبث مباشر، مصحف وترجمة، مواقيت جغرافية، بوصلة حساسات، إشعارات مجدولة، ومكتبة كتب) في تطبيق واحد سريع ومتاح بـ 15 لغة على المتجر.",
      en: "Unifying 20 Islamic feature modules — live radio & recitation streaming, bilingual Mushaf, geolocation prayer times, sensor Qibla compass, scheduled notifications, and a downloadable library — across 15 localized store listings.",
    },
    solution: {
      ar: "بنية معيارية متماسكة باستخدام BLoC وGetIt وGoRouter وHive وAdhan ومشغّل صوت بالخلفية وإشعارات مجدولة مع هوية عنابية راقية في الوضعين الفاتح والداكن.",
      en: "Structured across modular feature boundaries with BLoC state isolation, GetIt, GoRouter, Hive caching, Adhan astronomical calculations, background audio playback, and refined crimson Light & Dark themes.",
    },
    highlights: {
      ar: [
        "قرآن كريم بالترجمة الإنجليزية + غريب القرآن لجميع السور الـ 114",
        "246 قارئاً + 179 إذاعة قرآنية مباشرة + مكتبة من 73 كتاباً و9 كتب حديث",
        "مواقيت صلاة دقيقة، أذكار وأدعية، تقويم هجري، و15 لغة على Google Play",
      ],
      en: [
        "Quran with English translation & vocabulary for all 114 surahs",
        "246 reciters, 179 live Quran radio stations & 73 Islamic library books",
        "Local prayer times, Azkar, Hijri calendar & 15 Google Play store locales",
      ],
    },
    stack: ["Flutter", "BLoC", "Adhan", "just_audio", "Hive", "Easy Localization"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "1,034" },
      { label: { ar: "إصدار الإنتاج", en: "Live Version" }, value: "v3.0" },
      { label: { ar: "لغات المتجر", en: "Store Locales" }, value: "15" },
    ],
  },
  {
    id: "ayaat",
    number: "02",
    category: "islamic",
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
      en: "Atheer: Quran Recitations",
    },
    watermark: "ATHEER",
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
    id: "spendly",
    number: "06",
    category: "finance",
    accent: "#0D9488",
    stageTintLight: "#E9F7F5",
    stageTintDark: "#0B2220",
    icon: "projects/spendly/icon.webp",
    banner: {
      ar: "projects/spendly/banner-ar.webp",
      en: "projects/spendly/banner-en.webp",
    },
    screens: {
      ar: seq("projects/spendly/ar", 8),
      en: seq("projects/spendly/en", 8),
    },
    name: {
      ar: "Spendly: مصاريف وميزانية",
      en: "Spendly: Expense & Budget",
    },
    watermark: "SPENDLY",
    tagline: {
      ar: "تنظيم المصروفات والميزانية بدون إنترنت: محافظ، فواتير، أهداف ادخار وديون",
      en: "Private offline-first expense tracker, budgets, wallets, bills & savings goals",
    },
    summary: {
      ar: "تطبيق مالي شخصي يعمل بالكامل على الجهاز دون حساب أو ربط بنكي؛ يضم حلقة إدخال سريع، وآلة حاسبة مدمجة، وإدخالاً نصياً ذكياً محلياً، ومحافظ وعملات متعددة، وفواتير متكررة، وأهداف ادخار، ونسخاً احتياطياً مشفراً بـ AES-256.",
      en: "A private, offline-first personal finance tracker with no account or bank linking required. Features a circular quick-entry ring, built-in calculator, on-device smart text parsing, multi-currency wallets, recurring bills, savings goals, IOUs, and AES-256 encrypted backups.",
    },
    challenge: {
      ar: "بناء دفتر مالي شخصي متكامل (15 وحدة ميزة) يوازن بين سرعة تسجيل المعاملة في ثوانٍ والخصوصية الكاملة محلياً مع دعم 23 لغة وتصدير تقارير PDF عربية سليمة (RTL).",
      en: "Building a comprehensive 15-module personal ledger that keeps daily entry effortless while guaranteeing strict on-device privacy, 23-language localization, adaptive phone/foldable/tablet layouts, and crisp RTL PDF exports.",
    },
    solution: {
      ar: "هندسة Feature-First Clean Architecture باستخدام BLoC/Cubit وDrift SQLite وcryptography (AES-256) وlocal_auth (البصمة وPIN) وfl_chart وودجت شاشة رئيسية بوضع خصوصية لإخفاء المبالغ.",
      en: "Engineered with Feature-First Clean Architecture, BLoC/Cubit, Drift SQLite, AES-256 backup encryption, biometric/PIN App Lock via local_auth, fl_chart analytics, PDF/CSV exports, and a privacy-blur Android home widget.",
    },
    highlights: {
      ar: [
        "حلقة إدخال سريع + آلة حاسبة مدمجة + إدخال نصي ذكي محلياً",
        "محافظ متعددة العملات، ميزانيات، فواتير، أهداف ادخار، ودفتر ديون",
        "تشفير AES-256، قفل بصمة وPIN، تقارير PDF/CSV، ودعم 23 لغة",
      ],
      en: [
        "Quick-entry home ring, built-in calculator & local smart text parser",
        "Multi-currency wallets, Safe-to-Spend budgets, recurring bills & IOUs",
        "AES-256 encrypted backup, biometric App Lock, PDF/CSV & 23 languages",
      ],
    },
    stack: ["Flutter", "BLoC / Cubit", "Drift SQLite", "fl_chart", "AES-256", "local_auth"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "306" },
      { label: { ar: "اللغات المدعومة", en: "UI Languages" }, value: "23" },
      { label: { ar: "وحدات المزايا", en: "Modules" }, value: "15" },
    ],
  },
  {
    id: "snappdf",
    number: "07",
    category: "media",
    accent: "#0B63F6",
    stageTintLight: "#EDF4FF",
    stageTintDark: "#0D1C36",
    icon: "projects/snappdf/icon.webp",
    banner: {
      ar: "projects/snappdf/banner-ar.webp",
      en: "projects/snappdf/banner-en.webp",
    },
    screens: {
      ar: seq("projects/snappdf/ar", 8),
      en: seq("projects/snappdf/en", 8),
    },
    name: {
      ar: "SnapPDF: ماسح PDF وضغط ودمج",
      en: "SnapPDF: Scanner, Sign & Merge",
    },
    watermark: "SNAPPDF",
    tagline: {
      ar: "ماسح ضوئي ومجموعة أدوات PDF كاملة أوفلاين: هوية، توقيع، OCR وقفل AES-256",
      en: "Offline PDF scanner & toolkit: ID Card A4, E-Sign, OCR, Compress & AES-256",
    },
    summary: {
      ar: "ماسح مستندات سريع وأدوات PDF متكاملة تعمل محلياً بالكامل دون إنترنت أو رفع سحابي: مسح حتى 50 صفحة، وضع بطاقة الهوية وجواز السفر على A4، توقيع إلكتروني، استخراج نص OCR، ضغط ودمج، وتشفير AES-256.",
      en: "A fast, offline-first Android document scanner and PDF toolkit with zero cloud uploads. Offers up to 50-page scanning, ISO ID Card & Passport A4 layouts, reusable E-Signatures, offline Latin OCR, merge, 3-level compression, and AES-256 protection.",
    },
    challenge: {
      ar: "تشغيل المسح الضوئي وتحسين الفلاتر ودمج وضغط وتشفير ملفات PDF واستخراج النص OCR بالكامل على جهاز المستخدم بخصوصية تامة وبأداء سلس مع ملفات كبيرة.",
      en: "Running multi-page scanning, image enhancement filters, PDF merging/compression, AES-256 encryption, and OCR completely on-device without server uploads or UI freezes.",
    },
    solution: {
      ar: "دمج google_mlkit_document_scanner وgoogle_mlkit_text_recognition وsyncfusion_flutter_pdf وpdfrx داخل بنية Feature-First Clean Architecture مع قاعدة بيانات Drift SQLite و20 لغة على المتجر.",
      en: "Combined ML Kit Document Scanner & OCR, Syncfusion PDF, and pdfrx inside Feature-First Clean Architecture backed by Drift SQLite, Android Share Intent intake, and 20 localized store listings.",
    },
    highlights: {
      ar: [
        "مسح متعدد الصفحات (حتى 50 صفحة) مع 4 فلاتر واسترجاع المسودات",
        "وضع بطاقة الهوية وجواز السفر A4 مع ختم حماية مائل اختياري",
        "توقيع إلكتروني، OCR أوفلاين، ضغط 3 مستويات، وقفل AES-256",
      ],
      en: [
        "Multi-page camera scanner (up to 50 pages) with 4 filters & draft recovery",
        "ID Card (ISO ID-1) & Passport (ISO ID-3) A4 layout with watermark",
        "Reusable E-Sign, offline OCR, 3-level compression & AES-256 lock",
      ],
    },
    stack: ["Flutter", "ML Kit", "Syncfusion PDF", "pdfrx", "Drift SQLite", "BLoC / Cubit"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "144" },
      { label: { ar: "لغات المتجر", en: "Store Locales" }, value: "20" },
      { label: { ar: "ملفات الاختبار", en: "Test Suites" }, value: "8" },
    ],
  },
  {
    id: "playbox",
    number: "08",
    category: "games",
    accent: "#6D28D9",
    stageTintLight: "#F3EEFF",
    stageTintDark: "#1B1130",
    icon: "projects/playbox/icon.webp",
    banner: {
      ar: "projects/playbox/banner-ar.webp",
      en: "projects/playbox/banner-en.webp",
    },
    screens: {
      ar: seq("projects/playbox/ar", 8),
      en: seq("projects/playbox/en", 8),
    },
    name: {
      ar: "PlayBox: ألعاب بدون نت وألغاز",
      en: "PlayBox: Offline Mini-Games",
    },
    watermark: "PLAYBOX",
    tagline: {
      ar: "6 ألعاب كلاسيكية أوفلاين وتحدي يومي ثلاثي دون حساب مع 22 لغة ودعم عمى الألوان",
      en: "6 classic offline games & Daily Trio with no account, 22 languages & accessibility",
    },
    summary: {
      ar: "حزمة ألعاب ألغاز واستراتيجية وأركيد تعمل بالكامل دون إنترنت ودون تسجيل دخول: ترتيب الألوان، ألغاز الكتل 8×8، 2048، سودوكو بمعلم منطقي، كونكت فور ضد AI أو صديق، والثعبان، مع تحدي يومي ثلاثي وتقويم إنجازات.",
      en: "An offline-first collection of 6 classic puzzle, strategy, and arcade games with zero login required: Water Sort, 8×8 Block Puzzle, 2048, Sudoku with Logic Coach hints, Connect 4 (AI & Pass-and-Play), Snake, plus an Offline Daily Trio and streak calendar.",
    },
    challenge: {
      ar: "بناء محركات لعب عادلة وقابلة للحل مضموناً (Solver-Verified) مع حفظ تلقائي فوري لكل جلسة، وإمكانية وصول شاملة (رموز عمى الألوان، تقليل الحركة، واختصارات لوحة المفاتيح).",
      en: "Engineering solver-verified puzzles, smooth custom canvas/animation loops, instant auto-saved sessions, and deep accessibility (colorblind symbols, Reduced Motion, keyboard shortcuts) across 22 languages.",
    },
    solution: {
      ar: "تطوير معمارية Feature-First مع BLoC/Cubit وHive CE للتخزين المحلي ونسخ احتياطي JSON وحفظ سحابي اختياري عبر Google Play Games مع 5 لوحات ألوان للوضعين الفاتح والداكن.",
      en: "Built on Feature-First architecture with BLoC/Cubit, Hive CE persistence, JSON backup export/import, optional Google Play Games cloud sync & leaderboards, and 5 Light/Dark board color palettes.",
    },
    highlights: {
      ar: [
        "6 ألعاب كلاسيكية + تحدي يومي ثلاثي أوفلاين بتقويم تتبع",
        "رموز لعمى الألوان، دعم تقليل الحركة، و5 لوحات ألوان مخصصة",
        "حفظ تلقائي محلي + نسخ احتياطي JSON + مزامنة Google Play Games",
      ],
      en: [
        "6 classic games + deterministic Offline Daily Trio & streak calendar",
        "Colorblind symbols, Reduced Motion & 5 Light/Dark board palettes",
        "Auto-saved local sessions, JSON backup & Google Play Games sync",
      ],
    },
    stack: ["Flutter", "BLoC / Cubit", "Hive CE", "audioplayers", "Play Games", "Easy Localization"],
    metrics: [
      { label: { ar: "ملفات Dart", en: "Dart Files" }, value: "262" },
      { label: { ar: "لغات المتجر", en: "Store Locales" }, value: "22" },
      { label: { ar: "الاختبارات", en: "Unit Tests" }, value: "39" },
    ],
  },
  {
    id: "billcraft",
    number: "09",
    category: "finance",
    accent: "#076470",
    stageTintLight: "#07647010",
    stageTintDark: "#151a2a",
    icon: "studio/icons/billcraft.webp",
    banner: {
      ar: "studio/media/billcraft-feature-ar.webp",
      en: "studio/media/billcraft-feature-en.webp"
    },
    screens: {
      ar: seq("studio/screenshots/billcraft/ar"),
      en: seq("studio/screenshots/billcraft/en")
    },
    name: {
      ar: "BillCraft",
      en: "BillCraft"
    },
    watermark: "BILLCRAFT",
    tagline: {
      ar: "PDF · فواتير وعروض أسعار",
      en: "Invoices and estimates"
    },
    summary: {
      ar: "أنشئ فواتير وعروض أسعار بصيغة PDF.",
      en: "Create PDF invoices, estimates and receipts."
    },
    challenge: {
      ar: "إصدار مستندات متسقة دون إعادة كتابة بيانات العميل أو حساب الضريبة يدويًا.",
      en: "Avoid retyping customer information or calculating tax for every new document."
    },
    solution: {
      ar: "قوالب قابلة لإعادة الاستخدام وترقيم تلقائي مع حساب الخصومات والضرائب قبل تصدير المستند.",
      en: "Reusable templates, sequential numbering and automatic tax and discount calculations before PDF export."
    },
    highlights: {
      ar: [
        "فواتير وإيصالات",
        "عروض أسعار",
        "عمل دون اتصال"
      ],
      en: [
        "Invoices and receipts",
        "Estimates",
        "Offline access"
      ]
    },
    stack: [
      "PDF",
      "Offline",
      "Templates"
    ],
    metrics: [
      {
        label: {
          ar: "شاشات العرض",
          en: "Preview screens"
        },
        value: "8"
      },
      {
        label: {
          ar: "لغات العرض",
          en: "Preview languages"
        },
        value: "AR / EN"
      }
    ]
  },
  {
    id: "focusloop",
    number: "10",
    category: "finance",
    accent: "#5542c9",
    stageTintLight: "#5542c910",
    stageTintDark: "#151a2a",
    icon: "studio/icons/focusloop.webp",
    banner: {
      ar: "studio/media/focusloop-feature-ar.webp",
      en: "studio/media/focusloop-feature-en.webp"
    },
    screens: {
      ar: seq("studio/screenshots/focusloop/ar"),
      en: seq("studio/screenshots/focusloop/en")
    },
    name: {
      ar: "FocusLoop",
      en: "FocusLoop"
    },
    watermark: "FOCUSLOOP",
    tagline: {
      ar: "وقت هادئ للعمل والعادات اليومية",
      en: "A timer for deep work"
    },
    summary: {
      ar: "نظّم جلسات التركيز وتابع عاداتك اليومية.",
      en: "Plan focus sessions and build daily habits."
    },
    challenge: {
      ar: "متابعة الجلسة أثناء التنقل بين التطبيقات دون فقدان التركيز.",
      en: "Keep a session going when the user changes apps."
    },
    solution: {
      ar: "يعمل المؤقّت في الخلفية ويربط جلسات العمل بقائمة المهام والعادات اليومية.",
      en: "A background timer ties focus sessions to daily tasks and habits."
    },
    highlights: {
      ar: [
        "جلسات مرنة ومحددة",
        "أصوات محيطية",
        "تتبّع العادات"
      ],
      en: [
        "Timed or open sessions",
        "Ambient sound mixer",
        "Habit streaks"
      ]
    },
    stack: [
      "Pomodoro",
      "Flowtime",
      "Audio"
    ],
    metrics: [
      {
        label: {
          ar: "شاشات العرض",
          en: "Preview screens"
        },
        value: "8"
      },
      {
        label: {
          ar: "لغات العرض",
          en: "Preview languages"
        },
        value: "AR / EN"
      }
    ]
  },
  {
    id: "vidzip",
    number: "11",
    category: "media",
    accent: "#214dc9",
    stageTintLight: "#214dc910",
    stageTintDark: "#151a2a",
    icon: "studio/icons/vidzip.webp",
    banner: {
      ar: "studio/media/vidzip-feature-ar.webp",
      en: "studio/media/vidzip-feature-en.webp"
    },
    screens: {
      ar: seq("studio/screenshots/vidzip/ar"),
      en: seq("studio/screenshots/vidzip/en")
    },
    name: {
      ar: "VidZip",
      en: "VidZip"
    },
    watermark: "VIDZIP",
    tagline: {
      ar: "ضغط الوسائط على الجهاز",
      en: "Local media tools"
    },
    summary: {
      ar: "اضغط الفيديو بالحجم المطلوب واستخرج الصوت.",
      en: "Compress videos to a target size or extract audio."
    },
    challenge: {
      ar: "إعداد فيديو يناسب حدّ حجم الملف عند مشاركته.",
      en: "Fit a video within a sharing limit."
    },
    solution: {
      ar: "يختار المستخدم الحجم المطلوب أو قالبًا للمشاركة ويعالج المقطع محليًا.",
      en: "Choose a target file size or a sharing preset and process the video locally."
    },
    highlights: {
      ar: [
        "تحديد الحجم بالميجابايت",
        "استخراج الصوت",
        "تصغير الصور دفعة واحدة"
      ],
      en: [
        "Target size in MB",
        "Audio extraction",
        "Batch photo resizing"
      ]
    },
    stack: [
      "Video",
      "MP3",
      "Offline"
    ],
    metrics: [
      {
        label: {
          ar: "شاشات العرض",
          en: "Preview screens"
        },
        value: "8"
      },
      {
        label: {
          ar: "لغات العرض",
          en: "Preview languages"
        },
        value: "AR / EN"
      }
    ]
  },
  {
    id: "indexpharma",
    number: "12",
    category: "client",
    accent: "#086548",
    stageTintLight: "#08654810",
    stageTintDark: "#151a2a",
    icon: "studio/icons/indexpharma.webp",
    banner: {
      ar: "studio/media/indexpharma-feature-ar.webp",
      en: "studio/media/indexpharma-feature-en.webp"
    },
    screens: {
      ar: seq("studio/screenshots/indexpharma/ar"),
      en: seq("studio/screenshots/indexpharma/en")
    },
    name: {
      ar: "إندكس فارما",
      en: "Index Pharma"
    },
    watermark: "INDEX PHARMA",
    tagline: {
      ar: "تجربة طلب من الصيدلية",
      en: "Pharmacy orders"
    },
    summary: {
      ar: "منصة صيدلية تتيح للعميل اختيار الفرع، والبحث في المخزون، ورفع الوصفة، ثم متابعة الطلب من هاتفه.",
      en: "A pharmacy ordering app where customers choose a branch, check stock, upload prescriptions and track orders."
    },
    challenge: {
      ar: "إظهار المنتجات المتاحة في الفرع المختار وتسهيل إرسال الوصفة ومتابعة الطلب.",
      en: "Show branch-specific availability and make it easy to submit a prescription and follow an order."
    },
    solution: {
      ar: "تبدأ الرحلة بتحديد الفرع ثم البحث في المنتجات أو رفع الوصفة وتنتهي بمتابعة حالة الطلب.",
      en: "The flow starts with branch selection, then product search or prescription upload, followed by order tracking."
    },
    highlights: {
      ar: [
        "اختيار الفرع",
        "البحث بالمادة الفعالة",
        "متابعة الطلب"
      ],
      en: [
        "Branch selection",
        "Ingredient search",
        "Order tracking"
      ]
    },
    stack: [
      "Inventory",
      "Search",
      "Order tracking"
    ],
    metrics: [
      {
        label: {
          ar: "شاشات العرض",
          en: "Preview screens"
        },
        value: "8"
      },
      {
        label: {
          ar: "لغات العرض",
          en: "Preview languages"
        },
        value: "AR / EN"
      }
    ]
  },
];

export const projectsData = caseStudies.map(project => {
  // Keep local asset paths for the original Athir gallery.
  const key = project.id === "athir" ? "atheer" : project.id;
  const app = catalog.find(entry => entry.id === key);
  if (!app) throw new Error(`Missing studio catalog entry: ${key}`);
  return { ...project, storeType: app.status, storeUrl: app.url || null };
});
