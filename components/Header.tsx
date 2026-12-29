"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import SaibaMais from "@/components/SaibaMais";
import { apps } from "@/lib/produtos";
import { videosPublicados } from "@/lib/videos";

const links = [
  { href: "/produtos", label: "Produtos" },
  { href: "/conecta", label: "Conecta" },
  { href: "/contratar", label: "Contratar" },
  { href: "/sobre", label: "Sobre" },
  { href: "/blog", label: "Blog" },
  // "Vídeos" só entra no menu quando houver vídeo publicado em lib/videos.ts.
  ...(videosPublicados.length ? [{ href: "/videos", label: "Vídeos" }] : []),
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
    <header className="sticky top-0 z-50 bg-[#0E1B2E] shadow-[0_1px_0_rgba(255,255,255,0.06),0_8px_30px_rgba(14,27,46,0.18)]">
      <div className="mx-auto flex h-[84px] max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="Agrega, página inicial">
          <Logo tamanho={44} escuro />
        </Link>

        <nav className="hidden items-center gap-5 text-[15px] font-medium xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "text-white" : "text-[#B8C4D6] hover:text-white"}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <div className="relative" ref={caixaApps}>
            <button
              onClick={() => setAppsAberto(!appsAberto)}
              aria-expanded={appsAberto}
              className="inline-flex h-11 items-center gap-1 px-4 text-[15px] font-semibold text-white"
            >
              Entrar <ChevronDown size={16} className={appsAberto ? "rotate-180 transition" : "transition"} />
            </button>
            {appsAberto && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-agrega-line bg-white p-2 shadow-xl">
                {apps.map((a) => (
                  <a
                    key={a.href}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-agrega-ink hover:bg-agrega-surface"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.icone} alt="" aria-hidden="true" className="h-8 w-8" />
                    {a.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <SaibaMais className="btn h-11 border border-white/30 px-5 text-[15px] text-white hover:border-white hover:bg-white/10" />
          <Link href="/contato" className="btn h-11 bg-agrega-blue px-5 text-[15px] text-white hover:bg-[#2A6FC4]">
            Agendar demo
          </Link>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center text-white xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="flex max-h-[calc(100dvh-84px)] flex-col gap-1 overflow-y-auto overscroll-contain border-t border-agrega-line bg-white px-6 py-4 *:shrink-0 xl:hidden">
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
          <SaibaMais className="btn-contorno mt-3 w-full" />
          <Link href="/contato" className="btn-escuro mt-2">
            Agendar demo
          </Link>
        </nav>
      )}
    </header>
  );
}
