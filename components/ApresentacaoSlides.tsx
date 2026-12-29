"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Clock, ExternalLink, Maximize, Minimize, Play, Plus, X } from "lucide-react";
import Logo from "@/components/Logo";
import MapaObras from "@/components/MapaObras";
import SlideNovo, { fundoNovo, noiteInteira, temVisualNovo } from "@/components/apresentacoes/SlideNovo";
import VideoDoSite from "@/components/VideoDoSite";
import VideoYoutube from "@/components/VideoYoutube";
import { enderecoArquivo } from "@/lib/arquivosApresentacoes";
import { marcaConecta, marcaPorId, type Marca } from "@/lib/marcasApresentacoes";
import { produtos } from "@/lib/produtos";
import { paginasApps } from "@/lib/pacotes";
import { ERP } from "@/lib/obrasExemplo";
import type { Apresentacao, Slide, TelaPiloto as Tela } from "@/lib/apresentacoes";
import type { Video } from "@/lib/videos";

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

/** Ícone e nome do app, no alto do slide. */
function MarcaDoSlide({ marca }: { marca: Marca }) {
  return (
    <div className="flex items-center gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={marca.icone} alt="" className="h-12 w-12 rounded-2xl shadow-md shadow-black/10 md:h-16 md:w-16" />
      <p className="font-display font-extrabold text-agrega-ink" style={{ fontSize: "clamp(20px, 1.1vw + 1.3vh, 34px)" }}>
        {marca.nome}
      </p>
    </div>
  );
}

const AZUL = "#1F5FAD";

/** Colunas da grade de passos no computador, conforme a quantidade. */
const colunasPassos: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-3" };

/** Tela do Agrega num quadro de 1920 x 1080 (título em cima, imagem embaixo), com áreas de clique em pixels desse quadro. */
function TelaPiloto({ slide, abrir }: { slide: Tela; abrir: (id: string) => void }) {
  const pc = (v: number, total: number) => `${(v / total) * 100}%`;
  return (
    <div style={{ containerType: "inline-size", width: "min(100vw, calc((100dvh - 63px) * 16 / 9))" }}>
      <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#1c1f26", overflow: "hidden" }}>
        <h2 className="font-display font-bold text-white" style={{ position: "absolute", left: "2.9%", top: 0, lineHeight: "5cqw", fontSize: "2.05cqw", whiteSpace: "nowrap" }}>
          {slide.titulo}
        </h2>
        <p style={{ position: "absolute", right: "2.9%", top: 0, lineHeight: "5cqw", fontSize: "1.25cqw", whiteSpace: "nowrap", color: "#b8bcc2" }}>{slide.aviso}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={enderecoArquivo(slide.imagem)}
          alt={slide.alt}
          draggable={false}
          style={{ position: "absolute", left: 0, top: pc(96, 1080), width: "100%", height: pc(984, 1080), maxWidth: "none" }}
        />
        {slide.cliques?.map((c) => (
          <button
            key={c.rotulo}
            type="button"
            data-interativo
            aria-label={c.rotulo}
            onClick={(e) => {
              e.stopPropagation();
              abrir(c.vai);
            }}
            style={{ position: "absolute", left: pc(c.x, 1920), top: pc(c.y, 1080), width: pc(c.l, 1920), height: pc(c.a, 1080), background: "transparent", border: 0, padding: 0, cursor: "pointer" }}
          />
        ))}
      </div>
    </div>
  );
}

