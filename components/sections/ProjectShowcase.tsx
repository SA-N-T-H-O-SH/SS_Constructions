"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import { projects } from "@/lib/constants"
import Image from "next/image"

export function ProjectShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const container = containerRef.current
      if (!container) return
      const scrollWidth = container.scrollWidth - window.innerWidth
      gsap.to(container, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-gray-100 dark:bg-gray-800 overflow-hidden h-screen flex items-center">
      <div
        ref={containerRef}
        className="flex w-max h-[55vh] items-center"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="w-[60vw] md:w-[35vw] h-full flex-shrink-0 relative group mx-4"
          >
            <div className="relative w-full h-full rounded-4xl overflow-hidden shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-10">
                <p className="text-white/80 uppercase tracking-widest text-sm">{project.category}</p>
                <h3 className="text-white text-4xl font-display font-bold mt-2">{project.title}</h3>
                <p className="text-white/60 mt-2">{project.location} &mdash; {project.year}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}