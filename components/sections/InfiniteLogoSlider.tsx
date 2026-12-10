"use client"
import { MarqueeText } from "@/components/ui/MarqueeText"
import Image from "next/image"

const logos = [
  "https://picsum.photos/100/40?random=70",
  "https://picsum.photos/100/40?random=71",
  "https://picsum.photos/100/40?random=72",
  "https://picsum.photos/100/40?random=73",
  "https://picsum.photos/100/40?random=74",
]

export function InfiniteLogoSlider() {
  return (
    <section className="py-16 bg-white dark:bg-primary border-y border-gray-100 dark:border-gray-800">
      <MarqueeText className="flex gap-16 items-center">
        {logos.map((src, i) => (
          <Image
            key={i}
            src={src}
            alt={`Partner ${i+1}`}
            width={100}
            height={40}
            className="object-contain opacity-70 hover:opacity-100 transition"
          />
        ))}
      </MarqueeText>
    </section>
  )
}