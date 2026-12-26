"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, MapPin } from "lucide-react";
import { enderecoArquivo } from "@/lib/arquivosApresentacoes";
import { ALTURA_MAPA, CONTORNO_TOCANTINS, ERP, LARGURA_MAPA, obras, regioes, type DetalheObra, type ObraExemplo } from "@/lib/obrasExemplo";

const VERMELHO = "#B42318";

const F = {
  titulo: "clamp(20px, 1.5vw + 1.2vh, 38px)",
  nome: "clamp(16px, 0.7vw + 0.8vh, 23px)",
  texto: "clamp(14px, 0.45vw + 0.7vh, 18px)",
  valor: "clamp(15px, 0.9vw + 0.9vh, 28px)",
};

type Aba = "contrato" | "medicao" | "andamento" | "fotos";

/** Só entram as partes que a obra tem. Na administração direta, o contrato é o do fornecedor. */
function abasDaObra(o: ObraExemplo): { id: Aba; nome: string }[] {
  const d = o.detalhe;
  if (!d) return [];
  return [
    { id: "contrato", nome: o.direta ? "Fornecedor" : "Contrato" },
    { id: "medicao", nome: o.direta ? "Medição da entrega" : "Medição" },
    ...(d.andamento ? [{ id: "andamento" as const, nome: "Andamento" }] : []),
    ...(d.fotos ? [{ id: "fotos" as const, nome: "Fotos" }] : []),
  ];
}

function Situacao({ obra }: { obra: ObraExemplo }) {
  const c = obra.alerta ? VERMELHO : "#15803D";
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold" style={{ fontSize: F.texto, color: c }}>
      <span className="h-2 w-2 rounded-full" style={{ background: c }} />
      {obra.situacao}
    </span>
  );
}

function Voltar({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-agrega-line-strong bg-white pl-3 pr-5 font-semibold text-agrega-ink hover:bg-agrega-line"
      style={{ fontSize: F.texto }}
    >
      <ChevronLeft size={18} /> {children}
    </button>
  );
}

