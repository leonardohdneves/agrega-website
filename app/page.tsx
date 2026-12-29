import Link from "next/link";
import VideoYoutube from "@/components/VideoYoutube";
import AnelConecta from "@/components/site/AnelConecta";
import Desenho from "@/components/site/Desenho";
import Gravura, { Roseta } from "@/components/site/Gravura";
import { Icone } from "@/components/site/MarcaSite";
import MolduraSite from "@/components/site/MolduraSite";
import Perguntas from "@/components/site/Perguntas";
import { linkDoProduto } from "@/lib/pacotes";
import { dataPorExtenso, posts } from "@/lib/posts";
import { conecta, produtos, type Produto } from "@/lib/produtos";
import { videoDestaque, videosPublicados } from "@/lib/videos";

export const metadata = { alternates: { canonical: "/" } };

const segmentos = [
  "Construtoras",
  "Incorporadoras",
  "Concreteiras",
  "Escritórios de projeto",
  "Coordenação BIM",
  "Gerenciadoras de obra",
];

const faqs = [
  {
    pergunta: "Quanto custa?",
    resposta: "O preço depende do produto, do plano e do tamanho da empresa. Fale com o time para receber uma proposta.",
  },
  { pergunta: "Como funciona a contratação?", resposta: "Você escolhe os apps e o número de usuários na página de contratação, paga a implantação junto com a primeira mensalidade e começa a usar com o acompanhamento do time." },
  { pergunta: "Preciso de treinamento?", resposta: "A implantação inclui acompanhamento do time." },
  { pergunta: "Integra com meus sistemas?", resposta: "Fale com o time para avaliar a integração." },
];

const erp = produtos.find((p) => p.id === "construtoras")!;
const outros = produtos.filter((p) => p !== erp);

// As gravuras são as da página do Conecta.
const perfisDoConecta = [
  ["investidores", "Investidores"],
  ["terrenistas", "Terrenistas"],
  ["construtoras", "Construtoras"],
  ["equipe", "Equipe técnica"],
];

