"use client"
import { useRef } from "react"
import { motion, useSpring } from "framer-motion"

interface MagneticProps {
  children: React.ReactNode
  strength?: number
  className?: string
}

// Pulls its child gently toward the cursor while hovered, then springs back.
export function Magnetic({ children, strength = 0.35, className = "" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const spring = { stiffness: 150, damping: 15, mass: 0.1 }
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
