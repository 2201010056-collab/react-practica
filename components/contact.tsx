import { Mail, ArrowUpRight, User, Phone } from "lucide-react"
import { useState } from "react"

export function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    numero: "",
    mensaje: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Formulario enviado:", formData)
    setFormData({ nombre: "", correo: "", numero: "", mensaje: "" })
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12 text-center">
          <p className="mb-4 font-mono text-primary">04. ¿Qué sigue?</p>
          <h2 className="mb-6 text-4xl font-bold text-foreground md:text-5xl">Ponte en contacto</h2>
          <p className="mb-10 text-lg text-muted-foreground">
            Actualmente estoy buscando nuevas oportunidades. Ya sea que tengas una pregunta o simplemente quieras saludar,
            haré todo lo posible por responderte.
          </p>
        </div>

        <div className="mb-12 rounded-lg border border-border bg-card/50 p-8 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nombre" className="mb-2 flex items-center gap-2 font-mono text-sm text-primary">
                <User className="h-4 w-4" />
                Nombre
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Tu nombre completo"
                required
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div>
              <label htmlFor="correo" className="mb-2 flex items-center gap-2 font-mono text-sm text-primary">
                <Mail className="h-4 w-4" />
                Correo Electrónico
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div>
              <label htmlFor="numero" className="mb-2 flex items-center gap-2 font-mono text-sm text-primary">
                <Phone className="h-4 w-4" />
                Número de Teléfono
              </label>
              <input
                type="tel"
                id="numero"
                name="numero"
                value={formData.numero}
                onChange={handleChange}
                placeholder="+51 000-000-000"
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div>
              <label htmlFor="mensaje" className="mb-2 block font-mono text-sm text-primary">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto o pregunta..."
                required
                rows={4}
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <button
              type="submit"
              className="group w-full rounded-md bg-primary px-8 py-3 font-mono text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              <span className="inline-flex items-center gap-2">
                Enviar Mensaje
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </button>
          </form>
        </div>

        <div className="text-center">
          <p className="mb-4 text-sm text-muted-foreground">O contáctame directamente:</p>
          <a
            href="mailto:tu@email.com"
            className="inline-flex items-center gap-2 rounded-md border border-primary px-6 py-2 font-mono text-sm text-primary transition-all hover:bg-primary/10"
          >
            <Mail className="h-4 w-4" />
            2201010056@undc.edu.pe
          </a>
        </div>
      </div>

      <footer className="mt-32 border-t border-border pt-8 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          Diseñado y construido por{" "}
          <a href="https://github.com/2201010056-collab?tab=repositories" className="text-primary hover:underline">
            GERMAN CASANI
          </a>
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">© 2025 Todos los derechos reservados</p>
      </footer>
    </section>
  )
}
