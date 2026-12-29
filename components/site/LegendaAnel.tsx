"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Desenho from "./Desenho";

/**
 * Legenda embaixo do anel: apontar ou tocar num app mostra o nome e o resumo dele.
 * No toque, o primeiro mostra o resumo e o segundo abre a página do app.
 */
export default function LegendaAnel({ nome, resumo, children }: { nome: string; resumo: string; children: ReactNode }) {
  const raiz = useRef<HTMLElement>(null);
  const [legenda, setLegenda] = useState({ nome, resumo });
  const router = useRouter();

  useEffect(() => {
    const figura = raiz.current;
    if (!figura) return;
    const apps = Array.from(figura.querySelectorAll<SVGAElement>("[data-app]"));
    const fim = new AbortController();
    const { signal } = fim;
    let ponteiro = "mouse";

    const ativa = (app: SVGAElement | null) => {
      apps.forEach((a) => a.toggleAttribute("data-ativo", a === app));
      setLegenda(app ? { nome: app.dataset.nome!, resumo: app.dataset.resumo! } : { nome, resumo });
    };
    window.addEventListener("pointerdown", (e) => (ponteiro = e.pointerType), { capture: true, signal });
    window.addEventListener("keydown", () => (ponteiro = "mouse"), { capture: true, signal });
    apps.forEach((a) => {
      a.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && ativa(a), { signal });
      a.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && ativa(null), { signal });
      a.addEventListener("focus", () => ponteiro === "mouse" && ativa(a), { signal });
      a.addEventListener("blur", () => ativa(null), { signal });
      a.addEventListener(
        "click",
        (e) => {
          if (ponteiro !== "mouse" && !a.hasAttribute("data-ativo")) {
            e.preventDefault();
            ativa(a);
          } else if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
            // Troca de página sem recarregar, para não perder o código da campanha (ver CampanhaNoPedido).
            e.preventDefault();
            router.push(a.getAttribute("href")!);
          }
        },
        { signal },
      );
    });
    return () => fim.abort();
  }, [nome, resumo, router]);

  return (
    <figure className="ag-orbita" ref={raiz}>
      <Desenho>{children}</Desenho>
      <figcaption className="ag-legenda" aria-live="polite">
        <b>{legenda.nome}</b>
        {legenda.resumo}
      </figcaption>
    </figure>
  );
}
