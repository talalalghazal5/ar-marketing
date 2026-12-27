"use client"
import {
  Accordion,
  AccordionContent,
  AccordionTrigger,
  AccordionItem,
} from "@workspace/ui/components/accordion"
import SectionTemplate from "@/components/section-template"
import SectionHeading from "@/components/section-heading"
import { motion, useReducedMotion } from "motion/react"
import { faqs } from "@/data/faqs"

export default function FaqSection() {
  const reduceMotion = useReducedMotion()

  return (
    <SectionTemplate
      id="faq"
      className="min-h-0 w-full items-center gap-10 py-20 not-md:pt-20 lg:mt-20"
    >
      <div className="flex w-full flex-col gap-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full"
        >
          <SectionHeading
            title="الأسئلة المتكررة"
            className="w-full not-md:text-center"
          />
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="w-full self-center"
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
