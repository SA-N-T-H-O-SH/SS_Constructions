"use client"
import { VelocityMarquee } from "@/components/ui/VelocityMarquee"

export function MarqueeBand() {
  return (
    <section className="py-12 md:py-24 bg-white dark:bg-primary overflow-hidden select-none">
      <VelocityMarquee
        text="Design ✦ Build ✦ Deliver ✦"
        baseVelocity={-2}
        className="text-5xl sm:text-6xl md:text-[9rem] leading-none font-display font-bold uppercase tracking-tight"
      />
      <VelocityMarquee
        text="Architecture ✦ Construction ✦ Interiors ✦"
        baseVelocity={2}
        className="text-5xl sm:text-6xl md:text-[9rem] leading-none font-display font-bold uppercase tracking-tight text-transparent [-webkit-text-stroke:1.5px_#1E3A8A] dark:[-webkit-text-stroke:1.5px_#3B82F6] mt-2"
      />
    </section>
  )
}
