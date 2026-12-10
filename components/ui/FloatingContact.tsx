"use client"
import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

export function FloatingContact() {
  return (
    <motion.a
      href="#contact"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 left-8 z-50 p-4 rounded-full bg-accent text-white shadow-lg flex items-center justify-center"
      aria-label="Contact"
    >
      <MessageCircle size={24} />
    </motion.a>
  )
}