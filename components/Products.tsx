"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Bot,
  CalendarClock,
  Check,
  CheckCheck,
  Clock,
  FileCheck2,
  Fuel,
  Gauge,
  MessageSquare,
  PackageCheck,
  ShoppingBag,
  Sliders,
} from "lucide-react";

type CigoTab = "combustible" | "comprobantes" | "telemetria";
type AsysScenarioKey = "pedido" | "reserva" | "stock";

const FUEL_ROWS = [
  {
    tracto: "V1A-892",
    ruta: "Lima → Trujillo",
    distancia: "560 km",
    galones: "78.4 gal",
    ratio: "3.84 km/gal",
    status: "Óptimo",
  },
  {
    tracto: "F4M-710",
    ruta: "Callao → Huancayo",
    distancia: "310 km",
    galones: "92.1 gal",
    ratio: "3.12 km/gal",
    status: "Auditado",
  },
  {
    tracto: "T2B-450",
    ruta: "Paita → Chiclayo",
    distancia: "240 km",
    galones: "48.2 gal",
    ratio: "3.98 km/gal",
    status: "Óptimo",
  },
] as const;

const CPE_ROWS = [
  {
    code: "#288-R",
    detail: "Repsol Comercial S.A.C.",
    type: "Combustible · F001-08421",
    amount: "S/ 1,420.00",
    status: "Aceptado SUNAT",
  },
  {
    code: "#287-P",
    detail: "Autopista del Norte S.A.C.",
    type: "Peaje · B012-19402",
    amount: "S/ 145.00",
    status: "Aceptado SUNAT",
  },
  {
    code: "#286-C",
    detail: "Cochera y alimentación (Audio IA)",
    type: "Planilla de movilidad",
    amount: "S/ 45.00",
    status: "Conciliado",
  },
  {
    code: "#285-V",
    detail: "Voucher BCP · Ley 28194",
    type: "Bancarización verificada",
    amount: "S/ 2,500.00",
    status: "Bancarizado",
  },
] as const;

interface AsysChatMessage {
  from: "client" | "bot";
  text: string;
  time: string;
}

interface AsysScenario {
  key: AsysScenarioKey;
  label: string;
  crmBadge: string;
  crmFields: Array<{ label: string; value: string }>;
  messages: AsysChatMessage[];
}

const ASYS_SCENARIOS: AsysScenario[] = [
  {
    key: "pedido",
    label: "Pedido directo",
    crmBadge: "PED-4812 · Pagado",
    crmFields: [
      { label: "Producto", value: "Zapatillas Urbanas T-41" },
      { label: "Importe", value: "S/ 240.00 · Envío gratis" },
      { label: "Distrito", value: "Miraflores, Lima" },
      { label: "Estado", value: "Confirmado y despachado" },
    ],
    messages: [
      {
        from: "client",
        text: "Hola, ¿tienen stock de las zapatillas urbanas en talla 41?",
        time: "14:30",
      },
      {
        from: "bot",
        text: "Hola. Sí tenemos 4 pares en talla 41. Precio: S/ 240 con envío gratis hoy a todo Lima.",
        time: "14:30",
      },
      {
        from: "client",
        text: "Perfecto, envíenmelas a Miraflores por favor.",
        time: "14:31",
      },
      {
        from: "bot",
        text: "Pedido PED-4812 registrado. Te comparto el enlace de pago seguro y confirmamos salida apenas se acredite.",
        time: "14:31",
      },
    ],
  },
  {
    key: "reserva",
    label: "Reserva de cita",
    crmBadge: "CITA-904 · Agendada",
    crmFields: [
      { label: "Servicio", value: "Evaluación odontológica" },
      { label: "Sede", value: "San Isidro" },
      { label: "Fecha", value: "Mañana · 16:30 h" },
      { label: "Recordatorio", value: "WhatsApp 2h antes" },
    ],
    messages: [
      {
        from: "client",
        text: "Buenas tardes, quiero agendar una evaluación para mañana en la tarde.",
        time: "11:12",
      },
      {
        from: "bot",
        text: "Con gusto. En sede San Isidro tenemos cupos mañana a las 15:00 y 16:30. ¿Cuál prefieres?",
        time: "11:12",
      },
      {
        from: "client",
        text: "A las 16:30 está bien, a nombre de Andrea Paredes.",
        time: "11:13",
      },
      {
        from: "bot",
        text: "Listo Andrea. Tu cita CITA-904 quedó confirmada para mañana 16:30 h. Te enviaremos recordatorio automático.",
        time: "11:13",
      },
    ],
  },
  {
    key: "stock",
    label: "Cotización B2B",
    crmBadge: "COT-219 · Enviada",
    crmFields: [
      { label: "Ítem", value: "Filtros hidráulicos x 24 und" },
      { label: "Tarifa", value: "Mayorista · S/ 1,968 + IGV" },
      { label: "Entrega", value: "24 h en almacén Callao" },
      { label: "Asesor", value: "Notificado en CRM" },
    ],
    messages: [
      {
        from: "client",
        text: "Necesito cotización por 24 filtros hidráulicos código FH-440 para entrega en Callao.",
        time: "09:05",
      },
      {
        from: "bot",
        text: "Tenemos 68 unidades disponibles en almacén central. Por 24 unidades aplica tarifa mayorista: S/ 82 c/u (S/ 1,968 + IGV).",
        time: "09:05",
      },
      {
        from: "client",
        text: "Envíame la proforma con RUC 20601948211.",
        time: "09:06",
      },
      {
        from: "bot",
        text: "Proforma COT-219 generada para RUC 20601948211 y asignada a tu ejecutivo comercial.",
        time: "09:06",
      },
    ],
  },
];

