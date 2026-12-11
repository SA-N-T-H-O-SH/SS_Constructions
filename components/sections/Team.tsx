"use client"
import { RevealHeading } from "@/components/ui/RevealHeading"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { team } from "@/lib/constants"
import { Card } from "@/components/ui/Card"
import Image from "next/image"
import { FiTwitter, FiLinkedin, FiInstagram } from "react-icons/fi"

export function Team() {
  const [ref, inView] = useInView(0.1)
  const socialIcons = { twitter: FiTwitter, linkedin: FiLinkedin, instagram: FiInstagram }

  return (
    <section className="py-20 md:py-32 px-5 md:px-6 bg-white dark:bg-primary">
      <div ref={ref} className="max-w-7xl mx-auto">
        <RevealHeading className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-10 md:mb-16 text-center">Meet the Team</RevealHeading>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-4 md:p-6 text-center group h-full">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden mb-4 md:mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="160px"
                  />
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-display font-semibold leading-tight">{member.name}</h3>
                <p className="text-muted text-xs md:text-sm mt-1 mb-3 md:mb-4">{member.role}</p>
                <div className="flex justify-center gap-3">
                  {Object.entries(member.socials).map(([platform, url]) => {
                    const Icon = socialIcons[platform as keyof typeof socialIcons]
                    return Icon ? (
                      <a key={platform} href={url} className="text-gray-400 hover:text-accent transition-colors">
                        <Icon size={18} />
                      </a>
                    ) : null
                  })}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}