"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Blocks,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  MessageSquare,
  Truck,
} from "lucide-react";

type ScenarioId = "cigo" | "asys" | "custom";

interface ArchitectureScenario {
  id: ScenarioId;
  tabLabel: string;
  accentHex: string;
  accentTextClass: string;
  accentBorderClass: string;
  accentBgClass: string;
  href: string;
  ctaLabel: string;
  latency: string;
  inputSource: string;
  inputPayload: string;
  inputMeta: string;
  engineSteps: string[];
  outputTitle: string;
  outputRows: Array<{ label: string; value: string; highlight?: boolean }>;
}

const SCENARIOS: ArchitectureScenario[] = [
  {
    id: "cigo",
    tabLabel: "CIGO Flotas",
    accentHex: "#2DD4BF",
    accentTextClass: "text-teal-300",
    accentBorderClass: "border-teal-400/35",
    accentBgClass: "bg-teal-400/10",
    href: "/cigo",
    ctaLabel: "Ver plataforma CIGO",
    latency: "1.8 s",
    inputSource: "WhatsApp Campo · Tracto V1A-892",
    inputPayload: "Foto factura Repsol + tablero 142,500 km",
    inputMeta: "Ruta Lima → Trujillo · Sin instalar apps",
    engineSteps: ["OCR Visión IA", "Consulta RUC/CPE SUNAT", "Cálculo Km/gal"],
    outputTitle: "Consola Gerencial y Cierre Contable",
    outputRows: [
      { label: "Comprobante", value: "F001-08421 · ACEPTADO", highlight: true },
      { label: "Importe", value: "S/ 1,420.00 (78.4 gal)" },
      { label: "Rendimiento", value: "3.84 km/gal · Óptimo", highlight: true },
      { label: "Entregable", value: "Excel + SIRE TXT 8.4 listo" },
    ],
  },
  {
    id: "asys",
    tabLabel: "ASYS IA",
    accentHex: "#A78BFA",
    accentTextClass: "text-violet-300",
    accentBorderClass: "border-violet-400/35",
    accentBgClass: "bg-violet-400/10",
    href: "/asys-ia",
    ctaLabel: "Ver agente ASYS IA",
    latency: "0.9 s",
    inputSource: "WhatsApp Comercial · Cliente 24/7",
    inputPayload: "“¿Tienen talla 41 disponible con envío hoy a Miraflores?”",
    inputMeta: "Atención inmediata sin intervención manual",
    engineSteps: ["Stock en tiempo real", "Voz de marca", "Registro de pedido"],
    outputTitle: "Pedido Cerrado y CRM Actualizado",
    outputRows: [
      { label: "Operación", value: "PED-4812 · CONFIRMADO", highlight: true },
      { label: "Monto", value: "S/ 240.00 · Link pagado" },
      { label: "Destino", value: "Miraflores · Despacho hoy" },
      { label: "Canal", value: "Escalable a asesor en 1 clic" },
    ],
  },
  {
    id: "custom",
    tabLabel: "A Medida",
    accentHex: "#38BDF8",
    accentTextClass: "text-sky-300",
    accentBorderClass: "border-sky-400/35",
    accentBgClass: "bg-sky-400/10",
    href: "#contacto",
    ctaLabel: "Evaluar proyecto",
    latency: "0.4 s",
    inputSource: "Bot Operativo / Webhook ERP",
    inputPayload: "Guía de despacho #GR-00418 validada en almacén",
    inputMeta: "Reglas de negocio propias de tu organización",
    engineSteps: ["API REST Segura", "Aislamiento Multi-tenant", "Auditoría WORM"],
    outputTitle: "Integración y Trazabilidad Privada",
    outputRows: [
      { label: "Destino", value: "ERP Corporativo · 200 OK", highlight: true },
      { label: "Bitácora", value: "Usuario, IP y firma guardada" },
      { label: "Privacidad", value: "Nube aislada · Ley 29733" },
      { label: "Soporte", value: "Equipo de ingeniería en Perú" },
    ],
  },
];

function getTabIcon(id: ScenarioId) {
  if (id === "cigo") return Truck;
  if (id === "asys") return Bot;
  return Blocks;
}

