"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "¿Qué soluciones ofrece actualmente Devorq Systems?",
    a: "Operamos dos plataformas principales: CIGO (control operativo de flotas, combustible, viáticos y validación contable SUNAT vía WhatsApp) y ASYS IA (agente conversacional 24/7 para ventas, pedidos y reservas por WhatsApp). También desarrollamos integraciones ERP y portales B2B a medida.",
  },
  {
    q: "¿Cómo se adapta cada plataforma a los procesos de mi empresa?",
    a: "Realizamos un diagnóstico inicial para configurar reglas operativas, categorías de gasto o catálogo comercial, roles de usuario, aprobaciones y formatos de reporte alineados a la estructura real de tu empresa.",
  },
  {
    q: "¿Necesito contar con un equipo de TI o instalar aplicaciones complejas?",
    a: "No. Ambas plataformas operan en la nube sobre WhatsApp y una consola web accesible desde cualquier navegador. Nuestro equipo se encarga de la configuración inicial, infraestructura y acompañamiento en el lanzamiento.",
  },
  {
    q: "¿Cómo protegen la privacidad y confidencialidad de nuestra información?",
    a: "De conformidad con la Ley N° 29733 (Ley de Protección de Datos Personales del Perú), cada organización opera en un entorno privado independiente con roles diferenciados y acceso restringido. La titularidad de los datos pertenece exclusivamente a tu empresa.",
  },
  {
    q: "¿Qué acompañamiento recibimos después del lanzamiento?",
    a: "Brindamos soporte técnico directo desde el Perú por WhatsApp y correo electrónico, junto con sesiones virtuales de seguimiento para asegurar la adopción de tu equipo y ajustar reglas conforme crece tu operación.",
  },
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#0284C7]" />
              <span className="font-devorq-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0284C7]">
                Preguntas frecuentes
              </span>
            </div>
            <h2
              id="faq-heading"
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1320] sm:text-4xl"
            >
              Lo esencial antes de iniciar un piloto.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Si tu empresa tiene requerimientos tributarios, de integración ERP o
              múltiples sedes, revisamos tu caso directamente con ingeniería.
            </p>
            <div className="mt-6">
              <Link
                href="#contacto"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] transition-colors hover:text-[#0369A1]"
              >
                <span>Hacer una consulta específica</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Accessible Hairline Accordion */}
          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `devorq-faq-panel-${idx}`;
              const buttonId = `devorq-faq-btn-${idx}`;

              return (
                <div key={faq.q}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors"
                    >
                      <span
                        className={`text-base font-semibold leading-snug transition-colors ${
                          isOpen
                            ? "text-[#0284C7]"
                            : "text-[#0B1320] hover:text-[#0284C7]"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isOpen
                            ? "border-[#0284C7]/30 bg-sky-50 text-[#0284C7]"
                            : "border-slate-200 bg-white text-slate-500"
                        }`}
                      >
                        <ChevronDown
                          size={15}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-600">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
