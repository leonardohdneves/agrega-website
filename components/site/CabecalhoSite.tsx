"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import SaibaMais from "@/components/SaibaMais";
import { apps } from "@/lib/produtos";
import { videosPublicados } from "@/lib/videos";
import MarcaSite, { Icone } from "./MarcaSite";
import { marcellus } from "./fonte";

// Mesmos links do Header, que segue nas páginas do visual antigo.
const links = [
  ["/produtos", "Produtos"],
  ["/conecta", "Conecta"],
  ["/contratar", "Contratar"],
  ["/sobre", "Sobre"],
  ["/blog", "Blog"],
  ...(videosPublicados.length ? [["/videos", "Vídeos"]] : []),
  ["/contato", "Contato"],
];

const janela = `ag-janela ${marcellus.variable}`;

export default function CabecalhoSite() {
  const cab = useRef<HTMLElement>(null);

  // Os dois menus fecham ao escolher um item, ao clicar fora e com Esc.
  useEffect(() => {
    const menus = () => Array.from(cab.current?.querySelectorAll<HTMLDetailsElement>("details[open]") ?? []);
    const aoClicar = (e: MouseEvent) => {
      const alvo = e.target as Element;
      menus().forEach((m) => {
        if (!m.contains(alvo) || alvo.closest("a, button")) m.open = false;
      });
    };
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      menus().forEach((m) => {
        m.open = false;
        m.querySelector("summary")?.focus();
      });
    };
    document.addEventListener("click", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("click", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  const menu = links.map(([href, nome]) => (
    <Link key={href} href={href}>
      {nome}
    </Link>
  ));
  const entrar = (classe?: string) =>
    apps.map((a) => (
      <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className={classe}>
        <Icone src={a.icone} />
        {a.label}
      </a>
    ));
  const botoes = (
    <>
      <SaibaMais className="cx-btn cx-linha" janela={janela} />
      <Link href="/contato" className="cx-btn cx-ouro">
        Agendar demo
      </Link>
    </>
  );

  return (
    <header className="cx-cab" ref={cab}>
      <div className="cx-larg cx-cab-linha">
        <MarcaSite />
        <nav className="cx-nav" aria-label="Menu">
          {menu}
        </nav>
        <div className="ag-acoes">
          <details className="ag-entrar">
            <summary>Entrar</summary>
            <div className="ag-apps">{entrar()}</div>
          </details>
          {botoes}
        </div>
        <details className="cx-menu">
          <summary aria-label="Menu">
            <span aria-hidden="true" />
          </summary>
          <nav aria-label="Menu">
            {menu}
            <p>Entrar</p>
            {entrar("ag-app")}
            {botoes}
          </nav>
        </details>
      </div>
    </header>
  );
}
