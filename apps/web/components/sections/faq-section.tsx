"use client"
import {
  Accordion,
  AccordionContent,
  AccordionTrigger,
  AccordionItem,
} from "@workspace/ui/components/accordion"
import SectionTemplate from "@/components/section-template"
import SectionHeading from "@/components/section-heading"
import { motion } from "motion/react"
import { faqs } from "@/data/faqs"

export default function FaqSection() {
  return (
    <SectionTemplate
      id="faq"
      className="w-full items-center not-md:pt-20 not-lg:items-center lg:mt-20"
    >
      <div className="flex w-full flex-col justify-evenly gap-20 md:flex-row md:items-center md:justify-evenly md:gap-30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionHeading
            title="الأسئلة المتكررة"
            className="text-nowrap not-md:text-center"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="w-full self-center lg:max-w-4xl"
        >
          <Accordion className="w-full border-none">
            {faqs.map((faq, index) => (
              <AccordionItem
                className="border-muted-foreground font-thmanyah-subheading-sans"
                key={index}
              >
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </SectionTemplate>
  )
}
