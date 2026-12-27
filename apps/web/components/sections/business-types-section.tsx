"use client"

import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import { motion, useReducedMotion } from "motion/react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ClinicIcon,
  Restaurant02Icon,
  Factory02Icon,
  Rocket02Icon,
  GameController02Icon,
  Store02Icon,
} from "@hugeicons/core-free-icons"

const businessTypes = [
  {
    title: "العيادات والمراكز الطبية",
    approach:
      "نحوّل خبرة المركز إلى محتوى موثوق، وحملة واضحة تساعد المريض على فهم الخدمة واتخاذ قرار التواصل.",
    icon: ClinicIcon,
  },
  {
    title: "المطاعم ومشاريع الأغذية",
    approach:
      "نصنع طلباً أكثر قابلية للاتخاذ عبر تصوير جذاب، محتوى منصات، وعروض إعلانية مرتبطة بالفرع والجمهور.",
    icon: Restaurant02Icon,
  },
  {
    title: "المعامل والمنشآت الصناعية",
    approach:
      "نبني حضوراً يشرح القدرات والاعتمادات، ويقرب المشروع من الشركاء والسوق والطلبات الصناعية الفعلية.",
    icon: Factory02Icon,
  },
  {
    title: "المشاريع الناشئة ورواد الأعمال",
    approach:
      "نساعدك في ترتيب الهوية والسوق والمنصات، ثم نطلق خطة مرحلية تتناسب مع الميزانية والهدف التالي.",
    icon: Rocket02Icon,
  },
  {
    title: "الألعاب والبرامج والتطبيقات",
    approach:
      "نصمم رسالة تسويقية حول تجربة المنتج والمستخدم، ونربط الحملات بالمتجر والتنزيل والتفاعل المستمر.",
    icon: GameController02Icon,
  },
  {
    title: "الشركات الخدمية والتجارية",
    approach:
      "نحدد عرض البيع، ونبني رحلة عرض واضحة عبر الهوية والموقع والمحتوى والحملات الموجهة للطلب.",
    icon: Store02Icon,
  },
]

const desktopSpans = [
  "lg:col-span-5",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-5",
  "lg:col-span-4",
]

export default function BusinessTypesSection() {
  const reduceMotion = useReducedMotion()

  return (
    <SectionTemplate
      id="business-types"
      className="min-h-0 gap-10 py-20 md:gap-14"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full"
      >
        <SectionHeading
          title="كيف نخدم نوع نشاطك"
          subtitle="نبدأ من طبيعة قطاعك، ثم نختار أسلوب التواصل والصور والحملات التي تخدم هدفك."
          align="start"
          className="w-full not-md:text-center"
        />
      </motion.div>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-12">
        {businessTypes.map((business, index) => (
          <motion.article
            key={business.title}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              ease: "easeOut",
              delay: index * 0.07,
            }}
            className={[
              "group min-h-72 rounded-2xl border border-primary/60 p-6 md:col-span-6",
              desktopSpans[index],
              index % 2 === 0 ? "bg-accent/25" : "bg-card",
            ].join(" ")}
          >
            <div className="mb-6 flex size-14 items-center justify-center rounded-xl border border-primary bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              <HugeiconsIcon icon={business.icon} size={28} strokeWidth={1.6} />
            </div>
            <h3 className="mb-5 font-thmanyah-heading text-2xl leading-snug">
              {business.title}
            </h3>
            <p className="font-thmanyah-subheading-sans leading-8 text-muted-foreground">
              {business.approach}
            </p>
          </motion.article>
        ))}
      </div>
    </SectionTemplate>
  )
}
