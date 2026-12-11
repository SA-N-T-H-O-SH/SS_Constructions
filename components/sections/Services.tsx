"use client"
import { motion } from "framer-motion"
import { services } from "@/lib/constants"
import * as Icons from "react-icons/fi"
import type { IconType } from "react-icons"
import { RevealHeading } from "@/components/ui/RevealHeading"

// Icon-led cards: the project photos already carry the imagery elsewhere on the page.
export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 px-5 md:px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <RevealHeading className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-12 md:mb-20 text-center">What We Do</RevealHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, idx) => {
            const IconComponent = (Icons as Record<string, IconType | undefined>)[service.icon] ?? Icons.FiBox
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative h-full rounded-3xl md:rounded-4xl bg-white dark:bg-primary-light p-6 md:p-8 shadow-premium overflow-hidden"
              >
                {/* Accent fill rises from the bottom on hover */}
                <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-start justify-between mb-5 md:mb-10">
                    <span className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-accent/10 group-hover:bg-white/15 flex items-center justify-center transition-colors duration-500">
                      <IconComponent className="text-accent group-hover:text-white text-2xl transition-colors duration-500" />
                    </span>
                    <span className="font-display text-4xl font-bold text-gray-200 dark:text-gray-700 group-hover:text-white/30 transition-colors duration-500">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-semibold mb-2 md:mb-3 group-hover:text-white transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-muted group-hover:text-white/80 flex-1 transition-colors duration-500">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
