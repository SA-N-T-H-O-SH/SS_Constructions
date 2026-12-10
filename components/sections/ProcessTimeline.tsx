"use client"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { FiSearch, FiEdit3, FiLayers, FiCheckCircle } from "react-icons/fi"

const steps = [
  { icon: FiSearch, title: "Discovery", description: "We research your vision, site, and context." },
  { icon: FiEdit3, title: "Concept Design", description: "Initial sketches and 3D massing models." },
  { icon: FiLayers, title: "Development", description: "Detailed plans, materials, and permits." },
  { icon: FiCheckCircle, title: "Delivery", description: "Construction oversight and final handover." },
]

export function ProcessTimeline() {
  const [ref, inView] = useInView(0.1)
  return (
    <section className="py-32 px-6 bg-gray-50 dark:bg-gray-900">
      <div ref={ref} className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl md:text-7xl font-display font-bold mb-20"
        >
          Our Process
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-300 dark:bg-gray-700" />
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative flex flex-col items-center"
              >
                <div className="w-24 h-24 rounded-full bg-white dark:bg-primary shadow-lg flex items-center justify-center mb-6 z-10 border-2 border-accent">
                  <Icon className="text-accent text-3xl" />
                </div>
                <h3 className="text-2xl font-display font-semibold mb-2">{step.title}</h3>
                <p className="text-muted max-w-[200px]">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}