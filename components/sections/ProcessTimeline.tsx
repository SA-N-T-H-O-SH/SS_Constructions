"use client"
import { useRef } from "react"
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import type { IconType } from "react-icons"
import { FiSearch, FiEdit3, FiLayers, FiCheckCircle } from "react-icons/fi"
import { RevealHeading } from "@/components/ui/RevealHeading"

const steps = [
  { icon: FiSearch, title: "Discovery", description: "We research your vision, site, and context." },
  { icon: FiEdit3, title: "Concept Design", description: "Initial sketches and 3D massing models." },
  { icon: FiLayers, title: "Development", description: "Detailed plans, materials, and permits." },
  { icon: FiCheckCircle, title: "Delivery", description: "Construction oversight and final handover." },
]

function Step({
  icon: Icon,
  title,
  description,
  index,
  progress,
}: {
  icon: IconType
  title: string
  description: string
  index: number
  progress: MotionValue<number>
}) {
  // Point along the line where this step "switches on", and where the next one does.
  const at = 0.02 + (index / (steps.length - 1)) * 0.96
  const nextAt = 0.02 + ((index + 1) / (steps.length - 1)) * 0.96
  const fill = useTransform(progress, [at - 0.03, at], [0, 1])
  const scale = useTransform(progress, [at - 0.03, at, at + 0.08], [1, 1.15, 1])
  const segment = useTransform(progress, [at, nextAt - 0.03], [0, 1])
  const isLast = index === steps.length - 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative flex md:flex-col items-start md:items-center gap-5 md:gap-0 text-left md:text-center"
    >
      {/* Phones: vertical segment from this icon down to the next one, drawn on scroll */}
      {!isLast && (
        <span className="md:hidden absolute left-8 top-16 -bottom-10 w-0.5 -translate-x-1/2 bg-gray-300 dark:bg-gray-700">
          <motion.span style={{ scaleY: segment }} className="block h-full w-full bg-accent origin-top" />
        </span>
      )}
      <motion.div
        style={{ scale }}
        className="relative shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-full bg-white dark:bg-primary shadow-lg flex items-center justify-center md:mb-6 z-10 border-2 border-accent overflow-hidden"
      >
        <Icon className="text-accent text-2xl md:text-3xl" />
        <motion.div style={{ opacity: fill }} className="absolute inset-0 bg-accent flex items-center justify-center">
          <Icon className="text-white text-2xl md:text-3xl" />
        </motion.div>
      </motion.div>
      <div className="pt-1 md:pt-0">
        <span className="block text-xs font-semibold tracking-[0.3em] text-accent dark:text-accent-light mb-1 md:mb-2">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-xl md:text-2xl font-display font-semibold mb-1 md:mb-2">{title}</h3>
        <p className="text-muted md:max-w-[200px]">{description}</p>
      </div>
    </motion.div>
  )
}

export function ProcessTimeline() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 75%", "end 55%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section className="py-20 md:py-32 px-5 md:px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto text-center">
        <RevealHeading className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-12 md:mb-20">Our Process</RevealHeading>
        <div ref={trackRef} className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 relative max-w-md md:max-w-none mx-auto">
          {/* Line runs between the first and last icon centres and draws itself on scroll */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gray-300 dark:bg-gray-700">
            <motion.div style={{ scaleX: progress }} className="h-full bg-accent origin-left" />
          </div>
          {steps.map((step, idx) => (
            <Step key={step.title} {...step} index={idx} progress={progress} />
          ))}
        </div>
      </div>
    </section>
  )
}
