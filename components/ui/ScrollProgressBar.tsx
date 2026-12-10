"use client"
import { useScrollProgress } from "@/hooks/useScrollProgress"

export function ScrollProgressBar() {
  const progress = useScrollProgress()
  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-transparent">
      <div
        className="h-full bg-accent transition-all duration-100"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}