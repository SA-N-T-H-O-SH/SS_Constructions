"use client"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { AnimatedCounter } from "@/components/ui/AnimatedCounter"
import { stats } from "@/lib/constants"

export function Statistics() {
  const [ref, inView] = useInView(0.2)
  return (
    <section className="py-20 md:py-32 px-5 md:px-6 bg-accent text-white">
      <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <AnimatedCounter end={stat.value} suffix="+" />
            <p className="text-lg uppercase tracking-widest mt-2 font-light">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}