export default function DevorqArchitectureConsole() {
  const [activeId, setActiveId] = useState<ScenarioId>("cigo");
  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <div
      aria-label="Simulador interactivo de arquitectura Devorq"
      className="rounded-2xl border border-slate-400/20 bg-[#0D1F38]/95 text-slate-100 shadow-[0_24px_60px_rgba(2,8,20,0.45)]"
    >
      {/* Specification Header + Scenario Tabs */}
      <div className="border-b border-slate-400/15 px-4 py-3.5 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-devorq-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
            DEVORQ // FLUJO OPERATIVO
          </span>
          <span className="font-devorq-mono text-[11px] text-slate-400">
            Latencia:{" "}
            <strong className={current.accentTextClass}>
              {current.latency}
            </strong>
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Seleccionar arquitectura por solución"
          className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-[#071426] p-1 border border-slate-400/15"
        >
          {SCENARIOS.map((item) => {
            const Icon = getTabIcon(item.id);
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? "bg-[#132A4A] text-white ring-1 ring-slate-400/25"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon
                  size={13}
                  strokeWidth={2}
                  aria-hidden="true"
                  className={selected ? item.accentTextClass : ""}
                />
                <span className="truncate">{item.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Layer Live Pipeline */}
      <div key={current.id} className="devorq-swap p-4 sm:p-5">
        {/* Layer 1: Field / Channel Input */}
        <div className="rounded-xl border border-slate-400/15 bg-[#071426]/80 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <MessageSquare
                size={14}
                strokeWidth={1.85}
                className={current.accentTextClass}
                aria-hidden="true"
              />
              <span>{current.inputSource}</span>
            </div>
            <span className="font-devorq-mono text-[10px] uppercase tracking-wider text-slate-500">
              01 · Entrada
            </span>
          </div>
          <p className="font-devorq-mono mt-2 text-xs leading-relaxed text-white">
            {current.inputPayload}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">{current.inputMeta}</p>
        </div>

        {/* Hairline Animated Signal Connector 1 -> 2 */}
        <div className="flex justify-center py-0.5" aria-hidden="true">
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="22"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1.5"
            />
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="22"
              stroke={current.accentHex}
              strokeWidth="1.5"
              className="devorq-wire-flow"
            />
          </svg>
        </div>

        {/* Layer 2: Devorq Core Processing */}
        <div
          className={`rounded-xl border ${current.accentBorderClass} ${current.accentBgClass} p-3.5`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Cpu
                size={14}
                strokeWidth={1.85}
                className={current.accentTextClass}
                aria-hidden="true"
              />
              <span>Motor Devorq Cloud</span>
            </div>
            <span className="font-devorq-mono text-[10px] uppercase tracking-wider text-slate-300/80">
              02 · Proceso
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {current.engineSteps.map((step) => (
              <span
                key={step}
                className="font-devorq-mono rounded-md border border-slate-300/15 bg-[#071426]/80 px-2 py-1 text-[11px] text-slate-200"
              >
                {step}
              </span>
            ))}
          </div>
        </div>

        {/* Hairline Animated Signal Connector 2 -> 3 */}
        <div className="flex justify-center py-0.5" aria-hidden="true">
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="22"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1.5"
            />
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="22"
              stroke={current.accentHex}
              strokeWidth="1.5"
              className="devorq-wire-flow"
            />
          </svg>
        </div>

        {/* Layer 3: Structured Output */}
        <div className="rounded-xl border border-slate-400/15 bg-[#071426]/90 p-3.5">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-400/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-100">
              <Database
                size={14}
                strokeWidth={1.85}
                className={current.accentTextClass}
                aria-hidden="true"
              />
              <span>{current.outputTitle}</span>
            </div>
            <span className="font-devorq-mono text-[10px] uppercase tracking-wider text-slate-500">
              03 · Salida
            </span>
          </div>

          <dl className="mt-2.5 space-y-2">
            {current.outputRows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-3 text-xs"
              >
                <dt className="text-slate-400">{row.label}</dt>
                <dd
                  className={`font-devorq-mono text-right font-medium ${
                    row.highlight ? current.accentTextClass : "text-slate-100"
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Console Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/15 bg-[#071426]/60 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
          <CheckCircle2
            size={13}
            className="text-emerald-400"
            aria-hidden="true"
          />
          Nube privada aislada · Ley N° 29733
        </span>
        <Link
          href={current.href}
          className={`inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-80 ${current.accentTextClass}`}
        >
          <span>{current.ctaLabel}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