function ConteudoSlide({ slide, cor = AZUL, abrir }: { slide: Slide; cor?: string; abrir: (id: string) => void }) {
  switch (slide.tipo) {
    case "capa": {
      const marca = marcaPorId(slide.produto);
      return (
        <div className="max-w-[1100px]">
          {marca ? (
            <MarcaDoSlide marca={marca} />
          ) : (
            <Logo tamanho={44} />
          )}
          <div className="mt-[6vh]">
            <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          </div>
          <h1 className="mt-[2.5vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.hero }}>
            <Rico texto={slide.titulo} />
          </h1>
          <p className="mt-[3vh] max-w-[760px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
            {slide.texto}
          </p>
        </div>
      );
    }

    case "texto": {
      const marca = marcaPorId(slide.produto);
      return (
        <div className="max-w-[1100px]">
          {marca && (
            <div className="mb-[4vh]">
              <MarcaDoSlide marca={marca} />
            </div>
          )}
          <Rotulo cor={marca?.cor ?? cor}>{slide.rotulo}</Rotulo>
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
                  <span className="mt-[0.45em] h-[0.6em] w-[0.6em] shrink-0 rounded-full" style={{ background: it.cor ?? cor }} />
                  <span className="font-medium leading-snug">{it.texto}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }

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
            {/* O Conecta não é um produto para contratar: fica num cartão próprio, que completa a última linha. */}
            <div className="col-span-2 flex items-center gap-4 rounded-2xl p-4 sm:col-span-3 lg:col-span-4 lg:gap-6 lg:p-6" style={{ background: marcaConecta.cor }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={marcaConecta.icone} alt="" className="h-10 w-10 shrink-0 rounded-xl ring-1 ring-[#C9A24B] lg:h-14 lg:w-14 lg:rounded-2xl" />
              <div>
                <p className="font-display font-bold leading-tight text-white" style={{ fontSize: "clamp(14px, 0.6vw + 0.9vh, 22px)" }}>
                  {marcaConecta.nome}
                </p>
                <p className="mt-1.5 leading-snug text-white/80" style={{ fontSize: "clamp(13px, 0.45vw + 0.75vh, 18px)" }}>
                  {slide.conecta}
                </p>
              </div>
            </div>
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
          <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          {slide.texto && (
            <p className="mt-[2vh] max-w-[900px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
              {slide.texto}
            </p>
          )}
          <ol className={`${slide.texto ? "mt-[4vh]" : "mt-[5vh]"} grid grid-cols-2 gap-3 lg:gap-4 ${colunasPassos[slide.passos.length] ?? "lg:grid-cols-4"}`}>
            {slide.passos.map((p, i) => (
              <li key={p.titulo} className="rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-6">
                <span className="font-mono" style={{ fontSize: T.rotulo, color: cor }}>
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

    case "pacotes": {
      const pagina = paginasApps.find((a) => a.slug === slide.app);
      const produto = pagina && produtos.find((x) => x.id === pagina.produto);
      if (!pagina || !produto) return null;
      const fonteNome = "clamp(17px, 0.8vw + 1vh, 26px)";
      const fonteModulo = "clamp(13px, 0.45vw + 0.75vh, 18px)";
      return (
        <div className="w-full max-w-[1200px]">
          <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          {pagina.planoUnico ? (
            <ul className="mt-[4vh] grid gap-x-10 gap-y-[1.6vh] rounded-2xl border border-agrega-line-strong bg-white p-5 md:grid-cols-2 lg:p-8">
              {produto.recursos.map((r) => (
                <li key={r} className="flex items-start gap-3 text-agrega-ink" style={{ fontSize: T.item }}>
                  <Check className="mt-[0.2em] shrink-0" size={20} strokeWidth={3} style={{ color: cor }} />
                  <span className="leading-snug">{r}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className={`mt-[4vh] grid gap-3 lg:gap-4 ${pagina.pacotes.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {pagina.pacotes.map((p, i) => (
                <div key={p.id} className="rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-6">
                  <p className="font-display font-extrabold text-agrega-ink" style={{ fontSize: fonteNome }}>
                    {p.nome}
                  </p>
                  <p className="mt-1 leading-snug text-agrega-muted" style={{ fontSize: fonteModulo }}>
                    {p.texto}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {p.modulos.map((m) => (
                      <li key={m.nome} className="flex items-start gap-2 text-agrega-ink" style={{ fontSize: fonteModulo }}>
                        {i === 0 ? (
                          <Check className="mt-[0.2em] shrink-0" size={16} strokeWidth={3} style={{ color: cor }} />
                        ) : (
                          <Plus className="mt-[0.2em] shrink-0" size={16} strokeWidth={3} style={{ color: cor }} />
                        )}
                        <span className="leading-snug">
                          <b className="font-semibold">{m.nome}</b>
                          <span className="hidden text-agrega-muted lg:inline">: {m.texto}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          <p className="mt-[2.5vh] text-agrega-muted" style={{ fontSize: fonteModulo }}>
            Mínimo de {pagina.minimoUsuarios} usuários. Os valores vêm na proposta, feita para cada empresa.
          </p>
        </div>
      );
    }

    case "tela": {
      const cabecalho = (
        <>
          <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          <h2 className="mt-[1.5vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          <p className="mt-[1.5vh] max-w-[900px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
            {slide.texto}
          </p>
        </>
      );
      const imagem = (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={enderecoArquivo(slide.imagem)}
          alt={slide.alt}
          className={`h-auto w-auto max-w-full rounded-2xl border border-agrega-line-strong bg-white shadow-xl shadow-black/10 ${
            slide.retrato ? "max-h-[62vh] md:max-h-[76vh]" : "max-h-[56vh]"
          }`}
        />
      );
      return slide.retrato ? (
        <div className="grid w-full max-w-[1200px] items-center gap-[4vh] md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div>{cabecalho}</div>
          <div className="flex justify-center">{imagem}</div>
        </div>
      ) : (
        <div className="w-full max-w-[1200px]">
          {cabecalho}
          <div className="mt-[3vh] flex justify-center">{imagem}</div>
        </div>
      );
    }

    case "numeros":
      return (
        <div className="w-full max-w-[1200px]">
          <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          {slide.texto && (
            <p className="mt-[2vh] max-w-[900px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
              {slide.texto}
            </p>
          )}
          <dl className="mt-[4vh] grid gap-3 sm:grid-cols-2 lg:gap-4">
            {slide.numeros.map((n) => (
              <div key={n.rotulo} className="rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-6">
                <dt className="text-agrega-muted" style={{ fontSize: "clamp(14px, 0.5vw + 0.8vh, 20px)" }}>
                  {n.rotulo}
                </dt>
                <dd className={`mt-1 font-display font-bold tabular-nums ${n.alerta ? "text-[#B42318]" : "text-agrega-ink"}`} style={{ fontSize: "clamp(22px, 1.6vw + 1.6vh, 46px)" }}>
                  {n.valor}
                </dd>
                {n.nota && (
                  <dd className="mt-1 leading-snug text-agrega-muted" style={{ fontSize: "clamp(13px, 0.45vw + 0.75vh, 18px)" }}>
                    {n.nota}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      );

    case "tabela": {
      const fonte = "clamp(13px, 0.55vw + 0.7vh, 20px)";
      const destaque = slide.colunas.length - 1;
      return (
        <div className="w-full max-w-[1200px]">
          <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          {slide.texto && (
            <p className="mt-[2vh] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
              {slide.texto}
            </p>
          )}
          {/* Computador: tabela */}
          <div className="mt-[4vh] hidden rounded-2xl border border-agrega-line-strong bg-white p-4 md:block lg:p-6">
            <table className="w-full border-collapse text-agrega-ink" style={{ fontSize: fonte }}>
              <thead>
                <tr>
                  {slide.colunas.map((c, i) => (
                    <th key={c} scope="col" className={`border-b border-agrega-line-strong px-2 pb-3 align-bottom font-medium text-agrega-muted ${i === 0 ? "text-left" : "text-right"}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {slide.linhas.map((l) => (
                  <tr key={l[0]}>
                    {l.map((v, i) => (
                      <td key={i} className={`border-b border-agrega-line px-2 py-[1.8vh] ${i === 0 ? "text-left font-semibold" : "whitespace-nowrap text-right tabular-nums"} ${i === destaque ? "font-bold" : ""}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={destaque} className="px-2 pt-[2vh] text-left font-bold">
                    {slide.total.rotulo}
                  </td>
                  <td className="whitespace-nowrap px-2 pt-[2vh] text-right font-extrabold tabular-nums" style={{ color: cor }}>
                    {slide.total.valor}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          {/* Celular: um cartão por linha */}
          <div className="mt-[3vh] space-y-3 md:hidden">
            {slide.linhas.map((l) => (
              <div key={l[0]} className="rounded-2xl border border-agrega-line-strong bg-white p-4">
                <p className="font-display font-bold text-agrega-ink">{l[0]}</p>
                <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
                  {l.slice(1).map((v, i) => (
                    <div key={slide.colunas[i + 1]}>
                      <dt className="text-[13px] text-agrega-muted">{slide.colunas[i + 1]}</dt>
                      <dd className="text-[15px] font-semibold tabular-nums text-agrega-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 px-1 font-bold text-agrega-ink">
              <span>{slide.total.rotulo}</span>
              <span className="text-lg tabular-nums" style={{ color: cor }}>
                {slide.total.valor}
              </span>
            </div>
          </div>
        </div>
      );
    }

    case "colunas":
      return (
        <div className="w-full max-w-[1200px]">
          <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
          <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
            <Rico texto={slide.titulo} />
          </h2>
          {slide.texto && (
            <p className="mt-[2vh] max-w-[900px] leading-relaxed text-agrega-muted" style={{ fontSize: T.texto }}>
              {slide.texto}
            </p>
          )}
          <div className="mt-[4vh] grid gap-3 md:grid-cols-2 lg:gap-4">
            {slide.colunas.map((c) => {
              const Icone = c.pendente ? Clock : Check;
              return (
                <div key={c.titulo} className={`flex flex-col rounded-2xl border border-agrega-line-strong p-4 lg:p-6 ${c.pendente ? "border-dashed" : "bg-white"}`}>
                  <p className="font-display font-bold leading-tight text-agrega-ink" style={{ fontSize: "clamp(18px, 0.9vw + 1.1vh, 30px)" }}>
                    {c.titulo}
                  </p>
                  {c.texto && (
                    <p className="mt-2 leading-snug text-agrega-muted" style={{ fontSize: "clamp(14px, 0.5vw + 0.8vh, 20px)" }}>
                      {c.texto}
                    </p>
                  )}
                  <ul className="mt-[2vh] space-y-[1.2vh]">
                    {c.itens.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-agrega-ink" style={{ fontSize: "clamp(15px, 0.6vw + 0.8vh, 22px)" }}>
                        <Icone className="mt-[0.2em] shrink-0" size={18} strokeWidth={2.5} style={{ color: c.pendente ? "#7A4A00" : cor }} />
                        <span className="leading-snug">{i}</span>
                      </li>
                    ))}
                  </ul>
                  {c.erp && (
                    // O botão abre o sistema e não muda de slide.
                    <div className="mt-auto pt-[2.5vh]" data-interativo>
                      <a
                        href={`${ERP}${c.erp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-11 items-center gap-2 rounded-full px-5 font-semibold text-white hover:opacity-90"
                        style={{ fontSize: "clamp(14px, 0.5vw + 0.7vh, 18px)", background: cor }}
                      >
                        Abrir no Agrega ERP <ExternalLink size={16} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );

    case "telaPiloto":
      return <TelaPiloto slide={slide} abrir={abrir} />;

    case "mapa":
      return (
        <MapaObras
          cor={cor}
          texto={slide.texto}
          titulo={
            <>
              <Rotulo cor={cor}>{slide.rotulo}</Rotulo>
              <h2 className="mt-[2vh] font-display font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink" style={{ fontSize: T.titulo }}>
                <Rico texto={slide.titulo} />
              </h2>
            </>
          }
        />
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

const escuro = (s: Slide) => s.tipo === "segmentos" || s.tipo === "fechamento" || s.tipo === "telaPiloto";

export default function ApresentacaoSlides({ apresentacao, video }: { apresentacao: Apresentacao; video?: Video }) {
  const total = apresentacao.slides.length;
  // Depois dos slides vêm os detalhes: só abrem por clique e ficam fora da sequência das setas.
  const telas = useMemo<Slide[]>(() => [...apresentacao.slides, ...(apresentacao.detalhes ?? [])], [apresentacao]);
  const posicaoDoId = useCallback((id: string) => telas.findIndex((t) => t.tipo === "telaPiloto" && t.id === id), [telas]);
  /** Posição na contagem: a de um detalhe é a da tela de onde ele abre. */
  const posicaoDe = useCallback(
    (n: number) => {
      const t = telas[n];
      return t.tipo === "telaPiloto" && t.volta ? posicaoDoId(t.volta) : n;
    },
    [telas, posicaoDoId]
  );
  const cor = marcaPorId(apresentacao.produto)?.cor ?? AZUL;
  const [atual, setAtual] = useState(0);
  const [videoAberto, setVideoAberto] = useState(false);
  const [telaCheia, setTelaCheia] = useState(false);
  const [podeTelaCheia, setPodeTelaCheia] = useState(false);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const arrastou = useRef(false);

  const ir = useCallback((n: number) => setAtual(Math.min(total - 1, Math.max(0, n))), [total]);
  const abrir = useCallback(
    (id: string) => {
      const n = posicaoDoId(id);
      if (n >= 0) setAtual(n);
    },
    [posicaoDoId]
  );
  const proximo = useCallback(() => setAtual((a) => Math.min(total - 1, posicaoDe(a) + 1)), [total, posicaoDe]);
  const anterior = useCallback(() => setAtual((a) => (posicaoDe(a) !== a ? posicaoDe(a) : Math.max(0, a - 1))), [posicaoDe]);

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
    window.history.replaceState(null, "", `#${posicaoDe(atual) + 1}`);
  }, [atual, posicaoDe]);

  const alternarTelaCheia = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (videoAberto) {
        if (e.key === "Escape") setVideoAberto(false);
        return;
      }
      // Enter e espaço dentro do mapa acionam o botão do mapa, não o próximo slide.
      if ((e.key === "Enter" || e.key === " ") && (e.target as HTMLElement).closest?.("[data-interativo]")) return;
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
  }, [proximo, anterior, ir, total, alternarTelaCheia, videoAberto]);

  // As imagens das telas são carregadas antes, para o clique abrir na hora.
  useEffect(() => {
    telas.forEach((t) => {
      if (t.tipo === "telaPiloto") new Image().src = enderecoArquivo(t.imagem);
    });
  }, [telas]);

  const slide = telas[atual];
  const posicao = posicaoDe(atual);
  const telaInteira = slide.tipo === "telaPiloto";
  const doSite = apresentacao.videoDoSite;
  const temVideo = Boolean(doSite || video);
  /** Apresentação no visual novo do site: o slide ocupa a tela toda e traz o próprio fundo. */
  const novo = apresentacao.visual === "novo" && temVisualNovo(slide);
  const fundoEscuro = novo ? noiteInteira(slide) : escuro(slide);
  /** No mapa e nas telas com áreas de clique, tocar ou deslizar na tela não muda de slide: só os botões de baixo e o teclado. */
  const interativo = slide.tipo === "mapa" || (slide.tipo === "telaPiloto" && Boolean(slide.cliques));

  return (
    <div
      className={`fixed inset-0 z-[100] flex select-none flex-col ${telaInteira ? "bg-[#1c1f26]" : novo ? fundoNovo(slide) : fundoEscuro ? "bg-[#0E1B2E]" : "bg-agrega-surface"}`}
      style={{ height: "100dvh" }}
      onTouchStart={(e) => {
        if (videoAberto || interativo) return;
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
        <div className="h-full transition-all duration-300" style={{ width: `${((posicao + 1) / total) * 100}%`, background: apresentacao.visual === "novo" ? "#C9A24B" : cor }} />
      </div>

      {/* Slide: toque na direita avança, na esquerda volta */}
      <div
        className={`relative flex flex-1 overflow-y-auto ${interativo ? "" : "cursor-pointer"}`}
        onClick={(e) => {
          if (interativo) return;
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
          className={novo ? "flex min-h-full w-full self-start" : `m-auto flex w-full justify-center ${telaInteira ? "" : "px-[6vw] py-[6vh]"}`}
          style={{ animation: "entraSlide .35s ease-out" }}
        >
          {novo ? <SlideNovo slide={slide} produto={apresentacao.produto} /> : <ConteudoSlide slide={slide} cor={cor} abrir={abrir} />}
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
          <span className="min-w-[56px] whitespace-nowrap text-center font-mono tabular-nums">
            {posicao + 1} / {total}
          </span>
          <button type="button" onClick={proximo} disabled={posicao === total - 1} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 disabled:opacity-30" aria-label="Próximo slide">
            <ChevronRight size={22} />
          </button>
        </div>
        <div className="flex items-center gap-1">
          {temVideo && (
            <button
              type="button"
              onClick={() => setVideoAberto(true)}
              className="flex h-10 items-center gap-1.5 rounded-full px-3 hover:bg-black/5"
              aria-label="Ver o vídeo de apresentação"
            >
              <Play size={18} /> <span className="hidden sm:inline">Vídeo</span>
            </button>
          )}
          {podeTelaCheia ? (
            <button type="button" onClick={alternarTelaCheia} className="flex h-10 items-center gap-1.5 rounded-full px-3 hover:bg-black/5" aria-label="Tela cheia">
              {telaCheia ? <Minimize size={18} /> : <Maximize size={18} />} <span className="hidden sm:inline">{telaCheia ? "Sair da tela cheia" : "Tela cheia"}</span>
            </button>
          ) : (
            !temVideo && <span className="w-10" />
          )}
        </div>
      </div>

      {/* Vídeo de apresentação por cima dos slides */}
      {temVideo && videoAberto && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0E1B2E]/95 px-4 py-6" role="dialog" aria-label={doSite?.titulo ?? video?.titulo}>
          <div className="w-full" style={{ maxWidth: "min(1100px, calc((100dvh - 140px) * 16 / 9))" }}>
            {doSite ? <VideoDoSite video={doSite} tocar /> : video && <VideoYoutube video={video} grande />}
          </div>
          <button
            type="button"
            onClick={() => setVideoAberto(false)}
            className="flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
          >
            <X size={18} /> Voltar aos slides
          </button>
        </div>
      )}
    </div>
  );
}
