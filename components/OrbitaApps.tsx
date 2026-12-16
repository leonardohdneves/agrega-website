"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import JanelaApp from "@/components/JanelaApp";
import { produtos } from "@/lib/produtos";
import { LARGURA_TELA, iniciarOrbita, posicaoInicial } from "@/lib/orbita";

const erp = produtos.find((p) => p.id === "construtoras")!;
const satelites = produtos.filter((p) => p.id !== "construtoras");

/** Nome curto que aparece embaixo do ícone na órbita. */
const curto = (nome: string) => nome.replace("Agrega ERP - ", "").replace("Agrega ", "");

/**
 * Topo da home: a tela do Agrega ERP no centro e os outros apps girando em volta.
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
      className="orbita relative mx-auto aspect-[4/5] w-full max-w-[1100px] sm:aspect-[4/3] md:aspect-[16/10]"
      role="group"
      aria-label="Agrega ERP no centro, com os outros apps Agrega em volta"
    >
      {/* Anel da órbita e linhas de ligação com o ERP */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <ellipse className="orbita-anel" cx="50" cy="50" rx="45" ry="42" />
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

      {/* Tela do ERP no centro */}
      <div className="absolute left-1/2 top-1/2 z-10 w-[70%] -translate-x-1/2 -translate-y-1/2 sm:w-[60%] md:w-[56%]">
        <div className="orbita-centro">
          <div data-tela className="orbita-tela relative overflow-hidden rounded-t-[14px] border border-[#2A313B] bg-[#1F2328] shadow-[0_30px_100px_rgba(31,95,173,0.28)]">
            <div data-tela-interna className="absolute left-0 top-0 origin-top-left p-3.5 pb-0" style={{ width: LARGURA_TELA }}>
              <JanelaApp />
            </div>
          </div>
          <div className="relative mx-[-4%] h-2.5 rounded-b-[10px] bg-gradient-to-b from-[#D5DAE1] to-[#AEB6C1] md:h-3.5" aria-hidden="true">
            <div className="mx-auto h-1 w-20 rounded-b-lg bg-[#9AA3AF]" />
          </div>
          <div className="orbita-selo mx-auto mt-4 flex w-max items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={erp.icone} alt="" aria-hidden="true" className="h-6 w-6 rounded-md" />
            <span className="text-[13px] font-semibold text-agrega-ink">{erp.nome}</span>
            <span className="orbita-selo-extra text-[13px] text-agrega-muted">conecta todos os apps</span>
          </div>
        </div>
      </div>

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
            <span className="relative flex flex-col items-center gap-2">
              <span className="orbita-halo" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.icone} alt="" aria-hidden="true" className="orbita-icone relative h-12 w-12 rounded-2xl md:h-16 md:w-16" />
              <span className="whitespace-nowrap rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-agrega-ink shadow-sm md:text-sm">
                {curto(p.nome)}
              </span>
            </span>
            <span className="orbita-cartao absolute w-[230px] rounded-2xl border border-agrega-line-strong bg-white p-4 text-left shadow-xl md:w-[270px]" aria-hidden="true">
              <span className="block font-display text-[15px] font-bold" style={{ color: p.cor }}>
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