function Numeros({ numeros }: { numeros: ObraExemplo["resumo"] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {numeros.map((n) => (
        <div key={n.rotulo} className="rounded-2xl border border-agrega-line-strong bg-white p-3 lg:p-4">
          <dt className="leading-snug text-agrega-muted" style={{ fontSize: F.texto }}>
            {n.rotulo}
          </dt>
          <dd className={`mt-1 font-display font-bold leading-tight tabular-nums text-agrega-ink ${/\d/.test(n.valor) ? "whitespace-nowrap" : ""}`} style={{ fontSize: F.valor, color: n.alerta ? VERMELHO : undefined }}>
            {n.valor}
          </dd>
          {n.nota && (
            <dd className="mt-1 leading-snug text-agrega-muted" style={{ fontSize: F.texto }}>
              {n.nota}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

function ConteudoAba({ aba, d, cor }: { aba: Aba; d: DetalheObra; cor: string }) {
  if (aba === "contrato")
    return (
      <>
        <Numeros numeros={d.contrato.numeros} />
        {d.contrato.imagem && (
          <div className="mt-[2vh] flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={enderecoArquivo(d.contrato.imagem)} alt={d.contrato.alt ?? ""} className="h-auto max-h-[36vh] w-auto max-w-full rounded-2xl border border-agrega-line-strong bg-white" />
          </div>
        )}
        {d.contrato.saldos && (
          <ul className="mt-[2vh] rounded-2xl border border-agrega-line-strong bg-white px-4 py-2 lg:px-5" style={{ fontSize: F.texto }}>
            {d.contrato.saldos.map((s) => (
              <li key={s.material} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-agrega-line py-3 last:border-b-0">
                <span className="font-semibold text-agrega-ink">{s.material}</span>
                <span className="ml-auto tabular-nums text-agrega-muted">
                  {s.contratado} contratados, {s.entregue} entregues, <b className="font-bold text-agrega-ink">saldo de {s.saldo}</b>
                </span>
              </li>
            ))}
          </ul>
        )}
      </>
    );
  if (aba === "medicao")
    return (
      <>
        <div className="mb-[2vh] rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-5" style={{ fontSize: F.texto }}>
          <p className="font-display font-bold text-agrega-ink" style={{ fontSize: F.nome }}>
            {d.medicao.titulo}
          </p>
          <ul className="mt-2">
            {d.medicao.itens.map((i) => (
              <li key={i.servico} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-agrega-line py-2.5">
                <span className="font-semibold text-agrega-ink">{i.servico}</span>
                <span className="ml-auto tabular-nums text-agrega-muted">
                  {i.quantidade} × {i.preco} = <b className="font-bold text-agrega-ink">{i.valor}</b>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between gap-4 font-bold text-agrega-ink">
            {d.medicao.rotuloTotal ?? "Total desta medição"}
            <span className="tabular-nums" style={{ color: cor }}>
              {d.medicao.total}
            </span>
          </p>
        </div>
        <Numeros numeros={d.medicao.numeros} />
      </>
    );
  if (aba === "andamento" && d.andamento)
    return (
      <div className="rounded-2xl border border-agrega-line-strong bg-white p-4 lg:p-6" style={{ fontSize: F.texto }}>
        <p className="text-agrega-muted">{d.andamento.texto}</p>
        <ul className="mt-[2vh] space-y-[1.8vh]">
          {d.andamento.etapas.map((e) => (
            <li key={e.nome}>
              <p className="flex justify-between font-semibold text-agrega-ink">
                {e.nome}
                <span className="tabular-nums">{e.percentual.toLocaleString("pt-BR")}%</span>
              </p>
              <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-agrega-line-strong">
                <div className="h-full rounded-full" style={{ width: `${e.percentual}%`, background: cor }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {d.fotos?.map((f) => (
          <figure key={f.imagem} className="overflow-hidden rounded-2xl border border-agrega-line-strong bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={enderecoArquivo(f.imagem)} alt={f.legenda} className="block h-auto w-full" />
            <figcaption className="p-3 font-medium text-agrega-ink" style={{ fontSize: F.texto }}>
              {f.legenda}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-[2vh] text-agrega-muted" style={{ fontSize: F.texto }}>
        Desenhos ilustrativos, os mesmos do diário de exemplo. Na obra de verdade, são as fotos do diário e da medição.
      </p>
    </>
  );
}

/**
 * Mapa do Tocantins com obras de exemplo: cidade, lista de obras e obra.
 * Os toques aqui dentro não mudam de slide (ver o slide "mapa" em ApresentacaoSlides).
 */
export default function MapaObras({ titulo, texto, cor }: { titulo: React.ReactNode; texto: string; cor: string }) {
  const [regiao, setRegiao] = useState<string | null>(null);
  const [codigo, setCodigo] = useState<string | null>(null);
  const [aba, setAba] = useState<Aba>("contrato");
  const caixa = useRef<HTMLDivElement>(null);
  const primeira = useRef(true);

  // A cada passo, o foco e a rolagem voltam ao começo: Enter não muda de slide e a tela abre pelo topo.
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    caixa.current?.focus({ preventScroll: true });
    caixa.current?.scrollIntoView({ block: "start" });
  }, [regiao, codigo]);

  const cidade = regioes.find((r) => r.id === regiao);
  const obra = obras.find((o) => o.codigo === codigo);
  const verMapa = () => {
    setCodigo(null);
    setRegiao(null);
  };

  const aviso = (
    <p className="inline-flex items-center rounded-full bg-[#FEF3C7] px-3 py-1 font-semibold text-[#7A4A00]" style={{ fontSize: "clamp(12px, 0.35vw + 0.6vh, 16px)" }}>
      Obras, municípios das obras e valores fictícios
    </p>
  );

  if (obra && cidade)
    return (
      <div ref={caixa} tabIndex={-1} data-interativo className="w-full max-w-[1200px] outline-none">
        <div className="flex flex-wrap items-center gap-2">
          <Voltar onClick={() => setCodigo(null)}>Obras de {cidade.cidade}</Voltar>
          <Voltar onClick={verMapa}>Mapa</Voltar>
          {aviso}
        </div>
        <div className="mt-[2vh] flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2 className="font-display font-bold leading-tight text-agrega-ink" style={{ fontSize: F.titulo }}>
              {obra.nome}
            </h2>
            <p className="mt-1 text-agrega-muted" style={{ fontSize: F.texto }}>
              {obra.codigo} · {obra.municipio} (fictício) · {obra.direta ? "Administração direta" : `${obra.contratada} (fictícia)`}
            </p>
          </div>
          <Situacao obra={obra} />
        </div>
        {obra.detalhe ? (
          <>
            <div className="mt-[2vh] flex flex-wrap items-center gap-2" role="tablist" aria-label="Partes da obra">
              {abasDaObra(obra).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={aba === a.id}
                  onClick={() => setAba(a.id)}
                  className={`h-11 rounded-full px-4 font-semibold sm:px-5 ${aba === a.id ? "text-white" : "bg-white text-agrega-ink ring-1 ring-inset ring-agrega-line-strong hover:bg-agrega-line"}`}
                  style={{ fontSize: F.texto, background: aba === a.id ? cor : undefined }}
                >
                  {a.nome}
                </button>
              ))}
              <a
                href={`${ERP}${obra.direta ? "/sup/contratos" : "/sup/medicoes"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 font-semibold hover:bg-agrega-line sm:ml-auto"
                style={{ fontSize: F.texto, color: cor }}
              >
                Abrir o Agrega ERP <ExternalLink size={16} />
              </a>
            </div>
            <div className="mt-[2vh]" role="tabpanel">
              <ConteudoAba aba={aba} d={obra.detalhe} cor={cor} />
            </div>
          </>
        ) : (
          <div className="mt-[3vh]">
            {obra.resumo.length > 0 && <Numeros numeros={obra.resumo} />}
            <p className="mt-[2vh] text-agrega-muted" style={{ fontSize: F.texto }}>
              Resumo de exemplo. Em Palmas, a escola e o centro de convivência abrem completos.
            </p>
          </div>
        )}
      </div>
    );

  const daCidade = obras.filter((o) => o.regiao === regiao);
  return (
    <div ref={caixa} tabIndex={-1} data-interativo className="grid w-full max-w-[1200px] items-center gap-[3vh] outline-none md:grid-cols-[1.15fr_1fr] md:gap-12">
      <div>
        {cidade ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <Voltar onClick={verMapa}>Mapa</Voltar>
              {aviso}
            </div>
            <h2 className="mt-[2.5vh] font-display font-bold leading-tight text-agrega-ink" style={{ fontSize: F.titulo }}>
              Obras na região de {cidade.cidade}
            </h2>
            <ul className="mt-[2.5vh] space-y-3">
              {daCidade.map((o) => (
                <li key={o.codigo}>
                  <button
                    type="button"
                    onClick={() => {
                      setAba("contrato");
                      setCodigo(o.codigo);
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl border border-agrega-line-strong bg-white p-4 text-left hover:border-agrega-blue lg:p-5"
                  >
                    <span>
                      <span className="block font-display font-bold leading-snug text-agrega-ink" style={{ fontSize: F.nome }}>
                        {o.nome}
                      </span>
                      <span className="mt-1 block text-agrega-muted" style={{ fontSize: F.texto }}>
                        {o.codigo} · {o.municipio} (fictício) · {o.direta ? "Administração direta" : "Obra contratada"}
                      </span>
                      <span className="mt-1 block">
                        <Situacao obra={o} />
                      </span>
                    </span>
                    <ChevronRight className="shrink-0" size={24} style={{ color: cor }} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            {titulo}
            <p className="mb-[2.5vh] mt-[2vh] leading-relaxed text-agrega-muted" style={{ fontSize: "clamp(15px, 0.8vw + 0.9vh, 26px)" }}>
              {texto}
            </p>
            {aviso}
          </>
        )}
      </div>

      {/* No celular, a lista toma o lugar do mapa */}
      <div className={`justify-center ${cidade ? "hidden md:flex" : "flex"}`}>
        <div className="relative h-[52vh] md:h-[74vh]" style={{ aspectRatio: `${LARGURA_MAPA} / ${ALTURA_MAPA}` }}>
          <svg viewBox={`-4 -4 ${LARGURA_MAPA + 8} ${ALTURA_MAPA + 8}`} className="h-full w-full" role="img" aria-label="Mapa do Tocantins">
            <path d={CONTORNO_TOCANTINS} fill={`${cor}1F`} stroke={cor} strokeWidth={3} strokeLinejoin="round" />
          </svg>
          {regioes.map((r) => {
            const quantas = obras.filter((o) => o.regiao === r.id).length;
            const ativa = r.id === regiao;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegiao(r.id)}
                aria-pressed={ativa}
                aria-label={`${r.cidade}: ${quantas} ${quantas === 1 ? "obra" : "obras"}`}
                className="absolute flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-full bg-white/70 pr-3 hover:bg-white"
                // A ponta do alfinete (centro da base do ícone de 32 px) fica na posição da cidade.
                style={{ left: `${(r.x / LARGURA_MAPA) * 100}%`, top: `${(r.y / ALTURA_MAPA) * 100}%`, transform: "translate(-16px, -36px)" }}
              >
                <MapPin size={32} strokeWidth={2} color="#FFFFFF" fill={ativa ? "#C2410C" : cor} className="shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block font-display font-bold text-agrega-ink" style={{ fontSize: F.nome }}>
                    {r.cidade}
                  </span>
                  <span className="block font-medium text-agrega-muted" style={{ fontSize: "clamp(12px, 0.35vw + 0.6vh, 16px)" }}>
                    {quantas} {quantas === 1 ? "obra" : "obras"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
