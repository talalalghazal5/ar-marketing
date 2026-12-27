"use client"
import { Rocket01Icon, ArrowDown02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "@workspace/ui/components/button"
import Image from "next/image"
import SectionTemplate from "@/components/section-template"
import { motion, useReducedMotion } from "motion/react"
import { useLenis } from "../providers/lenis-provider"
import HeroHeading from "../hero-heading"

export default function HeroSection() {
  const { scrollTo } = useLenis()
  const reduceMotion = useReducedMotion()

  return (
    <SectionTemplate className="min-h-[100dvh] gap-8 px-4 pt-24 pb-12 sm:items-center md:flex-row md:items-center md:justify-between md:gap-10 md:px-6">
      <div className="flex w-full flex-col gap-5 not-md:text-center md:w-[48%]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <HeroHeading
            title="نصنع حضوراً رقمياً يدفع النمو"
            subtitle="نربط استراتيجية العلامة بالصناعة والإبداع والإعلانات لتحصل على خطة واضحة وتنفيذ يقود النتائج."
            align="start"
            className="gap-5 [&_h1]:text-4xl [&_h1]:leading-[1.12] md:[&_h1]:text-5xl lg:[&_h1]:text-6xl [&_p]:max-w-[60ch]"
          />
        </motion.div>
        <motion.div
          className="flex items-center gap-3 not-md:justify-center"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
        >
          <motion.div whileHover={reduceMotion ? undefined : { scale: 1.05 }}>
            <Button
              className="w-fit px-5 font-thmanyah-subheading-sans whitespace-nowrap"
              size="lg"
              onClick={() => scrollTo("#contact")}
            >
              <HugeiconsIcon
                icon={Rocket01Icon}
                className="size-5"
                strokeWidth={2}
              />
              اطلب استشارة
            </Button>
          </motion.div>
          <motion.div whileHover={reduceMotion ? undefined : { scale: 1.05 }}>
            <Button
              variant="secondary"
              className="w-fit border border-primary/60 bg-accent px-5 font-thmanyah-subheading-sans whitespace-nowrap hover:bg-accent/80"
              size="lg"
              onClick={() => scrollTo("#services")}
            >
              <HugeiconsIcon
                icon={ArrowDown02Icon}
                className="size-5"
                strokeWidth={2}
              />
              تعرف على خدماتنا
            </Button>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        whileHover={
          reduceMotion
            ? undefined
            : {
                border: "1px solid var(--color-primary)",
                rotate: "-2deg",
                transition: { type: "tween", duration: 0.3, ease: "easeInOut" },
              }
        }
        className="ease h-100 w-[48%] rounded-2xl border border-primary/60 bg-accent/30 p-4 shadow-2xl shadow-primary/20 transition-shadow duration-400 not-md:hidden hover:shadow-2xl! hover:shadow-primary/30!"
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/Marketing.jpg"
            fill
            alt="خدمات التسويق الرقمي في AR Marketing"
            className="rounded-lg object-cover"
          />
        </div>
      </motion.div>
    </SectionTemplate>
  )
}
