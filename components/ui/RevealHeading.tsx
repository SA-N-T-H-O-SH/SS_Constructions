"use client"
import { motion } from "framer-motion"

interface RevealHeadingProps {
  children: string
  className?: string
  as?: "h1" | "h2" | "h3"
}

const ease = [0.22, 1, 0.36, 1] as const

// Each word slides up from behind its own mask as the heading scrolls into view.
export function RevealHeading({ children, className = "", as = "h2" }: RevealHeadingProps) {
  const Tag = motion[as]
  const words = children.split(" ")
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.07 }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, ease }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </Tag>
  )
}
