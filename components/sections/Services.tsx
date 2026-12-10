"use client"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { services } from "@/lib/constants"
import { Card } from "@/components/ui/Card"
import Image from "next/image"
import * as Icons from "react-icons/fi"

export function Services() {
  const [ref, inView] = useInView(0.1)
  return (
    <section id="services" className="py-32 px-6 bg-gray-50 dark:bg-gray-900">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-display font-bold mb-20 text-center"
        >
          What We Do
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.FiBox
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="group p-0 flex flex-col h-full overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <IconComponent className="text-accent text-3xl mb-4" />
                    <h3 className="text-2xl font-display font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted flex-1">{service.description}</p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}