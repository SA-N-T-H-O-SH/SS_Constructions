"use client"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export function Preloader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const handleLoad = () => {
      setProgress(100)
      timeoutId = setTimeout(() => setLoading(false), 600)
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          if (!timeoutId) {
            timeoutId = setTimeout(() => setLoading(false), 600)
          }
          return 100
        }
        return prev + Math.floor(Math.random() * 10) + 5
      })
    }, 150)

    if (document.readyState === "complete") {
      handleLoad()
      clearInterval(interval)
    } else {
      window.addEventListener("load", handleLoad)
    }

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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] bg-white dark:bg-primary flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4 mb-8"
          >
            <Image
              src="/logo.png"
              alt="SS CONSTRUCTIONS & ARCHITECTS Logo"
              width={100}
              height={100}
              className="object-contain rounded-2xl shadow-md bg-white p-1"
            />
            <h1 className="text-3xl md:text-5xl font-display font-bold text-center px-6">
              <span className="text-primary dark:text-white">SS CONSTRUCTIONS & ARCHITECTS</span>
            </h1>
          </motion.div>
          <div className="w-64 h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-4 text-sm text-muted">{Math.min(progress, 100)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}