"use client";

import { useRef } from "react";

const links = [
  ["#perfis", "Para quem é"],
  ["#caminho", "Caminho do projeto"],
  ["#analise", "Análise"],
  ["#riscos", "Riscos"],
  ["#perguntas", "Perguntas"],
];

/* eslint-disable @next/next/no-img-element */
export default function CabecalhoConecta() {
  const menu = useRef<HTMLDetailsElement>(null);
  const fechar = () => menu.current?.removeAttribute("open");
  return (
    <header className="cx-cab">
      <div className="cx-larg cx-cab-linha">
        <a className="cx-marca" href="#inicio">
          <img src="/conecta/logo-escuro.svg" alt="Agrega Conecta, início da página" width={217} height={30} />
        </a>
        <nav className="cx-nav" aria-label="Seções da página">
          {links.map(([href, nome]) => (
            <a key={href} href={href}>{nome}</a>
          ))}
        </nav>
        <a className="cx-btn cx-ouro cx-cab-btn" href="#interesse">Quero saber quando abrir</a>
        <details className="cx-menu" ref={menu}>
          <summary aria-label="Menu">
            <span aria-hidden="true" />
          </summary>
          <nav aria-label="Seções da página" onClick={fechar}>
            {links.map(([href, nome]) => (
              <a key={href} href={href}>{nome}</a>
            ))}
            <a className="cx-btn cx-ouro" href="#interesse">Quero saber quando abrir</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
