import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { MarqueeBand } from "@/components/sections/MarqueeBand"
import { Services } from "@/components/sections/Services"
import { ProjectShowcase } from "@/components/sections/ProjectShowcase"
import { Gallery } from "@/components/sections/Gallery"
import { Testimonials } from "@/components/sections/Testimonials"
import { Team } from "@/components/sections/Team"
import { ProcessTimeline } from "@/components/sections/ProcessTimeline"

import { Contact } from "@/components/sections/Contact"

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MarqueeBand />
      <Services />
      <ProjectShowcase />
      <Gallery />
      <Testimonials />
      <Team />
      <ProcessTimeline />

      <Contact />
    </>
  )
}