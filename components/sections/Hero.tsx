"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { FiArrowDown } from "react-icons/fi"
import Link from "next/link"

import Image from "next/image"

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/projects/karunakaran/IMG_20260617_185614.jpg"
          alt="Karunakaran Residence - SS CONSTRUCTIONS & ARCHITECTS"
          fill
          priority
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />
      </div>

      <div className="text-center text-white px-6 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-8xl font-display font-bold leading-none tracking-tight"
        >
          Constructing Dreams
          <br />
          While Delivering Quality.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 text-xl md:text-2xl font-light max-w-2xl mx-auto"
        >
          Transforming ideas into timeless spaces through expert construction, architecture, and design.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary" asChild>
            <Link href="#projects">Explore Work</Link>
          </Button>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
      >
        <FiArrowDown size={28} />
      </motion.div>
    </section>
  )
}