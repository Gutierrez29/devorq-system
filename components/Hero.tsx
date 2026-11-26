import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DevorqArchitectureConsole from "@/components/DevorqArchitectureConsole";

const SPECS = [
  { value: "CIGO + ASYS", label: "Plataformas propias en producción" },
  { value: "WhatsApp + Web", label: "Adopción inmediata sin apps" },
  { value: "Multi-tenant", label: "Entorno privado por empresa" },
  { value: "Perú", label: "Ingeniería y soporte directo" },
] as const;

export default function Hero() {
  return (
    <section
      aria-labelledby="devorq-hero-heading"
      className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Subtle architectural blueprint hairline grid */}
      <div
        aria-hidden="true"
        className="devorq-blueprint-grid pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
      />
      {/* Restrained directional skylight behind console (no neon blob) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_72%_18%,rgba(56,189,248,0.11),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Left Column */}
          <div className="devorq-enter min-w-0 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#38BDF8]"
              />
              <span className="font-devorq-mono text-xs font-medium uppercase tracking-[0.14em] text-[#38BDF8]">
                Ingeniería de software B2B · Perú
              </span>
            </div>

            <h1
              id="devorq-hero-heading"
              className="mt-5 max-w-[16ch] text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              Software empresarial que opera donde ya trabaja tu equipo.
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-slate-300 sm:text-lg">
              Diseñamos plataformas conectadas a WhatsApp, inteligencia artificial y
              consolas web de control. Desde auditoría de flotas y SUNAT con{" "}
              <strong className="font-semibold text-white">CIGO</strong> hasta
              atención y ventas 24/7 con{" "}
              <strong className="font-semibold text-white">ASYS IA</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#productos"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
              >
                <span>Explorar plataformas</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-400/30 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#38BDF8]/60 hover:bg-white/[0.07]"
              >
                <span>Coordinar demostración</span>
              </Link>
            </div>

            {/* Specification ledger strip */}
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-400/15 pt-7 sm:grid-cols-4">
              {SPECS.map((spec) => (
                <div key={spec.value} className="space-y-1">
                  <dt className="font-devorq-display text-base font-bold tracking-[-0.02em] text-white sm:text-lg">
                    {spec.value}
                  </dt>
                  <dd className="text-xs leading-snug text-slate-400">
                    {spec.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Authored Interactive Architecture Console Right Column */}
          <div className="devorq-enter min-w-0 lg:col-span-5">
            <DevorqArchitectureConsole />
          </div>
        </div>
      </div>

      {/* Crisp bottom hairline transition into light editorial canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-slate-400/20"
      />
    </section>
  );
}
