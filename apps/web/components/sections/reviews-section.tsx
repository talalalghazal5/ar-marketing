"use client"
import ReviewCard from "@/components/review-card"
import SectionTemplate from "@/components/section-template"
import SectionHeading from "@/components/section-heading"
import { motion } from "motion/react"

const reviews = [
  {
    name: "مطبخ وملحمة الحسن",
    username: "alhasan_cuisine",
    quote:
      "قدموا لنا عملاً مميزاً، وحددوا نوع المحتوى الأنسب لمشروعنا، وتولوا مسؤولية إنتاجه بالكامل، كما زادت مبيعاتنا إلى الضعف منذ بداية رحلتنا معهم.",
    layout: "featured",
  },
  {
    name: "شركة الأمان للمصاعد",
    username: "alaman_elevators",
    quote:
      "ساعدونا على بناء هوية بصرية تعكس طبيعة شركتنا، وكان التعامل معهم راقياً واحترافياً.",
    layout: "medium",
  },
  {
    name: "شركة R.A للتنظيف المتكامل",
    username: "r.a_integrated_cleaning",
    quote:
      "رافقونا منذ البداية، من دراسة السوق، إلى بناء الهوية والتصوير، وكانت النتيجة مرضية جداً بالنسبة لنا.",
    layout: "medium",
  },
]

export default function ReviewsSection() {
  return (
    <SectionTemplate id="reviews" className="">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <SectionHeading
          title="الآراء والتقييمات"
          subtitle="شاهد ماذا يقول الناس عنا"
          className="gap-3 space-y-5 text-start not-md:text-center"
        />
      </motion.div>
      <motion.div
        className="grid items-center gap-3 self-center sm:grid-cols-1 md:grid-cols-2 lg:max-w-[80%] lg:grid-cols-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
      >
        {reviews.map((review, index) => (
          <ReviewCard
            key={index}
            avatar={`https://avatar.vercel.sh/${review.name}`}
            layout={
              review.layout as "featured" | "small" | "medium" | "wide" | "tall"
            }
            name={review.name}
            username={review.username}
            quote={review.quote}
          />
        ))}
      </motion.div>
      {/* <div className="w-full border rounded-2xl flex justify-center items-center text-foreground/60 bg-accent h-40 border-dashed border-primary">
        under construction
      </div> */}
    </SectionTemplate>
  )
}
