import Link from "next/link";
import { ArrowRight } from "lucide-react";
import OrbitaApps from "@/components/OrbitaApps";
import SeloGiratorio from "@/components/SeloGiratorio";
import VideoYoutube from "@/components/VideoYoutube";
import { videoDestaque, videosPublicados } from "@/lib/videos";
import { produtos } from "@/lib/produtos";
import { linkDoProduto } from "@/lib/pacotes";
import { dataPorExtenso, posts } from "@/lib/posts";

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

const corDoProduto = Object.fromEntries(produtos.map((p) => [p.id, p.cor]));

export default function Home() {
  const recentes = [...posts].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 3);

  return (
    <>
      {/* Topo */}
      <section className="hero-diagonal -mt-[84px] overflow-hidden border-b border-agrega-line px-6 pb-24 pt-[160px] md:pt-[192px]">
        <div className="mx-auto max-w-6xl">
          <p className="rotulo">Software para a construção civil</p>
          <h1 className="titulo-hero mt-5 max-w-[860px] font-display text-[40px] font-light leading-[1.12] tracking-[-0.02em] text-agrega-ink sm:text-[52px] md:text-[60px]">
            Gestão de <b>obras</b>, <b>terrenos</b>, <b>vendas</b>, <b>frotas</b> e <b>projetos</b> conectada num <b>só lugar</b>.
          </h1>
          <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-agrega-muted">
            Cinco produtos com a mesma base de dados, feitos para quem constrói, incorpora, vende imóveis, entrega concreto
            e coordena projetos. E o Agrega Vista, que mostra o projeto em tamanho real na obra.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contato" className="btn-primario h-[54px] px-9">
              Agendar demonstração <ArrowRight size={18} />
            </Link>
            <Link href="/produtos" className="btn-contorno h-[54px] px-9">
              Ver os produtos
            </Link>
          </div>
        </div>
        <div className="mt-20 md:mt-24">
          <OrbitaApps />
        </div>
      </section>

      {/* Vídeo de apresentação: só aparece quando o vídeo tiver o código do YouTube em lib/videos.ts */}
      {videoDestaque && (
        <section className="border-b border-agrega-line px-6 py-24 md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-[720px] text-center">
              <p className="rotulo">Em vídeo</p>
              <h2 className="titulo-secao mt-4">
                <b>{videoDestaque.titulo}</b>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-agrega-muted">{videoDestaque.resumo}</p>
            </div>
            <div className="mt-12">
              <VideoYoutube video={videoDestaque} grande />
            </div>
            {videosPublicados.length > 1 && (
              <div className="mt-10 flex justify-center">
                <Link href="/videos" className="btn-contorno px-9">
                  Ver todos os vídeos
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Produtos */}
      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-[720px]">
            <p className="rotulo">Produtos</p>
            <h2 className="titulo-secao mt-4">
              Uma plataforma, <b>seis frentes</b> da construção.
            </h2>
          </div>
          <div className="mt-14 grid border-l border-t border-agrega-line-strong sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((p) => {
              return (
                <Link
                  key={p.id}
                  href={linkDoProduto(p.id)}
                  className="group relative flex flex-col border-b border-r border-agrega-line-strong px-7 pb-9 pt-10 transition hover:bg-agrega-surface"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition group-hover:scale-x-100"
                    style={{ background: p.cor }}
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.icone} alt="" aria-hidden="true" className="h-14 w-14 rounded-2xl shadow-md shadow-black/10" />
                    {p.novo && (
                      <span className="rounded-full bg-agrega-hub-dark px-3 py-1 text-xs font-semibold text-white">Novo</span>
                    )}
                  </div>
                  <h3 className="mt-7 font-display text-[22px] font-bold text-agrega-ink">{p.nome.replace("Agrega ", "")}</h3>
                  <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.14em]" style={{ color: p.corTexto ?? p.cor }}>
                    Agrega {p.nome.replace("Agrega ", "")}
                  </p>
                  <ul className="mt-6 space-y-2 text-[15px] text-agrega-muted">
                    {p.recursos.slice(0, 4).map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <span className="mt-auto pt-8 text-[15px] font-semibold text-agrega-blue">
                    Saiba mais <span className="inline-block transition group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/produtos" className="btn-contorno px-9">
              Todos os detalhes
            </Link>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="relative overflow-hidden border-y border-agrega-line">
        <div
          className="pointer-events-none absolute -right-48 top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,92,255,0.12), rgba(124,92,255,0) 65%)" }}
          aria-hidden="true"
        />
        <div className="relative grid md:grid-cols-[1fr_minmax(0,1.15fr)]">
          {/* Foto real: grua em obra vertical */}
          <div className="relative min-h-[320px] overflow-hidden border-agrega-line bg-[#DDE5F0] md:min-h-[560px] md:border-r">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sobre/grua.jpg"
              alt="Grua trabalhando no topo de um edifício em construção"
              className="absolute inset-0 h-full w-full object-cover object-[38%_70%]"
            />
          </div>

          <div className="flex flex-col gap-10 px-6 py-20 md:flex-row md:items-center md:gap-14 md:px-14">
            <div className="flex shrink-0 flex-col items-center gap-6">
              <span className="hidden h-24 w-px bg-gradient-to-b from-transparent to-agrega-ink/25 md:block" aria-hidden="true" />
              <SeloGiratorio />
              <span className="hidden h-24 w-px bg-gradient-to-t from-transparent to-agrega-ink/25 md:block" aria-hidden="true" />
            </div>
            <div>
              <p className="rotulo">Sobre a Agrega</p>
              <p className="mt-5 text-[21px] leading-[1.6] md:text-[23px] text-agrega-ink">
                Feito por quem conhece a obra. A Agrega nasceu da engenharia e da arquitetura para resolver o que o
                software genérico não resolve:{" "}
                <span className="text-agrega-blue">orçamento que vira cronograma</span>,{" "}
                <span className="text-agrega-roxo">viabilidade antes de comprar o terreno</span>,{" "}
                <span className="text-agrega-orange">custo por betoneira</span> e{" "}
                <span className="text-agrega-hub-dark">projetos compatibilizados</span>.
              </p>
              <Link href="/sobre" className="btn-contorno mt-10 px-8">
                Mais sobre a Agrega
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada: módulo de produção / canteiro vertical */}
      <section className="px-6 py-16 md:py-20">
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 overflow-hidden rounded-3xl border border-agrega-line-strong bg-[#F3F7FD] p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <span
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(31,95,173,0.16), rgba(31,95,173,0) 65%)" }}
            aria-hidden="true"
          />
          <div className="relative max-w-2xl">
            <p className="rotulo">Módulo de produção</p>
            <h2 className="titulo-secao mt-4">
              <b>Canteiro vertical:</b> da engenharia para a produção
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-agrega-muted">
              O Agrega tem um módulo de produção que verticaliza o canteiro: as ordens de serviço (OS) de controle de
              produção das centrais e da grua saem da engenharia direto para a equipe, acompanhadas num kanban de OS.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm text-agrega-ink">
              {["OS das centrais de concreto", "OS da grua", "Kanban de OS"].map((t) => (
                <li key={t} className="rounded-full border border-agrega-line-strong bg-white px-4 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/produtos#construtoras" className="btn-contorno relative shrink-0 bg-white px-9">
            Conheça o módulo
          </Link>
        </div>
      </section>

      {/* Blog */}
      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="rotulo">Do blog</p>
            <h2 className="titulo-secao mt-4">
              <b>Conteúdo</b> para quem constrói
            </h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {recentes.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-agrega-line-strong bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 transition group-hover:opacity-35"
                  style={{ background: `radial-gradient(circle, ${corDoProduto[p.produto]}, transparent 65%)` }}
                  aria-hidden="true"
                />
                <span className="relative font-mono text-[12px] uppercase tracking-[0.14em]" style={{ color: corDoProduto[p.produto] }}>
                  {p.categoria}
                </span>
                <h3 className="relative mt-5 font-display text-xl font-bold leading-snug text-agrega-ink">{p.titulo}</h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-agrega-muted">{p.resumo}</p>
                <span className="relative mt-auto flex items-center justify-between pt-6 text-sm text-agrega-subtle">
                  {dataPorExtenso(p.data)}
                  <span className="font-semibold text-agrega-blue">
                    Ler <span className="inline-block transition group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/blog" className="btn-contorno px-9">
              Ver todos os posts
            </Link>
          </div>
        </div>
      </section>

      {/* Faixa de segmentos */}
      <section className="faixa-marca px-6 pb-36 pt-24 text-center">
        <p className="font-mono text-[13px] font-medium uppercase tracking-[0.18em] text-white/80">Para quem é</p>
        <h2 className="mx-auto mt-4 max-w-[760px] font-display text-4xl font-light leading-tight text-white md:text-[46px]">
          <b className="font-extrabold">Feito para</b> quem constrói e projeta
        </h2>
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3">
          {segmentos.map((s) => (
            <span key={s} className="font-display text-lg font-semibold text-white/85 md:text-xl">
              {s}
            </span>
          ))}
        </div>
        <Link href="/contato" className="btn mt-14 border border-white/80 px-9 text-white hover:bg-white hover:text-agrega-blue">
          Falar com o time
        </Link>
      </section>

      {/* Perguntas frequentes */}
      <section className="mx-auto max-w-[820px] px-6 py-24">
        <p className="rotulo text-center">Dúvidas</p>
        <h2 className="titulo-secao mt-4 text-center">
          Perguntas <b>frequentes</b>
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.pergunta} open={i === 0} className="group rounded-2xl border border-agrega-line-strong bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[17px] font-semibold">
                {f.pergunta}
                <span className="ml-4 text-2xl leading-none text-agrega-subtle transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-agrega-muted">{f.resposta}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Chamada final */}
      <section className="px-6 pb-24">
        <div
          className="mx-auto max-w-6xl rounded-[28px] border border-agrega-line-strong px-8 py-16 text-center md:px-12 md:py-20"
          style={{
            background:
              "radial-gradient(60% 90% at 50% 0%, rgba(124,92,255,0.14), rgba(124,92,255,0) 70%), #F7F8FA",
          }}
        >
          <p className="rotulo">Contato</p>
          <h2 className="titulo-secao mx-auto mt-4 max-w-[720px]">
            Quer ver a Agrega <b>na prática?</b>
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-lg leading-relaxed text-agrega-muted">
            Uma conversa rápida para entender a operação e mostrar o produto certo, com os dados da sua empresa.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contato" className="btn-primario h-[54px] px-9">
              Agendar demonstração <ArrowRight size={18} />
            </Link>
            <a href="mailto:contato@agregaerp.com.br" className="btn-contorno h-[54px] px-9">
              contato@agregaerp.com.br
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
