import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col justify-center pb-20 pt-32">
      <div className="max-w-3xl">
        <p className="mb-4 font-mono text-sm text-primary">Hola, mi nombre es</p>
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-7xl">GERMAN CASANI.</h1>
        <h2 className="mb-6 text-3xl font-bold text-muted-foreground md:text-5xl">Construyo experiencias digitales.</h2>
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Soy un desarrollador full stack especializado en crear experiencias digitales
          excepcionales. Actualmente enfocado en construir productos accesibles y centrados en el usuario.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md border border-primary bg-transparent px-6 py-3 text-sm font-medium text-primary transition-all hover:bg-primary/10"
          >
            Ver proyectos
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
        <a href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </a>
      </div>
    </section>
  )
}
