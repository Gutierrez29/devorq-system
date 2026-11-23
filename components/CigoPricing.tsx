"use client";

import { useState } from "react";
import { ArrowRight, Check, Headphones, Minus, Plus } from "lucide-react";

const REGISTER_URL = "https://cigo.devorq.com/registro";

export type BillingFrequency = "mensual" | "semestral" | "anual";
export type PlanId = "micro" | "flota" | "corporativo";

interface PlanMeta {
  id: PlanId;
  name: string;
  rangeLabel: string;
  defaultCupos: number;
  isRecommended?: boolean;
  supportLevel: string;
  ctaLabel: string;
  ctaType: "register" | "whatsapp";
}

const PLAN_META: PlanMeta[] = [
  {
    id: "micro",
    name: "Plan Micro",
    rangeLabel: "1 a 4 cupos",
    defaultCupos: 3,
    supportLevel: "100% Autoservicio (tutoriales en video + ticket asíncrono)",
    ctaLabel: "Probar 7 días gratis",
    ctaType: "register",
  },
  {
    id: "flota",
    name: "Plan Flota",
    rangeLabel: "5 a 50 cupos",
    defaultCupos: 15,
    isRecommended: true,
    supportLevel:
      "Autoservicio + WhatsApp de soporte para 1 administrador (horario de oficina)",
    ctaLabel: "Probar 7 días gratis",
    ctaType: "register",
  },
  {
    id: "corporativo",
    name: "Plan Corporativo",
    rangeLabel: "Más de 50 cupos",
    defaultCupos: 60,
    supportLevel: "Onboarding guiado remoto + canal dedicado para jefe de flota",
    ctaLabel: "Solicitar cotización",
    ctaType: "whatsapp",
  },
];

const FLEET_PRESETS = [
  { cupos: 3, label: "3" },
  { cupos: 10, label: "10" },
  { cupos: 25, label: "25" },
  { cupos: 60, label: "60" },
] as const;

const INCLUDED_ITEMS = [
  "Conductores ilimitados por WhatsApp (sin apps)",
  "Validación SUNAT en vivo y Bancarización Ley 28194",
  "OCR de comprobantes, odómetros y rendimiento real (Diésel, GNV y GNL)",
  "Exportación Excel, Liquidaciones, SIRE 8.4 y ZIP",
  "Cupo rotativo prepago: rota placas en taller sin costo extra",
  "Factura electrónica Perú (+18% IGV desglosado)",
];

function clampCupos(value: number): number {
  return Math.max(1, Math.min(500, Math.round(value)));
}

