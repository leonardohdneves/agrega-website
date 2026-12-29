"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import Logo from "@/components/Logo";
import AnelConecta from "@/components/site/AnelConecta";
import Desenho from "@/components/site/Desenho";
import Gravura, { Roseta } from "@/components/site/Gravura";
import { marcellus } from "@/components/site/fonte";
import type { Slide } from "@/lib/apresentacoes";
import { marcaConecta, marcaPorId } from "@/lib/marcasApresentacoes";
import { ERP } from "@/lib/obrasExemplo";
import { produtos } from "@/lib/produtos";
import "@/app/conecta/conecta.css";
import "@/components/site/site.css";
import "./slideNovo.css";

// Slides no visual novo do site (azul-noite, dourado e gravuras), para as apresentações com `visual: "novo"`.
// As cores e as gravuras vêm de app/conecta/conecta.css e components/site. Aqui fica só o que é próprio dos slides.

const TIPOS = ["capa", "texto", "produtos", "produto", "passos", "colunas", "segmentos", "fechamento"];
/** Os tipos de slide já desenhados no visual novo. Os outros continuam no visual antigo. */
export const temVisualNovo = (s: Slide) => TIPOS.includes(s.tipo);
/** Slides de fundo azul-noite inteiro, com os botões de baixo em branco. */
export const noiteInteira = (s: Slide) => s.tipo === "capa" || s.tipo === "fechamento";
/** Cor de trás dos botões de baixo, a mesma do slide. */
export const fundoNovo = (s: Slide) => (noiteInteira(s) ? "bg-[#081B31]" : s.tipo === "passos" || s.tipo === "segmentos" ? "bg-[#F4F6F8]" : "bg-white");

/** No visual novo o destaque do título é o próprio tipo de letra: os ** ficam de fora. */
const limpo = (t: string) => t.replaceAll("**", "");

/* eslint-disable @next/next/no-img-element */
function Marca({ id, escuro = false }: { id?: string; escuro?: boolean }) {
  if (id === marcaConecta.id) return <img className="ap-logo" src={`/conecta/logo-${escuro ? "escuro" : "claro"}.svg`} alt={marcaConecta.nome} width={217} height={30} />;
  const marca = marcaPorId(id);
  if (!marca) return <Logo tamanho={44} escuro={escuro} />;
  return (
    <p className="ap-marca">
      <img src={marca.icone} alt="" />
      {marca.nome}
    </p>
  );
}

/** O anel da página inicial, aqui só como desenho: os links dele não abrem no meio da apresentação. */
function Anel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.setAttribute("inert", ""), []);
  return (
    <div className="ap-anel" ref={ref}>
      <AnelConecta />
    </div>
  );
}

/** "Agrega Hub: a coordenação" vira o ícone e o nome do app, com o resto embaixo. */
function Item({ texto }: { texto: string }) {
  const p = produtos.find((x) => texto.startsWith(`${x.nome}: `));
  if (!p) return <li>{texto}</li>;
  return (
    <li className="ap-app">
      <img src={p.icone} alt="" />
      <span>
        <b>{p.nome}</b>
        {texto.charAt(p.nome.length + 2).toUpperCase() + texto.slice(p.nome.length + 3)}
      </span>
    </li>
  );
}

