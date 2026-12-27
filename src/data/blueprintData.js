export const appCategories = [
  {
    id: "islamic",
    title: { ar: "تطبيق إسلامي / تعليمي", en: "Islamic / Educational App" },
    subtitle: { ar: "مصحف، تلاوات، تحفيظ، أو محتوى معرفي", en: "Quran, audio library, learning & offline content" },
    refAppId: "itqan",
  },
  {
    id: "fintech",
    title: { ar: "تطبيق مالي / متاجر", en: "Finance / Commerce App" },
    subtitle: { ar: "محافظ، مبيعات، رسوم بيانية، وتقارير", en: "Wallets, analytics, orders & PDF invoices" },
    refAppId: "spendly",
  },
  {
    id: "media",
    title: { ar: "منصة ميديا / خدمات", en: "Media / Utility Platform" },
    subtitle: { ar: "تشغيل صوت وفيديو، تحميل، وإشعارات", en: "Audio/video playback, background jobs & services" },
    refAppId: "snapsave",
  },
  {
    id: "enterprise",
    title: { ar: "نظام أعمال / لوحة تحكم", en: "Business / SaaS App" },
    subtitle: { ar: "إدارة فرق، فروع، وتكامل APIs", en: "Multi-screen workflows, REST APIs & role access" },
    refAppId: "ghaith",
  },
];

export const capabilityOptions = [
  {
    id: "offline",
    label: { ar: "العمل دون إنترنت (Offline-First)", en: "Offline-First & Local DB" },
    packages: ["Drift SQLite", "Hive", "Storage Migration"],
  },
  {
    id: "media",
    label: { ar: "صوتيات أو فيديو بالخلفية", en: "Background Audio / Video" },
    packages: ["just_audio", "audio_service", "media_kit"],
  },
  {
    id: "ai",
    label: { ar: "ذكاء اصطناعي أو تعرف صوتي محلي", en: "On-Device AI / Voice ASR" },
    packages: ["sherpa_onnx", "Native Isolate Runners"],
  },
  {
    id: "bilingual",
    label: { ar: "تعريب كامل RTL + وضع داكن وفاتح", en: "Arabic RTL / EN + Dark/Light" },
    packages: ["easy_localization", "ThemeExtensions"],
  },
  {
    id: "reports",
    label: { ar: "رسوم بيانية وتقارير PDF وإشعارات", en: "Charts, PDF & Notifications" },
    packages: ["fl_chart", "pdf / share_plus", "local_notifications"],
  },
  {
    id: "store",
    label: { ar: "تجهيز ونشر كامل على Google Play", en: "Full Google Play Release" },
    packages: ["AAB Signing", "Play Asset Delivery", "Store Kit"],
  },
];

export const scaleOptions = [
  {
    id: "mvp",
    label: { ar: "نموذج أولي سريع (MVP)", en: "Rapid MVP Launch" },
    timeline: { ar: "2 – 4 أسابيع", en: "2 – 4 Weeks" },
    testingNote: {
      ar: "تركيز على التدفقات الأساسية، تصميم مرن قابل للتوسع، واختبارات للوحدات الحرجة.",
      en: "Focused core flows, clean scalable foundation, and unit tests on critical paths.",
    },
  },
  {
    id: "production",
    label: { ar: "منتج متكامل (Clean Architecture)", en: "Full Clean Architecture Product" },
    timeline: { ar: "4 – 8 أسابيع", en: "4 – 8 Weeks" },
    testingNote: {
      ar: "معمارية Feature-First كاملة مع تغطية اختبارات شاملة وجاهزية تامة للنشر.",
      en: "Complete Feature-First Clean Architecture, comprehensive tests, and store readiness.",
    },
  },
  {
    id: "flagship",
    label: { ar: "تطبيق رائد + اختبارات مكثفة", en: "Flagship Suite + Deep QA" },
    timeline: { ar: "8+ أسابيع", en: "8+ Weeks" },
    testingNote: {
      ar: "تغطية Unit/Widget/Integration متقدمة على غرار تطبيقَي أثير وإتقان + حزم أصول متقدمة.",
      en: "Deep Unit/Widget/Integration coverage (like Atheer & Itqan) + advanced native channels.",
    },
  },
];

export function generateBlueprint(categoryId, selectedFeatureIds, scaleId, locale) {
  const category = appCategories.find((c) => c.id === categoryId) || appCategories[0];
  const scale = scaleOptions.find((s) => s.id === scaleId) || scaleOptions[1];
  const activeFeatures = capabilityOptions.filter((f) => selectedFeatureIds.includes(f.id));

  const baseStack = ["Flutter", "Dart 3", "BLoC / Cubit", "GoRouter", "GetIt"];
  const extraPackages = activeFeatures.flatMap((f) => f.packages);
  const fullStack = Array.from(new Set([...baseStack, ...extraPackages]));

  const architecture =
    scale.id === "mvp"
      ? {
          ar: "Pragmatic Feature-First (Data + Presentation) + Repository Result<T>",
          en: "Pragmatic Feature-First (Data + Presentation) + Sealed Result<T>",
        }
      : {
          ar: "Strict Feature-First Clean Architecture (Presentation → Domain ← Data) + BLoC/Cubit",
          en: "Strict Feature-First Clean Architecture (Presentation → Domain ← Data) + BLoC/Cubit",
        };

  const phases = [
    {
      ar: "01. دراسة المتطلبات ونظام التصميم (Design Tokens + Wireframes)",
      en: "01. Spec alignment & Design System (Tokens + Responsive Layouts)",
    },
    {
      ar: "02. بناء الطبقات المعمارية والمزايا والتكامل المحلي/السحابي",
      en: "02. Feature-First implementation, state management & local/API layers",
    },
    {
      ar: "03. الفحص والتحسين، الاختبارات، وتجهيز النشر على Google Play",
      en: "03. Profiling, automated verification & Google Play AAB release",
    },
  ];

  const isAr = locale === "ar";
  const featureListText =
    activeFeatures.length > 0
      ? activeFeatures.map((f) => `- ${f.label[locale]}`).join("\n")
      : isAr
      ? "- البنية الأساسية عالية الجودة"
      : "- Core production foundation";

  const briefText = isAr
    ? `مرحباً أحمد، صممت مخطط تطبيق عبر البورتفوليو الخاص بك:\n• الفئة: ${category.title.ar}\n• المستوى: ${scale.label.ar} (${scale.timeline.ar})\n• المزايا المطلوبة:\n${featureListText}\n• التقنيات المقترحة: ${fullStack.slice(0, 8).join("، ")}\nأود مناقشة تفاصيل التنفيذ معك.`
    : `Hi Ahmed, I configured an app blueprint on your portfolio:\n• Category: ${category.title.en}\n• Scope: ${scale.label.en} (${scale.timeline.en})\n• Requested Capabilities:\n${featureListText}\n• Proposed Stack: ${fullStack.slice(0, 8).join(", ")}\nLet's discuss building this together.`;

  return {
    category,
    scale,
    architecture: architecture[locale],
    stack: fullStack,
    phases: phases.map((p) => p[locale]),
    briefText,
    refAppId: category.refAppId,
  };
}

