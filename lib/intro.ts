"use client"
import { useSyncExternalStore } from "react"

// Tiny shared flag so the hero can wait for the preloader curtain to lift.
let introDone = false
const listeners = new Set<() => void>()

export function markIntroDone() {
  if (introDone) return
  introDone = true
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useIntroDone() {
  return useSyncExternalStore(subscribe, () => introDone, () => false)
}