function Conteudo({ slide, produto }: { slide: Slide; produto?: string }): ReactNode {
  switch (slide.tipo) {
    case "capa":
      return (
        <>
          <div>
            <Marca id={slide.produto} escuro />
            <p className="ap-rotulo">{slide.rotulo}</p>
            <h1>{limpo(slide.titulo)}</h1>
            <p className="ap-texto">{slide.texto}</p>
          </div>
          {slide.produto === marcaConecta.id ? (
            <img className="ap-arte" src="/conecta/gravura.svg" alt="" width={642} height={552} />
          ) : slide.produto ? (
            <Desenho className="ap-arte">
              <Gravura app={slide.produto} onde="slide" />
            </Desenho>
          ) : (
            <Anel />
          )}
        </>
      );

    case "texto":
      return (
        <>
          <div className="ap-painel">
            <div>
              {slide.produto && <Marca id={slide.produto} escuro />}
              <p className="ap-rotulo">{slide.rotulo}</p>
              <h2>{limpo(slide.titulo)}</h2>
              {slide.texto && <p className="ap-texto">{slide.texto}</p>}
            </div>
          </div>
          {slide.itens && (
            <ul className="ap-lista">
              {slide.itens.map((i) => (
                <Item key={i.texto} texto={i.texto} />
              ))}
            </ul>
          )}
        </>
      );

    case "produtos":
      return (
        <div>
          <p className="ap-rotulo">{slide.rotulo}</p>
          <h2>{limpo(slide.titulo)}</h2>
          <p className="ap-texto">{slide.texto}</p>
          <ul className="ap-frentes">
            {produtos.map((p) => (
              <li key={p.id}>
                <Desenho>
                  <Gravura app={p.id} onde="slide" />
                </Desenho>
                <h3>{p.nome}</h3>
                <p>{p.resumo}</p>
              </li>
            ))}
          </ul>
          <div className="ap-faixa">
            <Marca id={marcaConecta.id} escuro />
            <p>{slide.conecta}</p>
          </div>
        </div>
      );

    case "produto": {
      const p = produtos.find((x) => x.id === slide.id);
      if (!p) return null;
      return (
        <>
          <Desenho className="ap-painel">
            <Gravura app={p.id} onde="slide" />
          </Desenho>
          <div className="ap-ficha">
            <Marca id={p.id} />
            <p className="ap-rotulo">{p.descricao.split(".")[0]}</p>
            <h2>{p.resumo}</h2>
            <p className="ap-texto">{p.descricao}</p>
            <ul className="ap-lista">
              {p.recursos.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {slide.extra && (
              <div className="ap-extra">
                <h3>{slide.extra.rotulo}</h3>
                <p>{slide.extra.texto}</p>
                <p className="ap-selos">
                  {slide.extra.itens.map((i) => (
                    <span key={i} className="cx-selo">
                      {i}
                    </span>
                  ))}
                </p>
              </div>
            )}
          </div>
        </>
      );
    }

    case "passos": {
      const comGravura = slide.passos.every((p) => p.gravura);
      return (
        <div>
          <p className="ap-rotulo">{slide.rotulo}</p>
          <h2>{limpo(slide.titulo)}</h2>
          {slide.texto && <p className="ap-texto">{slide.texto}</p>}
          <ol className={`${comGravura ? "ap-quem" : "ap-trilha"} ap-${slide.passos.length}`}>
            {slide.passos.map((p) => (
              <li key={p.titulo} className={p.pendente ? "ap-pendente" : undefined}>
                {comGravura && <img src={`/conecta/${p.gravura}.svg`} alt="" width={304} height={304} />}
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    }

    case "colunas":
      return (
        <div>
          <p className="ap-rotulo">{slide.rotulo}</p>
          <h2>{limpo(slide.titulo)}</h2>
          {slide.texto && <p className="ap-texto">{slide.texto}</p>}
          <div className="ap-colunas">
            {slide.colunas.map((c) => (
              <section key={c.titulo} className={c.pendente ? "ap-pendente" : undefined}>
                <h3>{c.titulo}</h3>
                {c.texto && <p>{c.texto}</p>}
                <ul className="ap-lista">
                  {c.itens.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                {c.erp && (
                  // O botão abre o sistema e não muda de slide.
                  <a data-interativo className="cx-btn cx-azul" href={`${ERP}${c.erp}`} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                    Abrir no Agrega ERP <ExternalLink size={16} />
                  </a>
                )}
              </section>
            ))}
          </div>
        </div>
      );

    case "segmentos":
      return (
        <>
          <div>
            <p className="ap-rotulo">{slide.rotulo}</p>
            <h2>{limpo(slide.titulo)}</h2>
          </div>
          <ul>
            {slide.itens.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </>
      );

    case "fechamento":
      return (
        <>
          <Roseta />
          <div>
            <Marca id={produto} escuro />
            <p className="ap-rotulo">{slide.rotulo}</p>
            <h2>{limpo(slide.titulo)}</h2>
            <p className="ap-texto">{slide.texto}</p>
            <ul className="ap-contato">
              {slide.contato.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </>
      );

    default:
      return null;
  }
}

export default function SlideNovo({ slide, produto }: { slide: Slide; produto?: string }) {
  return (
    <div className={`cx ag-site ap ap-s-${slide.tipo} ${marcellus.variable}`}>
      <Conteudo slide={slide} produto={produto} />
    </div>
  );
}
