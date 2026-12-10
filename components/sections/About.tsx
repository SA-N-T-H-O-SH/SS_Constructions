"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { AnimatedCounter } from "@/components/ui/AnimatedCounter"

export function About() {
  const [ref, inView] = useInView(0.2)
  return (
    <section id="about" className="py-32 px-6 bg-white dark:bg-primary">
      <div ref={ref} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative h-[500px] lg:h-[700px] rounded-4xl overflow-hidden shadow-2xl"
        >
          <Image
            src="/projects/karunakaran/IMG_20260617_185136.jpg"
            alt="About SS CONSTRUCTIONS & ARCHITECTS - Karunakaran Project"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">
            Designing the
            <br />
            Future of Living
          </h2>
          <p className="text-lg text-muted mb-10 leading-relaxed">
            With over two decades of experience, we merge innovation with functionality
            to create spaces that elevate the human experience. Every project is a unique
            dialogue between client, context, and culture.
          </p>
          <div className="grid grid-cols-2 gap-8">
            {[
              { end: 25, label: "Years Exp." },
              { end: 340, label: "Projects" },
              { end: 180, label: "Clients" },
              { end: 47, label: "Awards" },
            ].map(({ end, label }) => (
              <div key={label}>
                <AnimatedCounter end={end} />
                <p className="text-sm uppercase tracking-wider mt-2">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}