"use client"
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Image from "next/image"
import Link from "next/link"
import { projects } from "@/lib/constants"
import { RevealHeading } from "@/components/ui/RevealHeading"

export function ProjectShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const ctx = gsap.context(() => {
      const container = containerRef.current
      if (!container) return
      const getDistance = () => container.scrollWidth - window.innerWidth
      const cards = gsap.utils.toArray<HTMLElement>(".showcase-card")

      // Cards lean with scroll speed, then settle back to upright.
      const skewSetter = gsap.quickSetter(cards, "skewX", "deg")
      const proxy = { skew: 0 }
      const clampSkew = gsap.utils.clamp(-8, 8)

      const scrollTween = gsap.to(container, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`
            setActive(Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1))))

            if (reduceMotion) return
            const skew = clampSkew(self.getVelocity() / -400)
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
              proxy.skew = skew
              gsap.to(proxy, {
                skew: 0,
                duration: 0.8,
                ease: "power3",
                overwrite: true,
                onUpdate: () => skewSetter(proxy.skew),
              })
            }
          },
        },
      })

      if (reduceMotion) return
      // Each photo slides a little inside its frame as the card crosses the screen.
      gsap.utils.toArray<HTMLElement>(".showcase-image").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: scrollTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-gray-100 dark:bg-gray-800 overflow-hidden h-[100svh] flex items-center"
    >
      <div className="absolute top-20 md:top-24 left-5 md:left-12 z-10">
        <RevealHeading className="text-4xl md:text-6xl font-display font-bold">Selected Work</RevealHeading>
      </div>

      <div ref={containerRef} className="flex w-max h-[52svh] md:h-[50vh] mt-12 md:mt-16 items-center pl-5 md:pl-12 pr-[10vw]">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            data-cursor="View"
            className="showcase-card w-[78vw] sm:w-[60vw] md:w-[35vw] h-full flex-shrink-0 relative group mx-2 md:mx-4 block"
          >
            <div className="relative w-full h-full rounded-4xl overflow-hidden shadow-2xl">
              <div className="showcase-image absolute inset-y-0 -left-[10%] w-[120%]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 90vw, 45vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6 md:p-10">
                <p className="text-white/80 uppercase tracking-widest text-sm">{project.category}</p>
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-display font-bold mt-2">{project.title}</h3>
                <p className="text-white/60 mt-2">
                  {project.location} &mdash; {project.year}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Counter + progress */}
      <div className="absolute bottom-6 md:bottom-10 left-20 right-20 md:left-28 md:right-28 flex items-center gap-4 md:gap-6 z-10">
        <span className="font-display text-3xl md:text-5xl font-bold tabular-nums">
          {String(active + 1).padStart(2, "0")}
          <span className="text-muted text-lg md:text-2xl"> / {String(projects.length).padStart(2, "0")}</span>
        </span>
        <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 overflow-hidden">
          <div ref={progressRef} className="h-full bg-accent origin-left" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  )
}
