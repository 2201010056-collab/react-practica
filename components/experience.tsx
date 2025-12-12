import { useState } from "react"

const experiences = [
{
  company: "Proyecto Personal — Universidad",
  role: "Full Stack Developer",
  period: "2025",
  description: [
    "Desarrollé una aplicación de gestión de tareas utilizando React, Node.js y MongoDB",
    "Implementé autenticación con JWT y rutas protegidas para mejorar la seguridad del proyecto",
    "Diseñé una interfaz responsive con componentes reutilizables en React"
  ],
},

{
  company: "Proyecto Académico — Universidad",
  role: "Frontend Developer",
  period: "2025",
  description: [
    "Construí un dashboard interactivo usando React con hooks, context y gráficos dinámicos",
    "Consumí una API creada en Node.js conectada a MongoDB Atlas para mostrar datos en tiempo real",
    "Optimicé el rendimiento del frontend aplicando lazy loading y memoización"
  ],
},

{
  company: "Proyecto Colaborativo — Universidad",
  role: "Full Stack Developer",
  period: "2025",
  description: [
    "Desarrollé junto a un equipo un e-commerce básico con React, Node.js y MongoDB",
    "Implementé funcionalidades clave: carrito de compras, filtros y gestión de productos",
    "Trabajé con Git utilizando ramas y pull requests para mantener un flujo de trabajo limpio"
  ],
},
]

export function Experience() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="experience" className="py-24">
      <div className="mb-12 flex items-center gap-4">
        <h2 className="text-2xl font-bold text-foreground">
          <span className="mr-2 font-mono text-primary">02.</span>
          Experiencia
        </h2>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:gap-8">
        <div className="flex overflow-x-auto border-b border-border md:flex-col md:border-b-0 md:border-l">
          {experiences.map((exp, index) => (
            <button
              key={exp.company}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`whitespace-nowrap px-5 py-3 text-left font-mono text-sm transition-all md:border-l-2 md:border-b-0 ${
                activeTab === index
                  ? "border-b-2 border-primary bg-secondary/50 text-primary md:border-l-2"
                  : "border-b-2 border-transparent text-muted-foreground hover:bg-secondary/30 hover:text-primary md:border-l-2"
              }`}
            >
              {exp.company}
            </button>
          ))}
        </div>

        <div className="min-h-[300px] py-2">
          <h3 className="mb-1 text-xl font-medium text-foreground">
            {experiences[activeTab].role} <span className="text-primary">@ {experiences[activeTab].company}</span>
          </h3>
          <p className="mb-6 font-mono text-sm text-muted-foreground">{experiences[activeTab].period}</p>
          <ul className="space-y-4">
            {experiences[activeTab].description.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1.5 text-primary">▹</span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
