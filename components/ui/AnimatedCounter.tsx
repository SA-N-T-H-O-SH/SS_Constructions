"use client"
import { useEffect, useRef, useState } from "react"
import { useInView } from "@/hooks/useInView"

interface AnimatedCounterProps {
  end: number
  duration?: number
  suffix?: string
}

export function AnimatedCounter({ end, duration = 2, suffix = "" }: AnimatedCounterProps) {
  const [ref, inView] = useInView(0.3)
  const [count, setCount] = useState(0)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / (duration * 1000), 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }
    frameRef.current = requestAnimationFrame(step)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [inView, end, duration])

  return (
    <div ref={ref} className="text-4xl sm:text-5xl md:text-7xl font-display font-bold">
      {count}{suffix}
    </div>
  )
}