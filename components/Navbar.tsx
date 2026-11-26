"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Blocks,
  Bot,
  ChevronDown,
  Menu,
  Truck,
  X,
} from "lucide-react";

const WSP_URL =
  "https://wa.me/51929222980?text=Hola%20Devorq%20Systems%2C%20quisiera%20conversar%20con%20un%20asesor%20sobre%20sus%20soluciones%20de%20software.";

const NAV_LINKS = [
  { label: "Implementación", href: "/#como-funciona" },
  { label: "Ingeniería", href: "/#por-que-devor" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contacto", href: "/#contacto" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isLightBar = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isLightBar
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 text-[#0B1320] shadow-[0_1px_12px_rgba(11,19,32,0.05)]"
          : "bg-[#071426]/85 backdrop-blur-md border-b border-slate-400/15 text-white"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:rounded-md"
        >
          <Image
            src="/devorq-isotype.png"
            alt="Devorq Systems"
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-lg object-contain ring-1 ring-slate-400/20"
            priority
          />
          <span className="font-devorq-display text-lg font-bold tracking-[-0.03em]">
            Devorq{" "}
            <span className={isLightBar ? "text-[#0284C7]" : "text-[#38BDF8]"}>
              Systems
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => {
              hoverOpenedAtRef.current = performance.now();
              setDropdownOpen(true);
            }}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                // Evita cerrar inmediatamente si el puntero acaba de abrirlo al entrar
                if (performance.now() - hoverOpenedAtRef.current < 300) {
                  setDropdownOpen(true);
                  return;
                }
                setDropdownOpen((prev) => !prev);
              }}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isLightBar
                  ? dropdownOpen
                    ? "bg-slate-100 text-[#0284C7]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#0B1320]"
                  : dropdownOpen
                    ? "bg-white/10 text-[#38BDF8]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Plataformas</span>
              <ChevronDown
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="devorq-swap absolute left-0 top-full pt-2"
              >
                <div className="w-[340px] rounded-xl border border-slate-200 bg-white p-2 text-[#0B1320] shadow-[0_16px_40px_rgba(7,20,38,0.14)]">
                  <Link
                    href="/cigo"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-teal-200 bg-teal-50 text-[#0D9488]">
                      <Truck size={17} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-devorq-display text-sm font-bold text-[#0B1320] group-hover:text-[#0D9488]">
                          CIGO Flotas
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0D9488]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        Combustible, odómetros, viáticos y validación SUNAT por WhatsApp.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/asys-ia"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-200 bg-violet-50 text-[#6D28D9]">
                      <Bot size={17} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-devorq-display text-sm font-bold text-[#0B1320] group-hover:text-[#6D28D9]">
                          ASYS IA
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#6D28D9]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        Agente conversacional 24/7 para ventas, reservas y pedidos en WhatsApp.
                      </p>
                    </div>
                  </Link>

                  <div className="my-1.5 h-px bg-slate-100" />

                  <Link
                    href="/#ingenieria-medida"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-[#0284C7]">
                      <Blocks size={17} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-devorq-display text-sm font-bold text-[#0B1320] group-hover:text-[#0284C7]">
                        Ingeniería a Medida
                      </span>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        Integraciones ERP, flujos WhatsApp B2B y automatizaciones privadas.
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </li>

          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isLightBar
                    ? "text-slate-600 hover:bg-slate-100 hover:text-[#0B1320]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href={WSP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors lg:inline-flex ${
              isLightBar
                ? "bg-[#071426] text-white hover:bg-[#0D1F38]"
                : "bg-[#0284C7] text-white hover:bg-[#0369A1]"
            }`}
          >
            <span>Hablar con asesor</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors lg:hidden ${
              isLightBar
                ? "border-slate-200 text-[#0B1320] hover:bg-slate-100"
                : "border-slate-400/25 text-white hover:bg-white/10"
            }`}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 pb-6 pt-4 text-[#0B1320] lg:hidden">
          <p className="font-devorq-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Plataformas
          </p>
          <div className="mt-2 space-y-1 border-b border-slate-200 pb-4">
            <Link
              href="/cigo"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-slate-50"
            >
              <Truck size={18} className="text-[#0D9488]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-[#0B1320]">
                  CIGO Flotas
                </div>
                <div className="text-xs text-slate-600">
                  Combustible, viáticos y auditoría SUNAT
                </div>
              </div>
            </Link>
            <Link
              href="/asys-ia"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-slate-50"
            >
              <Bot size={18} className="text-[#6D28D9]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-[#0B1320]">
                  ASYS IA
                </div>
                <div className="text-xs text-slate-600">
                  Ventas y atención 24/7 por WhatsApp
                </div>
              </div>
            </Link>
          </div>

          <div className="mt-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1320]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <a
            href={WSP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#071426] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0D1F38]"
          >
            <span>Hablar con asesor por WhatsApp</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
