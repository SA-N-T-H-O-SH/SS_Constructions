"use client"
import { useEffect, useRef } from "react"

export function MouseTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const points = useRef<{ x: number; y: number; age: number }[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const handleMouse = (e: MouseEvent) => {
      points.current.push({ x: e.clientX, y: e.clientY, age: 0 })
      if (points.current.length > 30) points.current.shift()
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      points.current.forEach((p, i) => {
        p.age += 1
        const alpha = Math.max(0, 1 - p.age / 30)
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(30,58,138,${alpha})`
        ctx.fill()
      })
      points.current = points.current.filter(p => p.age < 30)
      requestAnimationFrame(draw)
    }
    window.addEventListener("mousemove", handleMouse)
    const anim = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener("mousemove", handleMouse)
      cancelAnimationFrame(anim)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[9998]" />
}