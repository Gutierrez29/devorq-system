import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

const PRINCIPLES = [
  {
    icon: Zap,
    title: "Diseñado para la operación real",
    description:
      "Cada pantalla nace de flujos reales en grifos, almacenes y mostradores. Eliminamos formularios innecesarios para que campo reporte por WhatsApp y gerencia audite con claridad.",
    specs: [
      "Flujos nativos en WhatsApp",
      "OCR e IA aplicada a documentos",
      "Panel web claro para gerencia",
    ],
  },
  {
    icon: Headphones,
    title: "Implementación y soporte directo en Perú",
    description:
      "No entregamos una licencia vacía. Adaptamos categorías, catálogos y permisos a tu estructura, capacitamos a tus usuarios clave y acompañamos la operación desde Perú.",
    specs: [
      "Configuración a tus reglas",
      "Inducción por rol operativo",
      "Atención directa por WhatsApp",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Aislamiento multi-tenant y Ley N° 29733",
    description:
      "Cada empresa opera en un entorno privado independiente en la nube, con permisos granulares por módulo, bitácoras inmutables de auditoría y resguardo conforme a la normativa peruana.",
    specs: [
      "Datos exclusivos por empresa",
      "Control de acceso por roles",
      "Respaldo y trazabilidad continua",
    ],
  },
  {
    icon: Layers,
    title: "Equipo producto, no una agencia temporal",
    description:
      "Construimos, mantenemos y evolucionamos nuestra propia tecnología. Cuando cambia una regla de SUNAT o un requisito de bancarización, la plataforma se actualiza contigo.",
    specs: [
      "Actualizaciones tributarias SUNAT",
      "Arquitectura propia escalable",
      "Hoja de ruta alineada a clientes",
    ],
  },
] as const;

export default function WhyDevor() {
  return (
    <section
      id="por-que-devor"
      aria-labelledby="por-que-devor-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric 4 / 8 Editorial Split */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#0284C7]" />
              <span className="font-devorq-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0284C7]">
                Por qué Devorq
              </span>
            </div>
            <h2
              id="por-que-devor-heading"
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1320] sm:text-4xl"
            >
              Principios que respaldan cada sistema en producción.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Construimos software B2B pensado para durar años en operación
              diaria, con criterio contable, operativo y de seguridad desde el
              primer día.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="grid gap-4 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-start gap-3 sm:col-span-5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0284C7]">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-[#0B1320] sm:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <ul className="mt-3.5 flex flex-wrap gap-2">
                      {item.specs.map((spec) => (
                        <li
                          key={spec}
                          className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Blueprint Navy Closing Authority Band */}
        <div className="relative mt-16 overflow-hidden rounded-2xl border border-slate-400/20 bg-[#071426] px-6 py-9 text-white sm:mt-20 sm:px-10 sm:py-11">
          <div
            aria-hidden="true"
            className="devorq-blueprint-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(90deg,transparent,black_35%,black_65%,transparent)]"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="font-devorq-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#38BDF8]">
                Evaluación sin compromiso
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                ¿Tienes un cuello de botella operativo en mente?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Muéstranos cómo trabajas hoy y en 15 minutos te mostramos cómo
                automatizarlo con CIGO, ASYS IA o una solución a medida.
              </p>
            </div>

            <Link
              href="#contacto"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#071426] transition-colors hover:bg-slate-100"
            >
              <span>Conversemos</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
