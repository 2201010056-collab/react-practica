const skills = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "GraphQL",
]

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mb-12 flex items-center gap-4">
        <h2 className="text-2xl font-bold text-foreground">
          <span className="mr-2 font-mono text-primary">01.</span>
          Sobre mí
        </h2>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid gap-12 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
          <p className="leading-relaxed text-muted-foreground">
            Soy desarrollador web full stack con pasión por crear soluciones digitales funcionales, eficientes y centradas en el usuario. Disfruto transformar ideas en aplicaciones reales, combinando un enfoque sólido en la lógica del backend con interfaces limpias y usables en el frontend.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Actualmente curso la carrera de <span className="text-primary">Ingeniería de Sistemas,</span>{" "}
            lo que me permite complementar mi experiencia práctica con una base académica sólida en arquitectura de software, algoritmos y buenas prácticas de desarrollo.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Aquí hay algunas tecnologías con las que he estado trabajando recientemente:
          </p>

          <ul className="mt-4 grid grid-cols-2 gap-2">
            {skills.map((skill) => (
              <li key={skill} className="flex items-center gap-2 font-mono text-sm">
                <span className="text-primary">▹</span>
                <span className="text-muted-foreground">{skill}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-64 md:mx-0">
          <div className="group relative">
            <div className="relative z-10 overflow-hidden rounded-md">
              <img
                src="gato.avif"
                alt="Foto de perfil"
                className="w-full h-auto rounded-md"
              />
              <div className="absolute inset-0 rounded-md bg-primary/20 mix-blend-multiply transition-opacity group-hover:opacity-0" />
            </div>
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-md border-2 border-primary transition-all duration-300 group-hover:-bottom-4 group-hover:-right-4" />
          </div>
        </div>
      </div>
    </section>
  )
}
