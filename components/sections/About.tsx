"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { AnimatedCounter } from "@/components/ui/AnimatedCounter"
import { stats } from "@/lib/constants"

export function About() {
  const [ref, inView] = useInView(0.2)
  return (
    <section id="about" className="py-20 md:py-32 px-5 md:px-6 bg-white dark:bg-primary">
      <div ref={ref} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ clipPath: "inset(0% 100% 0% 0% round 2rem)" }}
          animate={inView ? { clipPath: "inset(0% 0% 0% 0% round 2rem)" } : {}}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          className="relative h-[420px] sm:h-[500px] lg:h-[700px] rounded-4xl overflow-hidden shadow-2xl"
        >
          <motion.div
            initial={{ scale: 1.3 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/projects/karunakaran/IMG_20260617_185444.jpg"
              alt="Living room interior - Karunakaran Residence by SS CONSTRUCTIONS & ARCHITECTS"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6 md:mb-8">
            Designing the
            <br />
            Future of Living
          </h2>
          <p className="text-base md:text-lg text-muted mb-8 md:mb-10 leading-relaxed">
            With over two decades of experience, we merge innovation with functionality
            to create spaces that elevate the human experience. Every project is a unique
            dialogue between client, context, and culture.
          </p>
          <div className="grid grid-cols-2 gap-6 md:gap-8">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <AnimatedCounter end={value} suffix="+" />
                <p className="text-xs md:text-sm uppercase tracking-wider mt-2">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}