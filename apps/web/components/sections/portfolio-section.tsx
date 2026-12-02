"use client"
import React from "react"
import SectionHeading from "@/components/section-heading"
import { motion } from "motion/react"
import { PortfolioItem } from "@/data/types"
import PortfolioItemCard from "@/app/portfolio/components/portfolio-item-card"

export default function PortfolioSection({
  items,
  loading = false,
}: {
  items: PortfolioItem[] | null
  loading?: boolean
}) {
  return (
    <motion.div
      className="mt-12 grid w-full grid-cols-1 gap-6 lg:grid-cols-2"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
    >
      {loading ? (
        <div
          aria-live="polite"
          className="col-span-1 flex min-h-60 items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/40 p-8 text-center text-muted-foreground lg:col-span-2"
        >
          جاري تحميل الأعمال المميزة...
        </div>
      ) : items === null ? (
        <div className="col-span-1 flex min-h-60 items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/40 p-8 text-center text-muted-foreground lg:col-span-2">
          تعذر تحميل الأعمال حالياً.
        </div>
      ) : items.length > 0 ? (
        items.map((item) => <PortfolioItemCard key={item.id} item={item} />)
      ) : (
        <div className="col-span-1 flex min-h-60 items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/40 p-8 text-center text-muted-foreground lg:col-span-2">
          لا توجد أعمال مميزة للعرض حالياً.
        </div>
      )}
    </motion.div>
  )
}

export function PortfolioSectionHeading() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <SectionHeading
        title="أعمالنا"
        subtitle="ألقِ نظرة على بعضٍ من أعمالنا المميزة"
        className="gap-3 text-center lg:text-start"
      />
    </motion.div>
  )
}
