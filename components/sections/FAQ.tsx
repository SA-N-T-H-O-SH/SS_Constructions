"use client"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion"
import { faqItems } from "@/lib/constants"

export function FAQ() {
  const [ref, inView] = useInView(0.1)
  return (
    <section className="py-32 px-6 bg-white dark:bg-primary">
      <div ref={ref} className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl md:text-7xl font-display font-bold mb-16 text-center"
        >
          FAQ
        </motion.h2>
        <Accordion type="single" collapsible>
          {faqItems.map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}