function Resumo({ p }: { p: Produto }) {
  return (
    <div>
      <h3 className="ag-nome">
        <Icone src={p.icone} />
        <span>{p.nome}</span>
        {p.novo && <span className="cx-selo">Novo</span>}
      </h3>
      <ul className="ag-lista">
        {p.recursos.slice(0, 4).map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <Link href={linkDoProduto(p.id)} className="cx-seta" aria-label={`Saiba mais sobre o ${p.nome}`}>
        Saiba mais
      </Link>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element */
export default function Home() {
  const recentes = [...posts].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 3);

  return (
    <MolduraSite>
      {/* Topo */}
      <section className="cx-topo ag-topo">
        <div className="cx-larg cx-topo-grade">
          <div>
            <h1>Gestão de obras, terrenos, vendas, frotas e projetos conectada num só lugar.</h1>
            <p className="cx-chamada">
              Seis produtos: cinco com a mesma base de dados, feitos para quem constrói, incorpora, vende imóveis,
              entrega concreto e coordena projetos, e o Agrega Vista, que mostra o projeto em tamanho real na obra.
            </p>
            <div className="cx-acoes">
              <Link href="/contato" className="cx-btn cx-ouro">
                Agendar demonstração
              </Link>
              <Link href="/produtos" className="cx-btn cx-linha">
                Ver os produtos
              </Link>
            </div>
            <p className="cx-nota">Software para a construção civil</p>
          </div>
          <AnelConecta />
        </div>
      </section>

      {/* Conecta */}
      <section className="ag-conecta">
        <div className="cx-larg">
          <div>
            <h2>
              <Icone src={conecta.icone} />
              <span>Agrega Conecta</span>
            </h2>
            <p className="ag-conecta-titulo">{conecta.titulo}</p>
            <p>{conecta.texto}</p>
            <div className="cx-acoes">
              <Link href={conecta.href} className="cx-btn cx-azul">
                Conhecer o Conecta
              </Link>
            </div>
          </div>
          <ul>
            {perfisDoConecta.map(([img, nome]) => (
              <li key={img}>
                <img src={`/conecta/${img}.svg`} alt="" width={200} height={200} />
                {nome}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vídeo de apresentação: só aparece quando o vídeo tiver o código do YouTube em lib/videos.ts */}
      {videoDestaque && (
        <section className="cx-sec">
          <div className="cx-larg">
            <h2>{videoDestaque.titulo}</h2>
            <p className="cx-chamada">{videoDestaque.resumo}</p>
            <div className="ag-video">
              <VideoYoutube video={videoDestaque} grande />
            </div>
            {videosPublicados.length > 1 && (
              <div className="ag-fim">
                <Link href="/videos" className="cx-btn cx-linha cx-escura">
                  Ver todos os vídeos
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Produtos */}
      <section className="cx-sec">
        <div className="cx-larg">
          <h2>Uma plataforma, seis frentes da construção.</h2>
          <Desenho como="article" className="cx-investidor ag-erp">
            <Gravura app={erp.id} onde="lista" />
            <Resumo p={erp} />
          </Desenho>
          <div className="ag-frentes">
            {outros.map((p) => (
              <Desenho como="article" key={p.id}>
                <Gravura app={p.id} onde="lista" />
                <Resumo p={p} />
              </Desenho>
            ))}
            <div className="ag-todos">
              <Link href="/produtos" className="cx-btn cx-azul">
                Todos os detalhes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="cx-sec cx-nevoa">
        <div className="cx-larg ag-sobre">
          <div className="ag-foto">
            <img src="/sobre/grua.jpg" alt="Grua trabalhando no topo de um edifício em construção" />
          </div>
          <div>
            <p className="ag-dito">
              Feito por quem conhece a obra. O Agrega nasceu da engenharia e da arquitetura para resolver o que o
              software genérico não resolve: <em>orçamento que vira cronograma</em>,{" "}
              <em>viabilidade antes de comprar o terreno</em>, <em>custo por betoneira</em> e{" "}
              <em>projetos compatibilizados</em>.
            </p>
            <div className="ag-fim">
              <Link href="/sobre" className="cx-btn cx-linha cx-escura">
                Mais sobre o Agrega
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo de produção */}
      <section className="cx-sec cx-noite">
        <div className="cx-larg cx-duas cx-meio">
          <div>
            <h2>Canteiro vertical: da engenharia para a produção</h2>
            <p>
              O Agrega tem um módulo de produção que verticaliza o canteiro: as ordens de serviço (OS) de controle de
              produção das centrais e da grua saem da engenharia direto para a equipe, acompanhadas num kanban de OS.
            </p>
            <div className="cx-acoes">
              <Link href="/produtos#construtoras" className="cx-btn cx-ouro">
                Conheça o módulo
              </Link>
            </div>
          </div>
          <ul className="cx-pontos">
            {["OS das centrais de concreto", "OS da grua", "Kanban de OS"].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Blog */}
      <section className="cx-sec">
        <div className="cx-larg">
          <h2>Conteúdo para quem constrói</h2>
          <div className="ag-tres">
            {recentes.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`}>
                <small>{p.categoria}</small>
                <h3>{p.titulo}</h3>
                <p>{p.resumo}</p>
                <span>{dataPorExtenso(p.data)}</span>
              </Link>
            ))}
          </div>
          <div className="ag-fim">
            <Link href="/blog" className="cx-btn cx-linha cx-escura">
              Ver todos os posts
            </Link>
          </div>
        </div>
      </section>

      {/* Para quem é */}
      <section className="cx-sec cx-nevoa">
        <div className="cx-larg cx-duas ag-quem">
          <div>
            <h2>Feito para quem constrói e projeta</h2>
            <div className="cx-acoes">
              <Link href="/contato" className="cx-btn cx-azul">
                Falar com o time
              </Link>
            </div>
          </div>
          <ul>
            {segmentos.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cx-sec">
        <Perguntas itens={faqs} />
      </section>

      {/* Chamada final */}
      <section className="cx-sec cx-noite cx-final ag-final">
        <div className="cx-larg">
          <Roseta />
          <div className="ag-texto">
            <h2>Quer ver o Agrega na prática?</h2>
            <p>Uma conversa rápida para entender a operação e mostrar o produto certo, com os dados da sua empresa.</p>
            <div className="cx-acoes">
              <Link href="/contato" className="cx-btn cx-ouro">
                Agendar demonstração
              </Link>
              <a href="mailto:contato@agregaerp.com.br" className="cx-btn cx-linha">
                contato@agregaerp.com.br
              </a>
            </div>
          </div>
        </div>
      </section>
    </MolduraSite>
  );
}
