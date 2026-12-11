"use client"
import { useRef } from "react"
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion"

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

interface VelocityMarqueeProps {
  text: string
  baseVelocity?: number
  className?: string
}

// Endless text band that speeds up with scroll speed and flips direction with scroll direction.
export function VelocityMarquee({ text, baseVelocity = 3, className = "" }: VelocityMarqueeProps) {
  const reduceMotion = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    let move = direction.current * baseVelocity * (delta / 1000)
    move += direction.current * Math.abs(move) * Math.abs(factor)
    baseX.set(baseX.get() + move)
  })

  return (
    <div className="overflow-hidden whitespace-nowrap flex" aria-hidden="true">
      <motion.div className={`flex whitespace-nowrap ${className}`} style={{ x }}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="block pr-8">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
