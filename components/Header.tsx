"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { apps } from "@/lib/produtos";

const links = [
  { href: "/produtos", label: "Produtos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [appsAberto, setAppsAberto] = useState(false);
  const caixaApps = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setAppsAberto(false);
  }, [pathname]);

  useEffect(() => {
    const fechar = (e: MouseEvent) => {
      if (caixaApps.current && !caixaApps.current.contains(e.target as Node)) setAppsAberto(false);
    };
    document.addEventListener("mousedown", fechar);
    return () => document.removeEventListener("mousedown", fechar);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-agrega-night/75 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="Agrega, página inicial">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "text-agrega-ink" : "text-agrega-muted hover:text-agrega-ink"}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <div className="relative" ref={caixaApps}>
            <button
              onClick={() => setAppsAberto(!appsAberto)}
              aria-expanded={appsAberto}
              className="inline-flex h-11 items-center gap-1 px-4 text-[15px] font-semibold text-agrega-ink"
            >
              Entrar <ChevronDown size={16} className={appsAberto ? "rotate-180 transition" : "transition"} />
            </button>
            {appsAberto && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-agrega-line-strong bg-agrega-panel p-2 shadow-2xl shadow-black/60">
                {apps.map((a) => (
                  <a
                    key={a.href}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-agrega-ink hover:bg-white/5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.icone} alt="" aria-hidden="true" className="h-8 w-8" />
                    {a.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <Link href="/contato" className="btn-escuro h-11 px-5 text-[15px] shadow-azul">
            Agendar demo
          </Link>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-agrega-line bg-agrega-night px-6 py-4 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg py-2.5 font-medium text-agrega-ink">
              {l.label}
            </Link>
          ))}
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-agrega-subtle">Entrar</p>
          {apps.map((a) => (
            <a
              key={a.href}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-2 text-agrega-ink"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.icone} alt="" aria-hidden="true" className="h-7 w-7" />
              {a.label}
            </a>
          ))}
          <Link href="/contato" className="btn-escuro mt-3">
            Agendar demo
          </Link>
        </nav>
      )}
    </header>
  );
}
