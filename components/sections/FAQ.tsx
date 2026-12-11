"use client"
import { RevealHeading } from "@/components/ui/RevealHeading"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion"
import { faqItems } from "@/lib/constants"

export function FAQ() {
  return (
    <section className="py-20 md:py-32 px-5 md:px-6 bg-white dark:bg-primary">
      <div className="max-w-3xl mx-auto">
        <RevealHeading className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-10 md:mb-16 text-center">FAQ</RevealHeading>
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