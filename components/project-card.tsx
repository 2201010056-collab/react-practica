import { Github, ExternalLink } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

export function ProjectCard({
  title,
  description,
  image,
  technologies,
  githubUrl,
  liveUrl,
  featured = false,
}: ProjectCardProps) {
  if (featured) {
    return (
      <div className="group relative grid gap-4 md:grid-cols-12 md:items-center">
        {/* Image */}
        <div className="relative md:col-span-7 md:col-start-1 md:row-start-1">
          <a href={liveUrl || githubUrl} target="_blank" rel="noopener noreferrer">
            <div className="relative aspect-video overflow-hidden rounded-md">
              <img
                src={image || "/placeholder.svg"}
                alt={title}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply transition-opacity group-hover:opacity-0" />
            </div>
          </a>
        </div>

        <div className="relative z-10 md:col-span-6 md:col-start-7 md:row-start-1 md:text-right">
          <p className="mb-2 font-mono text-sm text-primary">Proyecto Destacado</p>
          <h3 className="mb-4 text-2xl font-bold text-foreground">
            <a
              href={liveUrl || githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              {title}
            </a>
          </h3>
          <div className="mb-4 rounded-md bg-card p-6 shadow-xl">
            <p className="text-muted-foreground">{description}</p>
          </div>
          <ul className="mb-4 flex flex-wrap gap-3 font-mono text-sm text-muted-foreground md:justify-end">
            {technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="flex gap-4 md:justify-end">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground transition-colors hover:text-primary"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground transition-colors hover:text-primary"
                aria-label="Ver sitio"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group flex h-full flex-col rounded-md bg-card p-6 transition-all hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <div className="text-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-10 w-10"
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <div className="flex gap-4">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Ver sitio"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground transition-colors group-hover:text-primary">{title}</h3>
      <p className="mb-4 flex-1 text-sm text-muted-foreground">{description}</p>
      <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
        {technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </div>
  )
}