export default function CigoPricing() {
  const [frequency, setFrequency] = useState<BillingFrequency>("anual");
  const [cupos, setCupos] = useState<number>(15);
  const [cuposInput, setCuposInput] = useState<string>("15");

  const activePlanId: PlanId =
    cupos <= 4 ? "micro" : cupos <= 50 ? "flota" : "corporativo";

  const updateCupos = (nextValue: number) => {
    const safe = clampCupos(nextValue);
    setCupos(safe);
    setCuposInput(String(safe));
  };

  const handleSelectPlan = (planId: PlanId) => {
    const target = PLAN_META.find((p) => p.id === planId);
    if (!target) return;
    if (planId === "micro" && cupos > 4) {
      updateCupos(target.defaultCupos);
    } else if (planId === "flota" && (cupos < 5 || cupos > 50)) {
      updateCupos(target.defaultCupos);
    } else if (planId === "corporativo" && cupos <= 50) {
      updateCupos(target.defaultCupos);
    }
  };

  // Cálculo en vivo para la calculadora horizontal según frecuencia global
  let calcMonthlyRate = 0;
  let calcPeriodText = "";
  let calcSavingsText = "";
  let quoteModalityLabel = "";

  if (activePlanId === "micro") {
    if (frequency === "anual") {
      calcMonthlyRate = 85;
      calcPeriodText = "Facturado S/ 1,020 + IGV al año";
      calcSavingsText = "Ahorras S/ 180 al año (15% dto.)";
      quoteModalityLabel = "Pago Anual (S/ 85/mes)";
    } else {
      calcMonthlyRate = 100;
      calcPeriodText = "Facturado S/ 300 + IGV cada 3 meses";
      calcSavingsText = "Pago mínimo trimestral (tarifa plana 1 a 4 camiones)";
      quoteModalityLabel = "Pago Trimestral (S/ 100/mes)";
    }
  } else if (activePlanId === "flota") {
    if (frequency === "mensual") {
      calcMonthlyRate = cupos * 25;
      calcPeriodText = `S/ ${(cupos * 25).toLocaleString("es-PE")} + IGV al mes`;
      calcSavingsText = "Facturación mensual flexible sin permanencia";
      quoteModalityLabel = "Tarifa Mensual (S/ 25/cupo/mes)";
    } else if (frequency === "semestral") {
      calcMonthlyRate = cupos * 23;
      calcPeriodText = `Facturado S/ ${(cupos * 138).toLocaleString("es-PE")} + IGV al semestre`;
      calcSavingsText = `Ahorras S/ ${(cupos * 12).toLocaleString("es-PE")} al semestre (S/ 2/cupo/mes · 8% dto.)`;
      quoteModalityLabel = "Pago Semestral (S/ 23/cupo/mes · -8%)";
    } else {
      calcMonthlyRate = cupos * 21;
      calcPeriodText = `Facturado S/ ${(cupos * 252).toLocaleString("es-PE")} + IGV al año`;
      calcSavingsText = `Ahorras S/ ${(cupos * 48).toLocaleString("es-PE")} al año (S/ 4/cupo/mes · 16% dto.)`;
      quoteModalityLabel = "Pago Anual (S/ 21/cupo/mes · -16%)";
    }
  } else {
    calcMonthlyRate = 0;
    calcPeriodText = "Semestral o Anual adelantado";
    calcSavingsText = "Tarifa preferencial por volumen a medida";
    quoteModalityLabel = "Tarifa Preferencial Corporativa (A medida)";
  }

  const wspQuoteUrl = `https://wa.me/51929222980?text=${encodeURIComponent(
    `Hola Devorq, quiero cotizar CIGO para mi flota de ${cupos} ${
      cupos === 1 ? "cupo" : "cupos"
    } (${
      activePlanId === "corporativo"
        ? "Plan Corporativo +50 unidades"
        : activePlanId === "flota"
        ? `Plan Flota · ${quoteModalityLabel}`
        : `Plan Micro · ${quoteModalityLabel}`
    }) y coordinar una demostración de 15 minutos.`
  )}`;

  const wspCorporateUrl = `https://wa.me/51929222980?text=${encodeURIComponent(
    `Hola Devorq, quiero cotizar el Plan Corporativo de CIGO para mi flota de más de 50 cupos (actualmente ${Math.max(
      51,
      cupos
    )} unidades) y coordinar una demostración de 15 minutos.`
  )}`;

  return (
    <section id="planes" className="py-12 sm:py-14 px-5 sm:px-8 bg-[#0B1320] text-white">
      <div className="max-w-[1240px] mx-auto">
        {/* Header con Switch Global de Frecuencia */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-5 border-b border-[#1E2D45]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white leading-tight">
              Precios transparentes y redondos por cupo
            </h2>
            <p className="text-sm text-[#CBD5E1] mt-1.5">
              Tarifas netas en Soles (+18% IGV deducible). 7 días de prueba gratis para hasta 5 camiones sin tarjeta.
            </p>
          </div>

          {/* Toggle Global de Frecuencia */}
          <div
            role="group"
            aria-label="Modalidad de facturación"
            className="inline-flex items-center self-start lg:self-auto bg-[#111C2F] border border-[#24344D] p-1 rounded-xl shrink-0"
          >
            <button
              type="button"
              onClick={() => setFrequency("mensual")}
              aria-pressed={frequency === "mensual"}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                frequency === "mensual"
                  ? "bg-white text-[#0B1320] font-bold"
                  : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setFrequency("semestral")}
              aria-pressed={frequency === "semestral"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                frequency === "semestral"
                  ? "bg-[#14B8A6] text-[#0B1320]"
                  : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              <span>Semestral</span>
              <span
                className={`font-cigo-mono text-[10px] px-1 py-0.2 rounded ${
                  frequency === "semestral"
                    ? "bg-[#0B1320]/15 text-[#0B1320]"
                    : "bg-[#14B8A6]/20 text-[#2DD4BF]"
                }`}
              >
                -8%
              </span>
            </button>
            <button
              type="button"
              onClick={() => setFrequency("anual")}
              aria-pressed={frequency === "anual"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                frequency === "anual"
                  ? "bg-[#14B8A6] text-[#0B1320]"
                  : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              <span>Anual</span>
              <span
                className={`font-cigo-mono text-[10px] px-1 py-0.2 rounded ${
                  frequency === "anual"
                    ? "bg-[#0B1320]/15 text-[#0B1320]"
                    : "bg-[#14B8A6]/20 text-[#2DD4BF]"
                }`}
              >
                -16%
              </span>
            </button>
          </div>
        </div>

        {/* Simulador Horizontal de Flota */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center rounded-xl bg-[#111C2F] border border-[#24344D] px-4 py-3.5 sm:px-5 mb-5">
          {/* Columna Izquierda: Selector de Cupos */}
          <div className="lg:col-span-6 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="cigo-cupos-input"
                className="text-xs sm:text-sm font-semibold text-white"
              >
                ¿Cuántos cupos (camiones) operas?
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex items-center gap-1"
                  role="group"
                  aria-label="Accesos rápidos de flota"
                >
                  {FLEET_PRESETS.map((preset) => {
                    const isExact = cupos === preset.cupos;
                    return (
                      <button
                        key={preset.cupos}
                        type="button"
                        onClick={() => updateCupos(preset.cupos)}
                        aria-pressed={isExact}
                        className={`font-cigo-mono text-[11px] font-semibold px-2 py-1 rounded border transition-colors cursor-pointer ${
                          isExact
                            ? "bg-[#14B8A6]/20 border-[#14B8A6] text-[#5EEAD4]"
                            : "bg-[#0B1320] border-[#24344D] text-[#94A3B8] hover:text-white hover:border-[#3A5174]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <div className="inline-flex items-center border border-[#2C3E5A] rounded-lg overflow-hidden bg-[#0B1320]">
                  <button
                    type="button"
                    aria-label="Reducir cupos"
                    onClick={() => updateCupos(cupos - 1)}
                    className="w-7 h-7 flex items-center justify-center text-[#CBD5E1] hover:bg-[#17253D] cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                  </button>
                  <input
                    id="cigo-cupos-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={500}
                    value={cuposInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setCuposInput(raw);
                      const parsed = Number.parseInt(raw, 10);
                      if (!Number.isNaN(parsed) && parsed >= 1) {
                        setCupos(clampCupos(parsed));
                      }
                    }}
                    onBlur={() => setCuposInput(String(cupos))}
                    aria-label="Cantidad de cupos o camiones"
                    className="cigo-number-input w-12 h-7 bg-transparent text-center font-cigo-mono text-sm font-bold text-[#2DD4BF] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Aumentar cupos"
                    onClick={() => updateCupos(cupos + 1)}
                    className="w-7 h-7 flex items-center justify-center text-[#CBD5E1] hover:bg-[#17253D] cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                id="cigo-fleet-range"
                aria-label="Deslizador de cupos de flota"
                type="range"
                min={1}
                max={80}
                step={1}
                value={Math.min(80, cupos)}
                onChange={(e) => updateCupos(Number(e.target.value) || 1)}
                className="w-full h-1.5 cursor-pointer cigo-range"
              />
            </div>

            <div className="flex items-center justify-between font-cigo-mono text-[10px] text-[#94A3B8]">
              <span>1–4 Micro</span>
              <span>5–50 Flota</span>
              <span>51+ Corporativo</span>
            </div>
          </div>

          {/* Columna Derecha: Resultado Instantáneo de Cálculo */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#1E2D45] lg:pl-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-cigo-mono text-[11px] font-bold text-[#0B1320] bg-[#14B8A6] px-2 py-0.5 rounded">
                  {activePlanId === "micro"
                    ? "Plan Micro (1–4)"
                    : activePlanId === "flota"
                    ? "Plan Flota (5–50)"
                    : "Plan Corporativo (+50)"}
                </span>
                <span className="font-cigo-mono text-xs text-[#94A3B8]">
                  {cupos} {cupos === 1 ? "cupo" : "cupos"}
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2">
                {activePlanId === "corporativo" ? (
                  <span className="font-cigo-display text-xl sm:text-2xl font-bold text-white whitespace-nowrap">
                    A medida
                  </span>
                ) : (
                  <>
                    <span className="font-cigo-mono text-xl sm:text-2xl font-bold text-white whitespace-nowrap">
                      S/ {calcMonthlyRate.toLocaleString("es-PE")}
                    </span>
                    <span className="text-xs text-[#94A3B8] whitespace-nowrap">
                      + IGV / mes {activePlanId === "micro" ? "(tarifa fija)" : `(S/ ${frequency === "mensual" ? "25" : frequency === "semestral" ? "23" : "21"}/cupo)`}
                    </span>
                  </>
                )}
              </div>

              <div className="font-cigo-mono text-[11px] text-[#5EEAD4] leading-snug">
                <span>{calcPeriodText}</span>{" "}
                <span className="text-[#CBD5E1]">· {calcSavingsText}</span>
              </div>
            </div>

            <a
              href={wspQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#162236] hover:bg-[#1E2E48] border border-[#2C3E5A] text-white text-xs font-bold whitespace-nowrap transition-colors shrink-0"
            >
              Cotizar {cupos} {cupos === 1 ? "cupo" : "cupos"}
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* 3 Tarjetas de Planes (5 elementos escaneables por tarjeta) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          {/* ================= TARJETA 1: PLAN MICRO ================= */}
          <article
            onClick={() => handleSelectPlan("micro")}
            className={`rounded-xl p-5 flex flex-col justify-between gap-5 border transition-colors cursor-pointer ${
              activePlanId === "micro"
                ? "bg-[#112236] border-[#14B8A6] shadow-[0_0_0_1px_rgba(20,184,166,0.35)]"
                : "bg-[#111C2F] border-[#1E2D45] hover:border-[#334B6B]"
            }`}
          >
            <div className="space-y-4">
              {/* 1. Nombre + Rango de Cupos */}
              <div>
                <h3 className="text-lg font-bold text-white tracking-[-0.015em] leading-tight">
                  Plan Micro
                </h3>
                <div className="font-cigo-mono text-xs font-semibold text-[#2DD4BF] mt-0.5">
                  1 a 4 cupos
                </div>
              </div>

              {/* 2. Precio grande + 3. Línea de facturación/ahorro */}
              <div className="pb-4 border-b border-[#1E2D45]">
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-cigo-mono text-[28px] xl:text-[32px] leading-tight font-extrabold text-white">
                    {frequency === "anual" ? "S/ 85" : "S/ 100"}
                  </span>
                  <span className="text-xs font-semibold text-[#94A3B8]">
                    + IGV / mes (fijo)
                  </span>
                </div>

                <div className="text-xs text-[#2DD4BF] font-medium mt-1">
                  {frequency === "anual"
                    ? "Facturado S/ 1,020 + IGV al año (Ahorras S/ 180 al año · 15% dto.)"
                    : frequency === "semestral"
                    ? "Facturado trimestralmente (S/ 300 + IGV cada 3 meses)"
                    : "Pago mínimo trimestral (Facturado S/ 300 + IGV cada 3 meses)"}
                </div>
              </div>

              {/* 4. Nivel de soporte */}
              <div className="text-xs">
                <div className="text-[#94A3B8] font-medium flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 text-[#14B8A6]" strokeWidth={2} />
                  <span>Nivel de soporte</span>
                </div>
                <div className="text-[13px] text-[#CBD5E1] leading-snug mt-1">
                  100% Autoservicio (tutoriales en video + ticket asíncrono)
                </div>
              </div>
            </div>

            {/* 5. Botón CTA */}
            <div>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors ${
                  activePlanId === "micro"
                    ? "bg-[#14B8A6] hover:bg-[#2DD4BF] text-[#0B1320]"
                    : "bg-[#162236] hover:bg-[#1E2E48] border border-[#2C3E5A] text-white"
                }`}
              >
                Probar 7 días gratis
                <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
              </a>
            </div>
          </article>

          {/* ================= TARJETA 2: PLAN FLOTA ================= */}
          <article
            onClick={() => handleSelectPlan("flota")}
            className={`rounded-xl p-5 flex flex-col justify-between gap-5 border transition-colors cursor-pointer ${
              activePlanId === "flota"
                ? "bg-[#112236] border-[#14B8A6] shadow-[0_0_0_1px_rgba(20,184,166,0.35)]"
                : "bg-[#111C2F] border-[#1E2D45] hover:border-[#334B6B]"
            }`}
          >
            <div className="space-y-4">
              {/* 1. Nombre + Rango de Cupos + Badge único discreto */}
              <div>
                <div className="inline-flex items-center gap-1 font-cigo-mono text-[10px] font-bold text-[#14B8A6] uppercase tracking-wider mb-0.5">
                  ★ Más elegido
                </div>
                <h3 className="text-lg font-bold text-white tracking-[-0.015em] leading-tight">
                  Plan Flota
                </h3>
                <div className="font-cigo-mono text-xs font-semibold text-[#2DD4BF] mt-0.5">
                  5 a 50 cupos
                </div>
              </div>

              {/* 2. Precio grande + 3. Línea de facturación/ahorro */}
              <div className="pb-4 border-b border-[#1E2D45]">
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-cigo-mono text-[28px] xl:text-[32px] leading-tight font-extrabold text-white">
                    {frequency === "mensual" ? "S/ 25" : frequency === "semestral" ? "S/ 23" : "S/ 21"}
                  </span>
                  <span className="text-xs font-semibold text-[#94A3B8]">
                    + IGV / cupo / mes
                  </span>
                </div>

                <div className="text-xs text-[#2DD4BF] font-medium mt-1">
                  {frequency === "mensual" && "Facturación mensual flexible por unidad activa"}
                  {frequency === "semestral" &&
                    "Facturado S/ 138 + IGV al semestre por cupo (Ahorras S/ 2/cupo/mes · 8% dto.)"}
                  {frequency === "anual" &&
                    "Facturado S/ 252 + IGV al año por cupo (Ahorras S/ 4/cupo/mes · 16% dto.)"}
                </div>
              </div>

              {/* 4. Nivel de soporte */}
              <div className="text-xs">
                <div className="text-[#94A3B8] font-medium flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 text-[#14B8A6]" strokeWidth={2} />
                  <span>Nivel de soporte</span>
                </div>
                <div className="text-[13px] text-[#CBD5E1] leading-snug mt-1">
                  Autoservicio + WhatsApp de soporte para 1 administrador (horario de oficina)
                </div>
              </div>
            </div>

            {/* 5. Botón CTA */}
            <div>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors ${
                  activePlanId === "flota"
                    ? "bg-[#14B8A6] hover:bg-[#2DD4BF] text-[#0B1320]"
                    : "bg-[#162236] hover:bg-[#1E2E48] border border-[#2C3E5A] text-white"
                }`}
              >
                Probar 7 días gratis
                <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
              </a>
            </div>
          </article>

          {/* ================= TARJETA 3: PLAN CORPORATIVO ================= */}
          <article
            onClick={() => handleSelectPlan("corporativo")}
            className={`rounded-xl p-5 flex flex-col justify-between gap-5 border transition-colors cursor-pointer ${
              activePlanId === "corporativo"
                ? "bg-[#112236] border-[#14B8A6] shadow-[0_0_0_1px_rgba(20,184,166,0.35)]"
                : "bg-[#111C2F] border-[#1E2D45] hover:border-[#334B6B]"
            }`}
          >
            <div className="space-y-4">
              {/* 1. Nombre + Rango de Cupos */}
              <div>
                <h3 className="text-lg font-bold text-white tracking-[-0.015em] leading-tight">
                  Plan Corporativo
                </h3>
                <div className="font-cigo-mono text-xs font-semibold text-[#2DD4BF] mt-0.5">
                  Más de 50 cupos
                </div>
              </div>

              {/* 2. Precio grande + 3. Línea de facturación/ahorro */}
              <div className="pb-4 border-b border-[#1E2D45]">
                <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="font-cigo-display text-[28px] xl:text-[32px] leading-tight font-extrabold text-white">
                    A medida
                  </span>
                  <span className="text-xs font-semibold text-[#94A3B8]">
                    según volumen de flota
                  </span>
                </div>

                <div className="text-xs text-[#2DD4BF] font-medium mt-1">
                  Tarifa preferencial por volumen · Semestral o Anual adelantado
                </div>
              </div>

              {/* 4. Nivel de soporte */}
              <div className="text-xs">
                <div className="text-[#94A3B8] font-medium flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 text-[#14B8A6]" strokeWidth={2} />
                  <span>Nivel de soporte</span>
                </div>
                <div className="text-[13px] text-[#CBD5E1] leading-snug mt-1">
                  Onboarding guiado remoto + canal dedicado para jefe de flota
                </div>
              </div>
            </div>

            {/* 5. Botón CTA */}
            <div>
              <a
                href={wspCorporateUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors ${
                  activePlanId === "corporativo"
                    ? "bg-[#14B8A6] hover:bg-[#2DD4BF] text-[#0B1320]"
                    : "bg-[#162236] hover:bg-[#1E2E48] border border-[#2C3E5A] text-white"
                }`}
              >
                Solicitar cotización
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </a>
            </div>
          </article>
        </div>

        {/* Características incluidas en todos los planes */}
        <div className="pt-3.5 border-t border-[#1E2D45]">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
            <span className="font-cigo-mono text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] shrink-0">
              Incluido en todos los planes:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-1.5 flex-1">
              {INCLUDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs text-[#CBD5E1]"
                >
                  <Check
                    className="w-3.5 h-3.5 text-[#14B8A6] shrink-0"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Aclaración tributaria legal */}
        <div className="pt-3 border-t border-[#1E2D45]/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#94A3B8]">
          <span>* Precios netos en Soles (PEN) antes de IGV. Factura Electrónica deducible (18% de IGV como crédito fiscal).</span>
          <span className="text-[#2DD4BF] font-medium">Sin costos de instalación ni cobros ocultos</span>
        </div>
      </div>
    </section>
  );
}
