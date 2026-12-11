"use client"
import { motion } from "framer-motion"
import { pageVariants } from "@/animations/pageTransitions"

// Note: App Router templates remount on navigation but never run exit animations,
// so only the enter animation is used here.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      {children}
    </motion.div>
  )
}
