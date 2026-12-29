"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Liga o desenho das gravuras: cada bloco se desenha uma vez, quando aparece na tela (ver o fim de site.css). */
export default function Desenho({ como: Tag = "div", className = "", children }: { como?: "div" | "article"; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bloco = ref.current;
    if (!bloco) return;
    const desenha = () => bloco.classList.replace("espera", "desenha");
    if (!("IntersectionObserver" in window)) return void desenha();
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        desenha();
        observador.disconnect();
      },
      { threshold: 0.25 },
    );
    observador.observe(bloco);
    return () => observador.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${className} espera`.trim()}>
      {children}
    </Tag>
  );
}
