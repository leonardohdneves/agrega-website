"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, X } from "lucide-react";
import Logo from "@/components/Logo";
import { produtos } from "@/lib/produtos";
import type { Apresentacao, Slide } from "@/lib/apresentacoes";

/** Transforma **trecho** em negrito. */
function Rico({ texto }: { texto: string }) {
  const partes = texto.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {partes.map((p, i) => (i % 2 === 1 ? <b key={i} className="font-extrabold">{p}</b> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

// Tamanhos que acompanham a tela (computador, tablet e celular, em pé ou deitado).
const T = {
  rotulo: "clamp(11px, 0.6vw + 0.6vh, 16px)",
  hero: "clamp(28px, 3.2vw + 2.2vh, 72px)",
  titulo: "clamp(24px, 2.4vw + 1.8vh, 58px)",
  texto: "clamp(15px, 0.8vw + 0.9vh, 26px)",
  item: "clamp(15px, 0.75vw + 0.9vh, 24px)",
};

function Rotulo({ children, cor }: { children: React.ReactNode; cor?: string }) {
  return (
    <p className="font-mono font-medium uppercase tracking-[0.16em]" style={{ fontSize: T.rotulo, color: cor ?? "#1F5FAD" }}>
      {children}
    </p>
  );
}

function ConteudoSlide({ slide }: { slide: Slide }) {
  switch (slide.tipo) {
    case "capa":
      return (
        <div className="max-w-[1100px]">
          <Logo tamanho={44} />
          <div className="mt-[6vh]">
            <Rotulo>{slide.rotulo}</Rotulo>
          </div>
          <h1 className="mt-[2.5vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.hero }}>
            <Rico texto={slide.titulo} />
          </h1>
          <p className="mt-[3vh] max-w-[760px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
            {slide.texto}
          </p>
        </div>
      );

    case "texto":
      return (
        <div className="max-w-[1100px]">
          <Rotulo>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          {slide.texto && (
            <p className="mt-[3vh] max-w-[860px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
              {slide.texto}
            </p>
          )}
          {slide.itens && (
            <ul className="mt-[3.5vh] grid gap-x-10 gap-y-[1.6vh] md:grid-cols-2">
              {slide.itens.map((it) => (
                <li key={it.texto} className="flex items-start gap-3 text-agrega-ink" style={{ fontSize: T.item }}>
                  <span className="mt-[0.45em] h-[0.6em] w-[0.6em] shrink-0 rounded-full" style={{ background: it.cor ?? "#1F5FAD" }} />
                  <span className="font-medium leading-snug">{it.texto}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case "produtos":
      return (
        <div className="w-full max-w-[1200px]">
          <Rotulo>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          <p className="mt-[2vh] max-w-[860px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
            {slide.texto}
          </p>
          <div className="mt-[4vh] grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {produtos.map((p) => (
              <div key={p.id} className="relative overflow-hidden rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-6">
                <span className="absolute inset-x-0 top-0 h-[4px]" style={{ background: p.cor }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icone} alt="" className="h-10 w-10 rounded-xl shadow-md shadow-black/10 lg:h-14 lg:w-14 lg:rounded-2xl" />
                <p className="mt-3 font-display font-bold leading-tight text-agrega-ink lg:mt-5" style={{ fontSize: "clamp(14px, 0.6vw + 0.9vh, 22px)" }}>
                  {p.nome}
                </p>
                <p className="mt-1.5 hidden leading-snug text-agrega-muted sm:block" style={{ fontSize: "clamp(12px, 0.4vw + 0.7vh, 16px)" }}>
                  {p.resumo}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "produto": {
      const p = produtos.find((x) => x.id === slide.id);
      if (!p) return null;
      return (
        <div className="w-full max-w-[1200px]">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.icone} alt="" className="h-12 w-12 rounded-2xl shadow-md shadow-black/10 md:h-16 md:w-16" />
            <div>
              <p className="font-display font-extrabold text-agrega-ink" style={{ fontSize: "clamp(18px, 1vw + 1.2vh, 30px)" }}>
                {p.nome}
              </p>
              <Rotulo cor={p.cor}>{p.descricao.split(".")[0]}</Rotulo>
            </div>
          </div>
          <h2 className="mt-[3.5vh] max-w-[1000px] font-display font-light leading-[1.15] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            {p.resumo}
          </h2>
          <div className="mt-[4vh] grid gap-[3vh] md:grid-cols-[1.1fr_1fr] md:gap-12">
            <ul className="space-y-[1.4vh]">
              {p.recursos.map((r) => (
                <li key={r} className="flex items-start gap-3 text-agrega-ink" style={{ fontSize: T.item }}>
                  <span className="mt-[0.45em] h-[0.6em] w-[0.6em] shrink-0 rounded-full" style={{ background: p.cor }} />
                  <span className="leading-snug">{r}</span>
                </li>
              ))}
            </ul>
            <div>
              <p className="leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
                {p.descricao}
              </p>
              {slide.extra && (
                <div className="mt-[3vh] rounded-2xl border border-agrega-line-strong bg-white p-5">
                  <Rotulo cor={p.cor}>{slide.extra.rotulo}</Rotulo>
                  <p className="mt-2 leading-snug text-agrega-ink" style={{ fontSize: T.item }}>
                    {slide.extra.texto}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {slide.extra.itens.map((i) => (
                      <span key={i} className="rounded-full border border-agrega-line-strong px-3 py-1 text-sm text-agrega-ink">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case "passos":
      return (
        <div className="w-full max-w-[1200px]">
          <Rotulo>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          <ol className="mt-[5vh] grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {slide.passos.map((p, i) => (
              <li key={p.titulo} className="rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-7">
                <span className="font-mono text-agrega-blue" style={{ fontSize: T.rotulo }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display font-bold text-agrega-ink" style={{ fontSize: "clamp(17px, 0.8vw + 1vh, 26px)" }}>
                  {p.titulo}
                </p>
                <p className="mt-2 leading-snug text-agrega-muted" style={{ fontSize: "clamp(14px, 0.5vw + 0.8vh, 19px)" }}>
                  {p.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      );

    case "segmentos":
      return (
        <div className="w-full max-w-[1100px] text-center">
          <Rotulo cor="rgba(255,255,255,0.8)">{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] text-white" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          <div className="mx-auto mt-[6vh] grid max-w-4xl grid-cols-2 gap-x-8 gap-y-[4vh] md:grid-cols-3">
            {slide.itens.map((s) => (
              <span key={s} className="font-display font-semibold text-white/90" style={{ fontSize: "clamp(16px, 0.9vw + 1vh, 28px)" }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      );

    case "fechamento":
      return (
        <div className="w-full max-w-[1000px] text-center">
          <div className="flex justify-center">
            <Logo tamanho={48} escuro />
          </div>
          <div className="mt-[5vh]">
            <Rotulo cor="#6FA3E6">{slide.rotulo}</Rotulo>
          </div>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] text-white" style={{ fontSize: T.hero }}>
            <Rico texto={slide.titulo} />
          </h2>
          <p className="mx-auto mt-[3vh] max-w-[720px] leading-relaxed text-white/75" style={{ fontSize: T.texto }}>
            {slide.texto}
          </p>
          <div className="mt-[5vh] flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            {slide.contato.map((c) => (
              <span key={c} className="font-display font-semibold text-white" style={{ fontSize: T.item }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      );
  }
}

const escuro = (s: Slide) => s.tipo === "segmentos" || s.tipo === "fechamento";

export default function ApresentacaoSlides({ apresentacao }: { apresentacao: Apresentacao }) {
  const total = apresentacao.slides.length;
  const [atual, setAtual] = useState(0);
  const [telaCheia, setTelaCheia] = useState(false);
  const [podeTelaCheia, setPodeTelaCheia] = useState(false);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const arrastou = useRef(false);

  const ir = useCallback((n: number) => setAtual(Math.min(total - 1, Math.max(0, n))), [total]);
  const proximo = useCallback(() => setAtual((a) => Math.min(total - 1, a + 1)), [total]);
  const anterior = useCallback(() => setAtual((a) => Math.max(0, a - 1)), []);

  // Começa no slide do endereço (#3) e trava a rolagem da página por trás.
  useEffect(() => {
    const n = parseInt(window.location.hash.replace("#", ""), 10);
    if (n >= 1 && n <= total) setAtual(n - 1);
    setPodeTelaCheia(Boolean(document.fullscreenEnabled));
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const mudou = () => setTelaCheia(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", mudou);
    return () => {
      document.body.style.overflow = antes;
      document.removeEventListener("fullscreenchange", mudou);
    };
  }, [total]);

  useEffect(() => {
    window.history.replaceState(null, "", `#${atual + 1}`);
  }, [atual]);

  const alternarTelaCheia = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        proximo();
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        anterior();
      } else if (e.key === "Home") ir(0);
      else if (e.key === "End") ir(total - 1);
      else if (e.key === "f" || e.key === "F") alternarTelaCheia();
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [proximo, anterior, ir, total, alternarTelaCheia]);

  const slide = apresentacao.slides[atual];
  const fundoEscuro = escuro(slide);

  return (
    <div
      className={`fixed inset-0 z-[100] flex select-none flex-col ${fundoEscuro ? "bg-[#0E1B2E]" : "bg-agrega-surface"}`}
      style={{ height: "100dvh" }}
      onTouchStart={(e) => {
        toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        arrastou.current = false;
      }}
      onTouchEnd={(e) => {
        if (!toque.current) return;
        const dx = e.changedTouches[0].clientX - toque.current.x;
        const dy = e.changedTouches[0].clientY - toque.current.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          arrastou.current = true;
          if (dx < 0) proximo();
          else anterior();
        } else if (Math.abs(dy) > 10) {
          arrastou.current = true; // rolagem dentro do slide, não é toque para avançar
        }
        toque.current = null;
      }}
    >
      <style>{`@keyframes entraSlide{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}`}</style>

      {/* Barra de progresso */}
      <div className="h-[3px] w-full shrink-0 bg-black/5">
        <div className="h-full bg-agrega-blue transition-all duration-300" style={{ width: `${((atual + 1) / total) * 100}%` }} />
      </div>

      {/* Slide: toque na direita avança, na esquerda volta */}
      <div
        className="relative flex flex-1 cursor-pointer overflow-y-auto"
        onClick={(e) => {
          if (arrastou.current) {
            arrastou.current = false;
            return;
          }
          const caixa = e.currentTarget.getBoundingClientRect();
          if (e.clientX - caixa.left < caixa.width * 0.3) anterior();
          else proximo();
        }}
      >
        <div
          key={atual}
          className="m-auto flex w-full justify-center px-[6vw] py-[6vh]"
          style={{ animation: "entraSlide .35s ease-out" }}
        >
          <ConteudoSlide slide={slide} />
        </div>
      </div>

      {/* Controles */}
      <div
        className={`flex shrink-0 items-center justify-between gap-2 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 text-sm ${
          fundoEscuro ? "text-white/70" : "text-agrega-subtle"
        }`}
      >
        <Link
          href="/apresentacoes"
          className="flex h-10 items-center gap-1.5 rounded-full px-3 hover:bg-black/5"
          aria-label="Fechar a apresentação"
        >
          <X size={18} /> <span className="hidden sm:inline">Fechar</span>
        </Link>
        <div className="flex items-center gap-1">
          <button type="button" onClick={anterior} disabled={atual === 0} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 disabled:opacity-30" aria-label="Slide anterior">
            <ChevronLeft size={22} />
          </button>
          <span className="min-w-[56px] text-center font-mono tabular-nums">
            {atual + 1} / {total}
          </span>
          <button type="button" onClick={proximo} disabled={atual === total - 1} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 disabled:opacity-30" aria-label="Próximo slide">
            <ChevronRight size={22} />
          </button>
        </div>
        {podeTelaCheia ? (
          <button type="button" onClick={alternarTelaCheia} className="flex h-10 items-center gap-1.5 rounded-full px-3 hover:bg-black/5" aria-label="Tela cheia">
            {telaCheia ? <Minimize size={18} /> : <Maximize size={18} />} <span className="hidden sm:inline">{telaCheia ? "Sair da tela cheia" : "Tela cheia"}</span>
          </button>
        ) : (
          <span className="w-10" />
        )}
      </div>
    </div>
  );
}
