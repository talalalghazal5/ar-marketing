"use client"
import {
  MarketingIcon,
  CodeXmlIcon,
  InstagramIcon,
  Camera01Icon,
  Video02Icon,
  TradeMarkIcon,
} from "@hugeicons/core-free-icons"
import ServiceShowcaseCard from "@/components/service-showcase-card"
import SectionTemplate from "@/components/section-template"
import SectionHeading from "../section-heading"
import { motion } from "motion/react"
import { services } from "@/data/services"

const serviceIcons = {
  development: CodeXmlIcon,
  "digital-marketing": MarketingIcon,
  branding: TradeMarkIcon,
  "social-media": InstagramIcon,
  "product-photography": Camera01Icon,
  "video-production": Video02Icon,
}

export default function ServicesSection() {
  return (
    <SectionTemplate id="services" className="">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <SectionHeading
          title="حلول متكاملة لنمو أعمالك"
          subtitle="نقدم إليك أفضل الحلول التسويقية لكي تتميز في مشروعك"
          align="start"
          className="mt-45 not-md:text-center"
        />
      </motion.div>
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
          >
            <ServiceShowcaseCard
              icon={serviceIcons[service.id]}
              title={service.title}
              description={service.description}
            />
          </motion.div>
        ))}
      </div>
    </SectionTemplate>
  )
}
