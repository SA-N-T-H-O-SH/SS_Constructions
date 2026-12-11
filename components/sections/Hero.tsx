"use client"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { Magnetic } from "@/components/ui/Magnetic"
import { useIntroDone } from "@/lib/intro"

const ease = [0.22, 1, 0.36, 1] as const
const lines = ["Constructing Dreams", "While Delivering Quality."]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const introDone = useIntroDone()
  const state = introDone ? "show" : "hidden"

  // Scroll-driven parallax: the photo sinks and zooms, the text drifts up and fades.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.7])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[100svh] min-h-[560px] flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background photo: opens from a framed window, then parallaxes on scroll */}
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0 overflow-hidden"
          initial={{ clipPath: "inset(18% 22% 18% 22% round 2rem)", scale: 1.2 }}
          animate={
            introDone
              ? { clipPath: "inset(0% 0% 0% 0% round 0rem)", scale: 1 }
              : { clipPath: "inset(18% 22% 18% 22% round 2rem)", scale: 1.2 }
          }
          transition={{ duration: 1.6, ease }}
        >
          <Image
            src="/projects/karunakaran/IMG_20260617_185136.jpg"
            alt="Karunakaran Residence front elevation at dusk - SS CONSTRUCTIONS & ARCHITECTS"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />
        </motion.div>
        <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-black pointer-events-none" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative text-center text-white px-6 max-w-5xl mx-auto"
      >

        <motion.h1
          initial="hidden"
          animate={state}
          transition={{ staggerChildren: 0.14, delayChildren: 0.45 }}
          className="text-[2.6rem] sm:text-6xl md:text-8xl font-display font-bold leading-[1.02] tracking-tight"
        >
          {lines.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
              <motion.span
                className="block"
                variants={{ hidden: { y: "115%", rotate: 4 }, show: { y: "0%", rotate: 0 } }}
                transition={{ duration: 1.2, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={introDone ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1, ease, delay: 1 }}
          className="mt-5 md:mt-6 text-base sm:text-xl md:text-2xl font-light max-w-2xl mx-auto text-white/85"
        >
          Transforming ideas into timeless spaces through expert construction, architecture, and design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={introDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 1.25 }}
          className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto"
        >
          <Magnetic className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link href="#projects">Explore Work</Link>
            </Button>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90" asChild>
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
      >
      <motion.div
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.8 }}
        className="flex flex-col items-center gap-3 text-white/70"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="relative block w-px h-14 bg-white/20 overflow-hidden">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-white"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
      </motion.div>
    </section>
  )
}
