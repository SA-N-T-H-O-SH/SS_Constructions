"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { FiArrowUpRight } from "react-icons/fi"
import { projects } from "@/lib/constants"
import { RevealHeading } from "@/components/ui/RevealHeading"

const ease = [0.76, 0, 0.24, 1] as const

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-5 md:px-6 bg-white dark:bg-primary">
      <div className="max-w-7xl mx-auto">
        <RevealHeading className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-10 md:mb-16">Selected Work</RevealHeading>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (idx % 3) * 0.12 }}
              className="break-inside-avoid"
            >
              <Link href={`/projects/${project.id}`} data-cursor="View" className="group block">
                {/* Image wipes up into view, starting zoomed in */}
                <motion.div
                  variants={{
                    hidden: { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
                    show: { clipPath: "inset(0% 0% 0% 0% round 2rem)" },
                  }}
                  transition={{ duration: 1.2, ease }}
                  className="relative w-full h-[400px] rounded-4xl overflow-hidden shadow-premium"
                >
                  <motion.div
                    variants={{ hidden: { scale: 1.4 }, show: { scale: 1 } }}
                    transition={{ duration: 1.6, ease }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
                <div className="flex items-start justify-between gap-4 mt-5 px-1">
                  <div>
                    <p className="text-xs text-muted uppercase tracking-widest">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="text-2xl font-display font-semibold mt-1">{project.title}</h3>
                    <p className="text-muted text-sm mt-1">{project.location}</p>
                  </div>
                  <span className="mt-1 shrink-0 w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center transition-all duration-500 group-hover:bg-accent group-hover:border-accent group-hover:text-white group-hover:rotate-45">
                    <FiArrowUpRight />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
