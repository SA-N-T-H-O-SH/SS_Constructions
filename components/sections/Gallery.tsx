"use client"
import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Lightbox } from "@/components/ui/Lightbox"
import { RevealHeading } from "@/components/ui/RevealHeading"

// Interior details only: the exterior is in the hero/projects and the living room is in About.
// Layout: one large tile on the left, three stacked on the right.
const galleryImages = [
  { src: "/projects/karunakaran/IMG_20260617_185625.jpg", title: "Double-Height Chandelier", span: "md:col-span-2 md:row-span-3" },
  { src: "/projects/karunakaran/IMG_20260617_185522.jpg", title: "Arched Feature Wall & Wood Slats", span: "" },
  { src: "/projects/karunakaran/IMG_20260617_185502.jpg", title: "Stairwell Pendant Cascade", span: "" },
  { src: "/projects/karunakaran/IMG_20260617_171239.jpg", title: "Granite Staircase & Glass Railing", span: "" },
]

export function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null)

  return (
    <section id="gallery" className="py-20 md:py-32 px-5 md:px-6 bg-white dark:bg-primary">
      <div className="max-w-7xl mx-auto">
        <RevealHeading className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-10 md:mb-16 text-center">Inside the Spaces</RevealHeading>
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[240px] md:auto-rows-[220px] gap-4 md:gap-6">
          {galleryImages.map((item, idx) => (
            // The trigger lives on an unclipped wrapper: a fully clipped element never reports as in view.
            <motion.div
              key={item.src}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className={item.span}
            >
            <motion.div
              variants={{
                hidden: { clipPath: "inset(0% 0% 100% 0% round 1rem)" },
                show: { clipPath: "inset(0% 0% 0% 0% round 1rem)" },
              }}
              transition={{ duration: 1, delay: idx * 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="relative h-full overflow-hidden rounded-2xl cursor-pointer group shadow-lg"
              onClick={() => setLightbox(item)}
              data-cursor="Open"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes={item.span.includes("col-span-2") ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                <p className="text-white font-medium text-base md:text-lg tracking-wide [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </p>
              </div>
            </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.title}
          open={!!lightbox}
          onOpenChange={() => setLightbox(null)}
        />
      )}
    </section>
  )
}
