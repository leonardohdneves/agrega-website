"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { produtos } from "@/lib/produtos";
import { iniciarOrbita, posicaoInicial } from "@/lib/orbita";

const erp = produtos.find((p) => p.id === "construtoras")!;
const satelites = produtos.filter((p) => p.id !== "construtoras");

/** Nome curto que aparece embaixo da esfera na órbita. */
const curto = (nome: string) => nome.replace("Agrega ERP - ", "").replace("Agrega ", "");

/** Logo do app dentro de uma esfera com luz, sombra e reflexo. */
function Esfera({ icone, tamanho }: { icone: string; tamanho: string }) {
  return (
    <span className={`orbita-esfera relative block ${tamanho}`}>
      <span className="orbita-halo" aria-hidden="true" />
      <span className="orbita-chao" aria-hidden="true" />
      <span className="orbita-bola">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icone} alt="" aria-hidden="true" className="orbita-logo" />
        <span className="orbita-luz" aria-hidden="true" />
      </span>
    </span>
  );
}

/**
 * Topo da home: a esfera do Agrega ERP no centro e os outros apps girando em volta, em 3D.
 * Ao passar o mouse (ou tocar) num app, a órbita para e aparece o cartão dele.
 */
export default function OrbitaApps() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!raiz.current) return;
    return iniciarOrbita(raiz.current);
  }, []);

  return (
    <div
      ref={raiz}
      className="orbita relative mx-auto aspect-square w-full max-w-[1100px] sm:aspect-[16/10] md:aspect-[2/1]"
      role="group"
      aria-label="Agrega ERP no centro, com os outros apps Agrega em volta"
    >
      {/* Anel da órbita e linhas de ligação com o ERP */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <ellipse data-anel className="orbita-anel" cx="50" cy="50" rx="43" ry="36" />
        {satelites.map((p, i) => {
          const { x, y } = posicaoInicial(i, satelites.length);
          return (
            <line
              key={p.id}
              data-linha={p.id}
              className="orbita-linha"
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              style={{ "--cor": p.cor } as CSSProperties}
            />
          );
        })}
      </svg>

      {/* Esfera do ERP no centro, duas vezes maior que as outras */}
      <a
        href={`/produtos#${erp.id}`}
        data-erp
        className="orbita-erp absolute left-1/2 top-1/2 z-[25] block -translate-x-1/2 -translate-y-1/2 outline-none"
        style={{ "--cor": erp.cor } as CSSProperties}
        aria-label={`${erp.nome}: ${erp.resumo}`}
      >
        <Esfera icone={erp.icone} tamanho="h-28 w-28 sm:h-32 sm:w-32 md:h-44 md:w-44" />
        <span className="orbita-selo absolute left-1/2 top-[calc(100%+18px)] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 shadow-md">
          <span className="text-[13px] font-semibold text-agrega-ink">{erp.nome}</span>
          <span className="orbita-selo-extra text-[13px] text-agrega-muted">conecta os apps de gestão</span>
        </span>
      </a>

      {/* Apps em órbita */}
      {satelites.map((p, i) => {
        const { x, y } = posicaoInicial(i, satelites.length);
        return (
          <a
            key={p.id}
            href={`/produtos#${p.id}`}
            data-planeta={p.id}
            data-lado={x > 64 ? "direita" : x < 36 ? "esquerda" : "centro"}
            data-vertical={y < 50 ? "baixo" : "cima"}
            className="orbita-planeta absolute z-30 block outline-none"
            style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)", "--cor": p.cor } as CSSProperties}
            aria-label={`${p.nome}: ${p.resumo}`}
          >
            <Esfera icone={p.icone} tamanho="h-14 w-14 sm:h-16 sm:w-16 md:h-[88px] md:w-[88px]" />
            <span className="absolute left-1/2 top-[calc(100%+12px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-agrega-ink shadow-sm md:text-sm">
              {curto(p.nome)}
            </span>
            <span className="orbita-cartao absolute w-[230px] rounded-2xl border border-agrega-line-strong bg-white p-4 text-left shadow-xl md:w-[270px]" aria-hidden="true">
              <span className="block font-display text-[15px] font-bold" style={{ color: p.corTexto ?? p.cor }}>
                {p.nome}
                {p.novo && <span className="ml-2 rounded-full bg-agrega-hub-dark px-2 py-0.5 align-middle text-[10px] font-semibold text-white">Novo</span>}
              </span>
              <span className="mt-1.5 block text-[13px] leading-snug text-agrega-muted md:text-sm">{p.resumo}</span>
              <span className="mt-3 block space-y-1 text-[12px] text-agrega-ink md:text-[13px]">
                {p.recursos.slice(0, 2).map((r) => (
                  <span key={r} className="flex gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.cor }} />
                    <span>{r}</span>
                  </span>
                ))}
              </span>
              <span className="mt-3 block text-[13px] font-semibold text-agrega-blue">Conhecer →</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
