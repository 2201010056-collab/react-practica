import { ProjectCard } from "./project-card"

const featuredProjects = [
  {
    title: "Panel de Control con Login Google",
    description:
      "Sistema de autenticación robusto con Google OAuth 2.0, panel de control completo para usuarios autenticados, gestión de sesiones seguras y perfil de usuario con datos sincronizados. Incluye protección contra CSRF y manejo de tokens JWT.",
    image: "login.png",
    technologies: ["React", "TypeScript", "Google OAuth", "JWT", "Tailwind CSS"],
    githubUrl: "https://dashboard.gamer.gd/dist/login.php",
    liveUrl: "https://dashboard.gamer.gd/dist/login.php",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mb-12 flex items-center gap-4">
        <h2 className="text-2xl font-bold text-foreground">
          <span className="mr-2 font-mono text-primary">03.</span>
          Proyectos
        </h2>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="mb-24 space-y-24">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} {...project} featured />
        ))}
      </div>
    </section>
  )
}
