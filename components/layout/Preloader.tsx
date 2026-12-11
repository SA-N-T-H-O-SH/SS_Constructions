"use client"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { markIntroDone } from "@/lib/intro"

const curtainEase = [0.76, 0, 0.24, 1] as const

export function Preloader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let pageLoaded = document.readyState === "complete"

    const finish = () => {
      if (timeoutId) return
      timeoutId = setTimeout(() => {
        setLoading(false)
        markIntroDone()
      }, 500)
    }

    const handleLoad = () => {
      pageLoaded = true
    }
    window.addEventListener("load", handleLoad)

    // Count up steadily; hold at 90% until the page has actually loaded.
    const interval = setInterval(() => {
      setProgress((prev) => {
        const cap = pageLoaded ? 100 : 90
        const next = Math.min(cap, prev + Math.floor(Math.random() * 8) + 4)
        if (next >= 100) {
          clearInterval(interval)
          finish()
        }
        return next
      })
    }, 60)

    return () => {
      clearInterval(interval)
      if (timeoutId) clearTimeout(timeoutId)
      window.removeEventListener("load", handleLoad)
    }
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="curtain-accent"
          className="fixed inset-0 z-[199] bg-accent"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: curtainEase, delay: 0.12 }}
        />
      )}
      {loading && (
        <motion.div
          key="curtain"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: curtainEase }}
          className="fixed inset-0 z-[200] bg-white dark:bg-primary flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4 mb-8"
          >
            <Image
              src="/logo.png"
              alt="SS CONSTRUCTIONS & ARCHITECTS Logo"
              width={100}
              height={100}
              priority
              className="object-contain rounded-2xl shadow-md bg-white p-1"
            />
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-center px-6 overflow-hidden">
              <motion.span
                className="inline-block text-primary dark:text-white"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              >
                SS CONSTRUCTIONS & ARCHITECTS
              </motion.span>
            </h1>
          </motion.div>
          <div className="w-64 h-px bg-gray-200 dark:bg-gray-800 overflow-hidden">
            <motion.div
              className="h-full bg-accent origin-left"
              animate={{ scaleX: progress / 100 }}
              transition={{ ease: "easeOut", duration: 0.2 }}
            />
          </div>
          <p className="absolute bottom-6 right-6 md:bottom-8 md:right-8 text-5xl md:text-8xl font-display font-bold tabular-nums text-primary/10 dark:text-white/10">
            {progress}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