function CigoWorkbench() {
  const [activeTab, setActiveTab] = useState<CigoTab>("combustible");

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(11,19,32,0.06)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-3">
        <div className="flex items-center gap-3">
          <Image
            src="/cigo-logo.webp"
            alt="CIGO"
            width={76}
            height={22}
            className="h-5 w-auto object-contain"
          />
          <span className="h-4 w-px bg-slate-300" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-700">
            Consola de Control de Flotas
          </span>
        </div>
        <span className="font-devorq-mono text-[11px] font-medium text-[#0D9488]">
          Sincronizado con WhatsApp
        </span>
      </div>

      {/* Interactive Tabs */}
      <div
        role="tablist"
        aria-label="Módulos interactivos de CIGO"
        className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2"
      >
        {(
          [
            { id: "combustible", label: "Combustible y Km/gal", icon: Fuel },
            { id: "comprobantes", label: "Auditoría SUNAT", icon: FileCheck2 },
            { id: "telemetria", label: "Odómetro y Horómetro", icon: Gauge },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? "bg-[#0D9488] text-white"
                  : "text-slate-600 hover:bg-slate-200/70 hover:text-[#0B1320]"
              }`}
            >
              <Icon size={13} strokeWidth={2} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div key={activeTab} className="devorq-swap min-h-[296px] p-3.5 sm:p-4">
        {activeTab === "combustible" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-teal-200/80 bg-teal-50/70 px-3 py-2 text-xs">
              <span className="font-semibold text-teal-900">
                Auditoría de rendimiento real (Diésel, GNV y GNL)
              </span>
              <span className="font-devorq-mono text-[11px] text-teal-700">
                3 unidades en ruta
              </span>
            </div>

            <div className="w-full overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-2.5 py-2.5 sm:px-3">Placa</th>
                    <th className="px-2.5 py-2.5 sm:px-3">Ruta</th>
                    <th className="hidden px-3 py-2.5 text-right sm:table-cell">Carga</th>
                    <th className="px-2.5 py-2.5 text-right sm:px-3">Rend.</th>
                    <th className="hidden px-3 py-2.5 text-right sm:table-cell">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FUEL_ROWS.map((row) => (
                    <tr key={row.tracto} className="bg-white">
                      <td className="font-devorq-mono whitespace-nowrap px-2.5 py-3 font-semibold text-[#0B1320] sm:px-3">
                        {row.tracto}
                      </td>
                      <td className="px-2.5 py-3 text-slate-700 sm:px-3">
                        <div className="leading-snug">{row.ruta}</div>
                        <div className="font-devorq-mono text-[10px] text-slate-400">
                          {row.distancia}
                          <span className="sm:hidden"> · {row.galones}</span>
                        </div>
                      </td>
                      <td className="font-devorq-mono hidden whitespace-nowrap px-3 py-3 text-right font-medium text-slate-800 sm:table-cell">
                        {row.galones}
                      </td>
                      <td className="font-devorq-mono whitespace-nowrap px-2.5 py-3 text-right font-semibold text-[#0D9488] sm:px-3">
                        {row.ratio}
                      </td>
                      <td className="hidden whitespace-nowrap px-3 py-3 text-right sm:table-cell">
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <Check size={11} aria-hidden="true" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "comprobantes" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 text-xs">
              <span className="font-semibold text-emerald-900">
                Validación de RUC, estado CPE SUNAT y bancarización
              </span>
              <span className="font-devorq-mono text-[11px] text-emerald-700">
                Listo para SIRE 8.4
              </span>
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {CPE_ROWS.map((row) => (
                <div
                  key={row.code}
                  className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-devorq-mono shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-[#0B1320]">
                      {row.code}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-[#0B1320]">
                        {row.detail}
                      </div>
                      <div className="font-devorq-mono text-[11px] text-slate-500">
                        {row.type}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-devorq-mono font-semibold text-[#0B1320]">
                      {row.amount}
                    </span>
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "telemetria" && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div>
                <p className="font-devorq-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                  Visión IA · Tablero
                </p>
                <h4 className="font-devorq-display mt-1.5 text-base font-bold text-[#0B1320]">
                  Odómetro digital y analógico
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Extrae automáticamente el kilometraje real en cada tanqueo y al cerrar viaje para cruzar distancia vs. galones.
                </p>
              </div>
              <div className="mt-5 flex items-baseline justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                <span className="text-xs text-slate-500">Lectura validada</span>
                <span className="font-devorq-mono text-sm font-bold text-[#0B1320]">
                  145,210 km
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div>
                <p className="font-devorq-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                  Maquinaria y cisterna
                </p>
                <h4 className="font-devorq-display mt-1.5 text-base font-bold text-[#0B1320]">
                  Control por horómetro
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Distingue horas de motor en unidades estacionarias o maquinaria amarilla sin mezclarlas con recorrido vial.
                </p>
              </div>
              <div className="mt-5 flex items-baseline justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                <span className="text-xs text-slate-500">Horas de motor</span>
                <span className="font-devorq-mono text-sm font-bold text-[#0284C7]">
                  1,420.5 hrs
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AsysWorkbench() {
  const [scenarioKey, setScenarioKey] = useState<AsysScenarioKey>("pedido");
  const scenario =
    ASYS_SCENARIOS.find((s) => s.key === scenarioKey) ?? ASYS_SCENARIOS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(11,19,32,0.06)]">
      {/* Top Bar + Scenario Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Bot size={16} className="text-[#6D28D9]" aria-hidden="true" />
          <span className="text-xs font-semibold text-[#0B1320]">
            Simulador de conversación ASYS IA
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Escenarios de conversación de ASYS IA"
          className="flex flex-wrap gap-1"
        >
          {ASYS_SCENARIOS.map((item) => {
            const selected = item.key === scenarioKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setScenarioKey(item.key)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  selected
                    ? "bg-[#6D28D9] text-white"
                    : "text-slate-600 hover:bg-slate-200/70 hover:text-[#0B1320]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split: Authentic WhatsApp Thread + CRM Output */}
      <div
        key={scenario.key}
        className="devorq-swap grid sm:grid-cols-12"
      >
        {/* Authentic WhatsApp Thread */}
        <div className="flex flex-col border-b border-slate-200 sm:col-span-7 sm:border-b-0 sm:border-r">
          <div className="flex items-center justify-between bg-[#075E54] px-3.5 py-2.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                <MessageSquare size={14} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-semibold leading-tight">
                  ASYS IA · Comercial
                </div>
                <div className="text-[10px] text-emerald-100/90">
                  Respuesta automática 24/7
                </div>
              </div>
            </div>
            <span className="font-devorq-mono text-[10px] text-emerald-100/80">
              WhatsApp API
            </span>
          </div>

          <div className="cigo-wa-bg flex flex-1 flex-col gap-2.5 p-3.5">
            {scenario.messages.map((msg, idx) => (
              <div
                key={`${scenario.key}-${idx}`}
                className={`flex ${
                  msg.from === "client" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3 py-2 text-xs leading-relaxed text-[#111B21] shadow-[0_1px_1px_rgba(0,0,0,0.08)] ${
                    msg.from === "client"
                      ? "rounded-tr-none bg-[#D9FDD3]"
                      : "rounded-tl-none bg-white"
                  }`}
                >
                  <p>{msg.text}</p>
                  <div className="font-devorq-mono mt-1 flex items-center justify-end gap-1 text-[10px] text-[#667781]">
                    <span>{msg.time}</span>
                    {msg.from === "client" && (
                      <CheckCheck
                        size={12}
                        className="text-[#53BDEB]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Structured CRM / Order Extraction Panel */}
        <div className="flex flex-col justify-between bg-slate-50/70 p-4 sm:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <span className="font-devorq-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Registro CRM
              </span>
              <span className="font-devorq-mono rounded border border-violet-200 bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-[#6D28D9]">
                {scenario.crmBadge}
              </span>
            </div>

            <dl className="mt-3.5 space-y-3">
              {scenario.crmFields.map((field) => (
                <div key={field.label}>
                  <dt className="text-[11px] text-slate-500">{field.label}</dt>
                  <dd className="font-devorq-mono mt-0.5 text-xs font-semibold text-[#0B1320]">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-600">
            <div className="flex items-center gap-1.5 font-semibold text-[#0B1320]">
              <PackageCheck
                size={14}
                className="text-[#6D28D9]"
                aria-hidden="true"
              />
              <span>Sin digitación manual</span>
            </div>
            <p className="mt-1">
              Cada pedido, cita o prospecto queda registrado y notificable al equipo comercial en segundos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section
      id="productos"
      aria-labelledby="productos-heading"
      className="overflow-x-clip bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Heading (left-aligned, no pill badge, no gradient text) */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#0284C7]" />
            <span className="font-devorq-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0284C7]">
              Ecosistema de plataformas
            </span>
          </div>
          <h2
            id="productos-heading"
            className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1320] sm:text-4xl"
          >
            Dos plataformas en producción y desarrollo a medida.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Cada solución ataca un cuello de botella real y opera sobre los canales
            que tu personal y tus clientes ya utilizan todos los días.
          </p>
        </div>

        {/* Product 1: CIGO */}
        <article
          id="cigo"
          className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="font-devorq-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
                01 · Transporte y logística
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold leading-snug tracking-[-0.025em] text-[#0B1320] sm:text-3xl">
              CIGO — Control de flotas, combustible y viáticos desde WhatsApp
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tus conductores envían fotos de facturas, peajes, tablero de odómetro
              o audios de viáticos por su WhatsApp habitual. Operaciones y
              contabilidad auditan en vivo desde la consola web.
            </p>

            <ul className="mt-6 space-y-4">
              {[
                {
                  icon: Fuel,
                  title: "Rendimiento real por placa y viaje",
                  desc: "Cruce automático de galones y odómetro en Diésel, GNV y GNL para detectar desvíos a tiempo.",
                },
                {
                  icon: MessageSquare,
                  title: "Rendición en ruta sin instalar apps",
                  desc: "Lectura OCR de tickets, boletas, vouchers y notas de voz directamente desde WhatsApp.",
                },
                {
                  icon: FileCheck2,
                  title: "Validación SUNAT y exportación contable",
                  desc: "Consulta RUC/CPE, alertas de bancarización Ley 28194, Excel de liquidación, TXT SIRE y ZIP.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 border-l border-slate-200 pl-4"
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.85}
                      className="mt-0.5 shrink-0 text-[#0D9488]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0B1320]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/cigo"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
              >
                <span>Conocer CIGO</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                href="https://cigo.devorq.com/registro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
              >
                <span>Prueba gratis 7 días</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <CigoWorkbench />
          </div>
        </article>

        {/* Hairline Divider */}
        <div className="my-16 h-px bg-slate-200 sm:my-20" />

        {/* Product 2: ASYS IA */}
        <article
          id="asys-ia"
          className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <AsysWorkbench />
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="font-devorq-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                02 · Atención y ventas con IA
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold leading-snug tracking-[-0.025em] text-[#0B1320] sm:text-3xl">
              ASYS IA — Agente comercial y atención 24/7 en WhatsApp
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Automatiza respuestas de catálogo, cotizaciones, toma de pedidos y
              reservas por WhatsApp con el tono de tu empresa y supervisión humana
              cuando un caso requiere escala.
            </p>

            <ul className="mt-6 space-y-4">
              {[
                {
                  icon: Clock,
                  title: "Respuesta en segundos, 24/7",
                  desc: "Atiende prospectos y califica oportunidades fuera del horario de oficina sin perder ventas.",
                },
                {
                  icon: ShoppingBag,
                  title: "Pedidos, cotizaciones y reservas",
                  desc: "Integrado a tu catálogo y disponibilidad para cerrar operaciones completas dentro del chat.",
                },
                {
                  icon: Sliders,
                  title: "Reglas de negocio y registro en CRM",
                  desc: "Guarda clientes, montos e historial conversacional con derivación limpia a asesores.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 border-l border-slate-200 pl-4"
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.85}
                      className="mt-0.5 shrink-0 text-[#6D28D9]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0B1320]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/asys-ia"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6]"
              >
                <span>Conocer ASYS IA</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="#contacto"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9]"
              >
                <CalendarClock size={15} aria-hidden="true" />
                <span>Solicitar demo</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Compact Horizontal Strip: Custom Engineering */}
        <div
          id="ingenieria-medida"
          className="mt-16 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:mt-20 sm:p-8"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="flex items-start gap-4 lg:col-span-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-[#0284C7]">
                <Blocks size={20} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <p className="font-devorq-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0284C7]">
                  03 · Ingeniería a medida
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-[-0.02em] text-[#0B1320] sm:text-xl">
                  ¿Necesitas integrar WhatsApp, IA o un panel interno con tu ERP?
                </h3>
                <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-slate-600">
                  Evaluamos flujos operativos específicos para construir conectores
                  API, automatizaciones contables y portales B2B sobre la misma
                  infraestructura segura que respalda a CIGO y ASYS IA.
                </p>
              </div>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
              >
                <span>Evaluar requerimiento</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
