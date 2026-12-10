import { projects } from "@/lib/constants"
import { notFound } from "next/navigation"
import Image from "next/image"
import { BackButton } from "@/components/ui/BackButton"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((p) => p.id === slug)
  if (!project) notFound()

  const projectGallery = project.images || []
  const otherProjects = projects.filter((p) => p.id !== slug)

  return (
    <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <BackButton />
      
      <div className="relative w-full h-[65vh] rounded-4xl overflow-hidden shadow-2xl mb-12 border border-gray-100 dark:border-gray-800">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 md:p-12">
          <div>
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-md uppercase tracking-wider">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-4">{project.title}</h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold font-display mb-4">Project Overview</h2>
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">{project.description}</p>
        </div>

        <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted font-semibold">Location</p>
            <p className="text-lg font-medium mt-1">{project.location}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted font-semibold">Completion Year</p>
            <p className="text-lg font-medium mt-1">{project.year}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted font-semibold">Architect / Builder</p>
            <p className="text-lg font-medium mt-1">SS CONSTRUCTIONS & ARCHITECTS</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted font-semibold">Project Scope</p>
            <p className="text-lg font-medium mt-1">Architecture, Structural Design, Interiors & Landscaping</p>
          </div>
        </div>
      </div>

      {projectGallery.length > 0 ? (
        <div className="pt-12 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-3xl font-display font-bold mb-8">Project Photo Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectGallery.map((imgSrc, idx) => (
              <div
                key={idx}
                className="group relative h-64 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800"
              >
                <Image
                  src={imgSrc}
                  alt={`${project.title} View ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      ) : otherProjects.length > 0 && (
        <div className="pt-12 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-3xl font-display font-bold mb-8">Other Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((item) => (
              <a
                key={item.id}
                href={`/projects/${item.id}`}
                className="group relative h-64 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 block"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <p className="text-xs text-white/70 uppercase tracking-wider">{item.category}</p>
                  <p className="text-white font-medium text-lg mt-1">{item.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}