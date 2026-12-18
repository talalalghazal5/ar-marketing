export type PackageCategory = "startup" | "existing"

export type AddonId =
  "feasibility-study" | "website-review" | "website-build" | "3d-design"

export interface Discount {
  months: number
  percent: number
}

export interface Addon {
  id: AddonId
  title: string
  description: string
}

export interface Package {
  slug: string
  category: PackageCategory
  name: string
  socialMediaActions: string[]
  items: string[]
  addons: AddonId[]
  badge: string
}

export const LIMITED_OFFER_LABEL = "عرض لفترة محدودة"

export const CUSTOM_PACKAGE_CTA =
  "صمّم باقتك الاحترافية المناسبة لمشروعك الرائع"

export const discounts: Discount[] = [
  { months: 3, percent: 15 },
  { months: 6, percent: 20 },
  { months: 9, percent: 25 },
  { months: 12, percent: 30 },
]

export const addons: Record<AddonId, Addon> = {
  "feasibility-study": {
    id: "feasibility-study",
    title: "دراسة الجدوى",
    description:
      "تساعد الشركات الناشئة على حماية نفسها من الخسارة، وفهم مشروعها وقوته ونقاط ضعفه، ومعرفة منظومة التسعير والربح والخسارة والالتزامات التي يجب دفعها وتوزيع الميزانيات.",
  },
  "website-review": {
    id: "website-review",
    title: "فحص ومراجعة موقعك الحالي",
    description:
      "إذا كان لديك موقع أو متجر إلكتروني، ارفع الرابط ونقوم بفحصه ومراجعته مجاناً للتأكد من عدم وجود أي خلل.",
  },
  "website-build": {
    id: "website-build",
    title: "إنشاء موقع / متجر إلكتروني",
    description:
      "بناء موقع أو متجر إلكتروني يساعد علامتك التجارية على بناء موضع رقمي قوي، ويسهّل على العملاء العثور عليك وإتمام عملية الشراء ويرفع الثقة.",
  },
  "3d-design": {
    id: "3d-design",
    title: "التصميم ثلاثي الأبعاد",
    description:
      "يساعد على إطلاق حملة قبل الإعلان عن التواجد الرسمي للمنتج في الأسواق، ويكون بمثابة اختبار للسوق والطلب على المنتج قبل دفع مبالغ طائلة.",
  },
}

export const packages: Package[] = [
  // ───────── باقات الشركات الناشئة ─────────
  {
    slug: "startup-1",
    category: "startup",
    name: "الباقة الأولى",
    badge: LIMITED_OFFER_LABEL,
    socialMediaActions: ["4 فيديو", "8 بوست", "10 ستوري"],
    items: [
      "الهوية البصرية",
      "استراتيجية",
      "دراسة المنافسين والسوق",
      "إدارة ميتا (فيسبوك، إنستغرام)",
    ],
    addons: ["feasibility-study"],
  },
  {
    slug: "startup-2",
    category: "startup",
    name: "الباقة الثانية",
    badge: LIMITED_OFFER_LABEL,
    socialMediaActions: ["8 فيديو", "10 بوست", "15 ستوري", "4 كاروسيل"],
    items: [
      "الهوية البصرية",
      "استراتيجية",
      "دراسة المنافسين والسوق",

      "موقع أو متجر إلكتروني بسيط",
      "صيانة مجانية لمدة شهر",
      "إدارة فيسبوك وإنستغرام",
      "منصة ثالثة يختارها العميل",
    ],
    addons: ["feasibility-study"],
  },
  {
    slug: "startup-3",
    category: "startup",
    name: "الباقة الثالثة",
    badge: LIMITED_OFFER_LABEL,
    socialMediaActions: ["12 فيديو", "10 بوست", "30 ستوري", "8 كاروسيل"],
    items: [
      "الهوية البصرية",
      "استراتيجية",
      "دراسة السوق والمنافسين",

      "موقع أو متجر إلكتروني احترافي",
      "صيانة مجانية لمدة شهر",
      "إدارة فيسبوك وإنستغرام وواتساب",
      "منصتان إضافيتان",
    ],
    addons: ["feasibility-study"],
  },

  // ───────── باقات الشركات التي لها تواجد رقمي ─────────
  {
    slug: "existing-1",
    category: "existing",
    name: "الباقة الأولى",
    badge: LIMITED_OFFER_LABEL,
    socialMediaActions: ["4 فيديو", "12 بوست", "4 كاروسيل", "15 ستوري"],
    items: ["استراتيجية", "دراسة المنافسين والسوق"],
    addons: ["website-review", "website-build", "3d-design"],
  },
  {
    slug: "existing-2",
    category: "existing",
    name: "الباقة الثانية",
    badge: LIMITED_OFFER_LABEL,
    socialMediaActions: ["8 فيديو", "14 بوست", "30 ستوري", "8 كاروسيل"],
    items: ["استراتيجية", "دراسة المنافسين والسوق"],
    addons: ["website-review", "website-build", "3d-design"],
  },
  {
    slug: "existing-3",
    category: "existing",
    name: "الباقة الثالثة",
    badge: LIMITED_OFFER_LABEL,
    socialMediaActions: ["12 فيديو", "15 بوست", "30 ستوري", "15 كاروسيل"],
    items: ["استراتيجية", "دراسة السوق والمنافسين"],
    addons: ["website-review", "website-build", "3d-design"],
  },
]

export const categoryLabels: Record<PackageCategory, string> = {
  startup: "باقات الشركات الناشئة",
  existing: "باقات الشركات ذات التواجد الرقمي",
}

export function getPackageDescription(pkg: Package) {
  const includedItems = [...pkg.items, ...pkg.socialMediaActions]
  const optionalAddons = pkg.addons.map((addon) => addons[addon].title)
  const addonsDescription = optionalAddons.length
    ? ` وتتضمن إضافات اختيارية مثل ${optionalAddons.join("، ")}.`
    : ""

  return `${categoryLabels[pkg.category]}: ${pkg.name}. تشمل ${includedItems.join("، ")}.${addonsDescription}`
}

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug)
}

export function getPackagesByCategory(category: PackageCategory): Package[] {
  return packages.filter((p) => p.category === category)
}
