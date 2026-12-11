"use client"
import { useEffect, useRef, useState } from "react"

type CursorMode = "default" | "hover" | "label"

// Two-part cursor: a dot that sticks to the pointer and a ring that trails behind it.
// Over links it grows; over anything with data-cursor="Text" it becomes a labelled disc.
export function AnimatedCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>("default")
  const [label, setLabel] = useState("")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return

    let mouseX = -100
    let mouseY = -100
    let ringX = mouseX
    let ringY = mouseY
    let frameId = 0
    let shown = false

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
      if (!shown) {
        shown = true
        ringX = mouseX
        ringY = mouseY
        setVisible(true)
      }
    }

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      frameId = requestAnimationFrame(loop)
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const labelled = target.closest<HTMLElement>("[data-cursor]")
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "")
        setMode("label")
      } else if (target.closest("a, button, [role='button'], input, textarea, select")) {
        setMode("hover")
      } else {
        setMode("default")
      }
    }

    const handleLeave = () => {
      shown = false
      setVisible(false)
    }

    window.addEventListener("mousemove", handleMove)
    window.addEventListener("mouseover", handleOver)
    document.documentElement.addEventListener("mouseleave", handleLeave)
    frameId = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("mousemove", handleMove)
      window.removeEventListener("mouseover", handleOver)
      document.documentElement.removeEventListener("mouseleave", handleLeave)
      cancelAnimationFrame(frameId)
    }
  }, [])

  const ringSize =
    mode === "label"
      ? "w-24 h-24 bg-accent border-accent"
      : mode === "hover"
        ? "w-16 h-16 bg-white border-white"
        : "w-9 h-9 bg-transparent border-white"

  return (
    <div
      aria-hidden="true"
      className={`hidden [@media(pointer:fine)]:block transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {/* Trailing ring / label disc */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] ${mode === "label" ? "" : "mix-blend-difference"}`}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition-all duration-300 ease-out ${ringSize}`}
        >
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-opacity duration-200 ${
              mode === "label" ? "opacity-100" : "opacity-0"
            }`}
          >
            {label}
          </span>
        </div>
      </div>
      {/* Precise dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference transition-opacity duration-200 ${
          mode === "default" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </div>
    </div>
  )
}
