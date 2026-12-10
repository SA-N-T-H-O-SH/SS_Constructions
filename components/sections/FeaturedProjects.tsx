"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { useInView } from "@/hooks/useInView"
import { projects } from "@/lib/constants"

import Link from "next/link"

export function FeaturedProjects() {
  const [ref, inView] = useInView(0.1)
  return (
    <section id="projects" className="py-32 px-6 bg-white dark:bg-primary">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl md:text-7xl font-display font-bold mb-16"
        >
          Selected Work
        </motion.h2>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="break-inside-avoid group relative rounded-4xl overflow-hidden shadow-premium"
            >
              <Link href={`/projects/${project.id}`}>
                <div className="relative w-full h-[400px] cursor-pointer">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <p className="text-white/80 text-sm uppercase tracking-widest">{project.category}</p>
                    <h3 className="text-white text-2xl font-display font-semibold mt-1">{project.title}</h3>
                    <p className="text-white/70 mt-2">{project.location}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}