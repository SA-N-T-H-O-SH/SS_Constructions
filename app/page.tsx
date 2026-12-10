import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Services } from "@/components/sections/Services"
import { FeaturedProjects } from "@/components/sections/FeaturedProjects"
import { ProjectShowcase } from "@/components/sections/ProjectShowcase"
import { Gallery } from "@/components/sections/Gallery"
import { Testimonials } from "@/components/sections/Testimonials"
import { Team } from "@/components/sections/Team"
import { ProcessTimeline } from "@/components/sections/ProcessTimeline"
import { Statistics } from "@/components/sections/Statistics"

import { Contact } from "@/components/sections/Contact"

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <FeaturedProjects />
      <ProjectShowcase />
      <Gallery />
      <Testimonials />
      <Team />
      <ProcessTimeline />
      <Statistics />

      <Contact />
    </>
  )
}