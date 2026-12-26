"use client"

import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import { motion } from "motion/react"

const benefits = [
  {
    number: "01",
    title: "حل يناسب أهدافك",
    description:
      "نبدأ بفهم نشاطك وجمهورك، ثم نبني خطة تسويقية واضحة بدل الاعتماد على حلول جاهزة.",
  },
  {
    number: "02",
    title: "هوية وحضور متكامل",
    description:
      "نوحّد بصرياً ولفظياً جميع عناصر علامتك، ليظهر مشروعك بثقة واحترافية في كل قناة.",
  },
  {
    number: "03",
    title: "تنفيذ ومتابعة مستمرة",
    description:
      "فريق يتابع التفاصيل من التخطيط إلى النشر، ويصحح المسار بسرعة بناءً على أداء حملاتك.",
  },
  {
    number: "04",
    title: "نتائج تقود قرارك",
    description:
      "تحصل على مؤشرات أداء وتقارير مفهومة تساعدك على معرفة ما ينجح وما يستحق التطوير.",
  },
]

export default function WhyArSection() {
  return (
    <SectionTemplate
      id="why-ar"
      className="min-h-0 gap-10 py-20 not-md:pt-24 md:gap-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex w-full flex-col gap-4"
      >
        <SectionHeading
          title="لماذا AR؟"
          subtitle="شراكة تسويقية واضحة المنهج، مرنة في التنفيذ، وتركز على ما يقدّم قيمة حقيقية لنشاطك."
          align="start"
          className="w-full not-md:text-center"
        />
      </motion.div>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <motion.article
            key={benefit.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              ease: "easeOut",
              delay: index * 0.08,
            }}
            whileHover={{ y: -6, transition: { duration: 0.22 } }}
            className="group min-h-72 rounded-3xl border border-primary/25 bg-accent/20 p-6 transition-colors duration-300 hover:border-primary/60 hover:bg-accent/35"
          >
            <div className="mb-10 flex items-center justify-between">
              <span className="font-thmanyah-heading text-sm tracking-[0.18em] text-primary">
                {benefit.number}
              </span>
              <span className="h-px w-12 bg-primary/50 transition-all duration-300 group-hover:w-20" />
            </div>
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
