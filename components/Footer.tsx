import Link from "next/link";
import Image from "next/image";

const FOOTER_COLUMNS = [
  {
    title: "Plataformas",
    links: [
      { label: "CIGO — Control de Flotas", href: "/cigo" },
      { label: "ASYS IA — Ventas WhatsApp", href: "/asys-ia" },
      { label: "Ingeniería a Medida", href: "/#ingenieria-medida" },
      { label: "Documentación CIGO", href: "/cigo#documentacion-cigo" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Inicio", href: "/" },
      { label: "Cómo implementamos", href: "/#como-funciona" },
      { label: "Principios de ingeniería", href: "/#por-que-devor" },
      { label: "Preguntas frecuentes", href: "/#faq" },
      { label: "Contacto", href: "/#contacto" },
    ],
  },
  {
    title: "Legal y cumplimiento",
    links: [
      { label: "Términos del servicio", href: "/cigo#terminos" },
      { label: "Protección de Datos (Ley 29733)", href: "/cigo#terminos" },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-slate-400/15 bg-[#071426] text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/devorq-isotype.png"
                alt="Devorq Systems"
                width={34}
                height={34}
                className="h-[34px] w-[34px] rounded-lg object-contain ring-1 ring-slate-400/20"
              />
              <span className="font-devorq-display text-lg font-bold tracking-[-0.03em] text-white">
                Devorq <span className="text-[#38BDF8]">Systems</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Ingeniería de software empresarial para operaciones de transporte,
              auditoría tributaria y atención comercial por WhatsApp en el Perú.
            </p>

            <div className="font-devorq-mono mt-5 space-y-1 text-xs text-slate-300">
              <div>WhatsApp: +51 929 222 980 / +51 935 351 768</div>
              <div>Correo: contacto@devorq.com</div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-devorq-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-400/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 Devorq Systems. Todos los derechos reservados.</p>
          <p className="font-devorq-mono text-[11px] text-slate-500">
            Lima, Perú · Cumplimiento Ley N° 29733
          </p>
        </div>
      </div>
    </footer>
  );
}
