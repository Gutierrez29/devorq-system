"use client";

import { useId, useState } from "react";
import {
  Blocks,
  Bot,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Truck,
} from "lucide-react";

type ProductInterest = "cigo" | "asys" | "ambos";

const EMAIL_ADDRESS = "contacto@devorq.com";

const PRODUCT_OPTIONS: Array<{
  id: ProductInterest;
  label: string;
  sublabel: string;
  icon: typeof Truck;
  activeClass: string;
}> = [
  {
    id: "cigo",
    label: "CIGO Flotas",
    sublabel: "Combustible y viáticos",
    icon: Truck,
    activeClass: "border-[#0D9488] bg-teal-50/70 text-[#0F766E]",
  },
  {
    id: "asys",
    label: "ASYS IA",
    sublabel: "Ventas WhatsApp 24/7",
    icon: Bot,
    activeClass: "border-[#6D28D9] bg-violet-50/70 text-[#5B21B6]",
  },
  {
    id: "ambos",
    label: "A medida / Ambas",
    sublabel: "Integración y ERP",
    icon: Blocks,
    activeClass: "border-[#0284C7] bg-sky-50/70 text-[#0369A1]",
  },
];

export default function Waitlist() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState<ProductInterest>("cigo");
  const [note, setNote] = useState("");

  const nameId = useId();
  const companyId = useId();
  const phoneId = useId();
  const noteId = useId();

  const getProductLabel = () => {
    if (product === "cigo") {
      return "CIGO (Control de Flotas, Combustible y Viáticos)";
    }
    if (product === "asys") {
      return "ASYS IA (Agente de Ventas y Atención 24/7 por WhatsApp)";
    }
    return "Ecosistema Devorq (CIGO / ASYS IA / Solución a Medida)";
  };

  const buildMessage = () => {
    const lines = [
      "Hola Devorq Systems, deseo coordinar una demostración:",
      name ? `- Nombre: ${name}` : null,
      company ? `- Empresa: ${company}` : null,
      phone ? `- WhatsApp de contacto: ${phone}` : null,
      `- Solución de interés: ${getProductLabel()}`,
      note ? `- Detalle del requerimiento: ${note}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(buildMessage());
    window.open(
      `https://wa.me/51929222980?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleGmailSubmit = () => {
    const subject = encodeURIComponent(
      `Solicitud de Demostración - ${company || name || "Devorq Systems"}`
    );
    const body = encodeURIComponent(buildMessage());
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyEmail = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignorar fallo de portapapeles
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Direct Attention Dossier */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#0284C7]" />
              <span className="font-devorq-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0284C7]">
                Contacto y pilotos B2B
              </span>
            </div>

            <h2
              id="contacto-heading"
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1320] sm:text-4xl"
            >
              Hablemos sobre tu operación.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Cuéntanos qué proceso deseas ordenar con CIGO, ASYS IA o una
              integración a medida y coordinamos una demostración práctica de 15
              minutos con tu equipo.
            </p>

            {/* Direct Channels Box */}
            <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <div className="flex items-start gap-3 p-4">
                <Phone
                  size={16}
                  className="mt-0.5 shrink-0 text-[#0284C7]"
                  aria-hidden="true"
                />
                <div className="text-xs">
                  <div className="font-semibold text-[#0B1320]">
                    Atención directa (Perú)
                  </div>
                  <div className="font-devorq-mono mt-1 space-y-0.5 text-slate-600">
                    <div>+51 929 222 980</div>
                    <div>+51 935 351 768</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0284C7]"
                    aria-hidden="true"
                  />
                  <div className="text-xs min-w-0">
                    <div className="font-semibold text-[#0B1320]">
                      Correo corporativo
                    </div>
                    <div className="font-devorq-mono mt-0.5 truncate text-slate-600">
                      {EMAIL_ADDRESS}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                >
                  {copied ? (
                    <>
                      <Check
                        size={13}
                        className="text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-2 text-xs text-slate-600">
              <p className="font-devorq-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Qué revisamos en la sesión
              </p>
              <ul className="space-y-1.5">
                {[
                  "Flujo en vivo desde WhatsApp hasta la consola gerencial.",
                  "Evaluación de reglas de tu empresa y tiempo de despliegue.",
                  "Cotización transparente en soles con factura electrónica.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check
                      size={14}
                      className="mt-0.5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-xs font-semibold text-[#0B1320]"
                  >
                    Tu nombre y cargo *
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    placeholder="Ej. Carlos Silva (Operaciones)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1320] placeholder:text-slate-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor={companyId}
                    className="block text-xs font-semibold text-[#0B1320]"
                  >
                    Empresa / rubro *
                  </label>
                  <input
                    id={companyId}
                    type="text"
                    required
                    placeholder="Ej. Inversiones del Norte S.A.C."
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1320] placeholder:text-slate-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={phoneId}
                  className="block text-xs font-semibold text-[#0B1320]"
                >
                  Teléfono / WhatsApp *
                </label>
                <input
                  id={phoneId}
                  type="tel"
                  required
                  placeholder="+51 987 654 321"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="font-devorq-mono mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1320] placeholder:font-sans placeholder:text-slate-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                />
              </div>

              <fieldset>
                <legend className="block text-xs font-semibold text-[#0B1320]">
                  Solución de interés
                </legend>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                  {PRODUCT_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const selected = product === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setProduct(opt.id)}
                        className={`flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-colors ${
                          selected
                            ? opt.activeClass
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                        <span className="mt-2 text-xs font-bold leading-tight">
                          {opt.label}
                        </span>
                        <span className="mt-0.5 text-[11px] opacity-80">
                          {opt.sublabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor={noteId}
                  className="block text-xs font-semibold text-[#0B1320]"
                >
                  Detalle del requerimiento (opcional)
                </label>
                <textarea
                  id={noteId}
                  rows={3}
                  placeholder="Cuéntanos brevemente cuántas unidades manejas, tu volumen de atención por WhatsApp o qué proceso deseas automatizar..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 transition-colors focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Solicitar demo por WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleGmailSubmit}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Enviar por correo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
