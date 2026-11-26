import { Activity, Compass, Rocket } from "lucide-react";

const PHASES = [
  {
    step: "01",
    cadence: "Días 1–2",
    icon: Compass,
    title: "Diagnóstico operativo",
    description:
      "Levantamos tus reglas reales de gasto, catálogo, roles y aprobaciones para configurar CIGO, ASYS IA o una integración sin obligarte a cambiar la forma en que opera tu negocio.",
    deliverable: "Reglas de negocio y alcance validado",
  },
  {
    step: "02",
    cadence: "Días 3–5",
    icon: Rocket,
    title: "Configuración y despliegue",
    description:
      "Preparamos tu entorno privado en la nube, conectamos los canales de WhatsApp y realizamos sesiones prácticas de inducción para supervisores, choferes o asesores comerciales.",
    deliverable: "Entorno privado + canal WhatsApp activo",
  },
  {
    step: "03",
    cadence: "Operación continua",
    icon: Activity,
    title: "Control y métricas en vivo",
    description:
      "El equipo en campo o los clientes interactúan por WhatsApp mientras administración y gerencia auditan indicadores, comprobantes y pedidos en tiempo real con soporte directo en Perú.",
    deliverable: "Panel web auditable + soporte directo",
  },
] as const;

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="border-y border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading Split */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#0284C7]" />
              <span className="font-devorq-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0284C7]">
                Implementación
              </span>
            </div>
            <h2
              id="como-funciona-heading"
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1320] sm:text-4xl"
            >
              Puesta en marcha en tres fases, sin equipos de TI internos.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base lg:col-span-5">
            Nos encargamos de la infraestructura, conexión a WhatsApp y capacitación
            para que tu operación empiece a registrar datos confiables desde la
            primera semana.
          </p>
        </div>

        {/* 3-Column Contiguous Delivery Ledger */}
        <ol className="mt-12 grid divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PHASES.map((phase) => {
            const Icon = phase.icon;
            return (
              <li
                key={phase.step}
                className="flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-devorq-mono text-sm font-semibold text-[#0284C7]">
                        {phase.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-px bg-slate-200"
                      />
                      <span className="font-devorq-mono text-[11px] font-medium text-slate-500">
                        {phase.cadence}
                      </span>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B1320]">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-[#0B1320]">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {phase.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-4">
                  <span className="font-devorq-mono block text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Entregable
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-[#0B1320]">
                    {phase.deliverable}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
