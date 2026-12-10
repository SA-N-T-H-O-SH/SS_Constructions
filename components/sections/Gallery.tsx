"use client"
import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { Lightbox } from "@/components/ui/Lightbox"

const galleryImages = [
  { src: "/projects/karunakaran/IMG_20260617_185136.jpg", title: "Front Elevation & Balcony" },
  { src: "/projects/karunakaran/IMG_20260617_185614.jpg", title: "Twilight Façade Illumination" },
  { src: "/projects/karunakaran/IMG_20260617_185148.jpg", title: "Upper Pergola & Side View" },
  { src: "/projects/karunakaran/IMG_20260617_185444.jpg", title: "Interior Living Design" },
  { src: "/projects/karunakaran/IMG_20260617_185502.jpg", title: "Double-Height Atrium Courtyard" },
  { src: "/projects/karunakaran/IMG_20260617_185522.jpg", title: "Rooftop Terrace Lounge" },
  { src: "/projects/karunakaran/IMG_20260617_185625.jpg", title: "Night Entry Portal View" },
  { src: "/projects/karunakaran/IMG_20260617_171239.jpg", title: "Structural Steel Engineering" },
  { src: "/projects/karunakaran/IMG_20260617_185151.jpg", title: "Dual-Tone Façade Detailing" },
]

export function Gallery() {
  const [ref, inView] = useInView(0.1)
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-32 px-6 bg-white dark:bg-primary">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl md:text-7xl font-display font-bold mb-16 text-center"
        >
          Visual Journey
        </motion.h2>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="break-inside-avoid relative overflow-hidden rounded-2xl cursor-pointer group shadow-lg"
              onClick={() => setLightboxSrc(item.src)}
            >
              <Image
                src={item.src}
                alt={item.title}
                width={800}
                height={600}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium text-lg tracking-wide">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {lightboxSrc && (
        <Lightbox
          src={lightboxSrc}
          alt="Gallery image"
          open={!!lightboxSrc}
          onOpenChange={() => setLightboxSrc(null)}
        />
      )}
    </section>
  )
}