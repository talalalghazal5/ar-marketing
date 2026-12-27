"use client"

import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import { motion, useReducedMotion } from "motion/react"

const benefits = [
  {
    title: "حل يناسب أهدافك",
    description:
      "نبدأ بفهم نشاطك وجمهورك، ثم نبني خطة تسويقية واضحة بدل الاعتماد على حلول جاهزة.",
  },
  {
    title: "هوية وحضور متكامل",
    description:
      "نوحّد بصرياً ولفظياً جميع عناصر علامتك، ليظهر مشروعك بثقة واحترافية في كل قناة.",
  },
  {
    title: "تنفيذ ومتابعة مستمرة",
    description:
      "فريق يتابع التفاصيل من التخطيط إلى النشر، ويصحح المسار بسرعة بناءً على أداء حملاتك.",
  },
  {
    title: "نتائج تقود قرارك",
    description:
      "تحصل على مؤشرات أداء وتقارير مفهومة تساعدك على معرفة ما ينجح وما يستحق التطوير.",
  },
]

export default function WhyArSection() {
  const reduceMotion = useReducedMotion()

  return (
    <SectionTemplate
      id="why-ar"
      className="min-h-0 gap-10 py-20 not-md:pt-24 md:gap-14"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex w-full flex-col gap-4"
      >
        <SectionHeading
          title="لماذا AR؟"
          subtitle="نعمل كشريك تنفيذي يفهم هدفك، يبسط القرار، ويحوّل خطة التسويق إلى عمل منظم."
          align="start"
          className="w-full not-md:text-center"
        />
      </motion.div>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-12">
        {benefits.map((benefit, index) => (
          <motion.article
            key={benefit.title}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              ease: "easeOut",
              delay: index * 0.08,
            }}
            whileHover={
              reduceMotion
                ? undefined
                : { y: -4, transition: { duration: 0.22 } }
            }
            className={[
              "group min-h-64 rounded-2xl border border-primary/60 p-6 transition-colors duration-300 md:col-span-6",
              index === 0
                ? "bg-accent/35 lg:col-span-5"
                : index === 1
                  ? "bg-card lg:col-span-3"
                  : index === 2
                    ? "bg-accent/20 lg:col-span-4"
                    : "bg-card lg:col-span-12 lg:min-h-52",
            ].join(" ")}
          >
            <h3 className="mb-3 font-thmanyah-heading text-2xl leading-snug">
              {benefit.title}
            </h3>
            <p className="font-thmanyah-subheading-sans leading-8 text-muted-foreground">
              {benefit.description}
            </p>
          </motion.article>
        ))}
      </div>
    </SectionTemplate>
  )
}
