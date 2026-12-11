"use client"
import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

export function FloatingContact() {
  return (
    <motion.a
      href="#contact"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-50 p-3 md:p-4 rounded-full bg-accent text-white shadow-lg flex items-center justify-center"
      aria-label="Contact"
    >
      <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
    </motion.a>
  )
}