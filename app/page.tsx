import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JanelaApp from "@/components/JanelaApp";
import ProdutoCard from "@/components/ProdutoCard";
import { produtos } from "@/lib/produtos";

const segmentos = ["Construtoras", "Incorporadoras", "Concreteiras", "Escritórios de projeto", "Coordenação BIM"];

const recursos = [
  {
    titulo: "Feito para o seu segmento",
    texto:
      "Nada de software genérico adaptado. Cada produto nasceu de uma necessidade real da obra, da usina ou do escritório de projeto.",
  },
  {
    titulo: "Decisões com dados reais",
    texto: "Curva S, orçado x realizado e fluxo de caixa por obra, atualizados com o que aconteceu de fato.",
  },
  {
    titulo: "Na obra e no escritório",
    texto: "Funciona no navegador e no celular. Diário de obra, medições e aprovações onde a equipe estiver.",
  },
];

const fluxo = ["Orçamento", "Cronograma", "Compras", "Financeiro"];

const faqs = [
  {
    pergunta: "Quanto custa?",
    resposta: "O preço depende do produto, do plano e do tamanho da empresa. Fale com o time para receber uma proposta.",
  },
  { pergunta: "Existe período de teste?", resposta: "Sim. Você usa os módulos antes de contratar." },
  { pergunta: "Preciso de treinamento?", resposta: "A implantação inclui acompanhamento do time." },
  { pergunta: "Integra com meus sistemas?", resposta: "Fale com o time para avaliar a integração." },
];

export default function Home() {
  return (
    <>
      {/* Topo */}
      <section className="brilho px-6 pt-20 text-center md:pt-24">
        <Link
          href="/produtos#hub"
          className="inline-flex items-center gap-2.5 rounded-full border border-agrega-line-strong bg-white py-1.5 pl-1.5 pr-4 text-sm font-medium text-gray-700 hover:border-agrega-hub"
        >
          <span className="rounded-full bg-agrega-hub-soft px-2.5 py-0.5 text-xs font-semibold text-agrega-hub-dark">Novo</span>
          Agrega Hub para coordenação de projetos →
        </Link>
        <h1 className="mx-auto mt-7 max-w-[920px] font-display text-[44px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-6xl md:text-[68px]">
          A gestão da sua obra, <span className="text-agrega-blue">num só lugar.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[640px] text-lg leading-relaxed text-agrega-muted md:text-xl">
          Viabilidade, orçamento, cronograma, compras, frota e projetos conectados. Software feito para construtoras,
          incorporadoras, concreteiras e coordenação de projetos.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contato" className="btn-primario h-[52px] px-7">
            Agendar demonstração <ArrowRight size={18} />
          </Link>
          <Link href="/produtos" className="btn-contorno h-[52px] px-7">
            Ver os produtos
          </Link>
        </div>
        <div className="mt-16">
          <JanelaApp />
        </div>
      </section>

      {/* Segmentos */}
      <section className="border-y border-agrega-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-7 text-[15px] font-medium text-agrega-subtle">
          <span>Feito para</span>
          {segmentos.map((s, i) => (
            <span key={s} className="flex items-center gap-10">
              {i > 0 && <span className="hidden text-gray-300 sm:inline" aria-hidden="true">•</span>}
              <span className="text-agrega-ink">{s}</span>
            </span>
          ))}
        </div>
      </section>

      {/* Produtos */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-28">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="rotulo">Produtos</p>
          <h2 className="titulo-secao mt-3">Uma plataforma, quatro frentes da construção.</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {produtos.map((p) => (
            <ProdutoCard key={p.id} produto={p} destaque={p.novo} />
          ))}
        </div>
      </section>

      {/* Recursos */}
      <section className="pontos border-y border-agrega-line bg-agrega-surface">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-[640px]">
            <p className="rotulo">Recursos</p>
            <h2 className="titulo-secao mt-3">Do cadastro à decisão, sem planilha paralela.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-agrega-line bg-white p-8">
              <p className="font-mono text-[13px] text-agrega-blue">01</p>
              <h3 className="mt-3 font-display text-[22px] font-bold">Tudo integrado</h3>
              <p className="mt-2.5 leading-relaxed text-agrega-muted">
                Orçamento vira cronograma, que vira compra, que vira lançamento no financeiro. Sem digitar duas vezes.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-[13px] font-semibold">
                {fluxo.map((f, i) => (
                  <span key={f} className="flex items-center gap-2">
                    {i > 0 && <span className="text-gray-400" aria-hidden="true">→</span>}
                    <span
                      className={`rounded-full px-3.5 py-2 ${
                        i === fluxo.length - 1 ? "bg-agrega-ink text-white" : "bg-agrega-blue-soft text-agrega-blue"
                      }`}
                    >
                      {f}
                    </span>
                  </span>
                ))}
              </div>
            </div>
            {recursos.map((r, i) => (
              <div key={r.titulo} className="rounded-3xl border border-agrega-line bg-white p-8">
                <p className="font-mono text-[13px] text-agrega-blue">{String(i + 2).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-[22px] font-bold">{r.titulo}</h3>
                <p className="mt-2.5 leading-relaxed text-agrega-muted">{r.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="mx-auto max-w-[820px] px-6 py-24">
        <h2 className="titulo-secao text-center">Perguntas frequentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.pergunta} open={i === 0} className="group rounded-2xl border border-agrega-line bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[17px] font-semibold">
                {f.pergunta}
                <span className="ml-4 text-2xl leading-none text-gray-400 transition group-open:rotate-45" aria-hidden="true">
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
          className="mx-auto max-w-[1136px] rounded-[28px] bg-agrega-ink px-8 py-16 text-center text-white md:px-12 md:py-[72px]"
          style={{
            backgroundImage: "radial-gradient(50% 80% at 50% 0%, rgba(31,95,173,0.45), rgba(31,95,173,0) 70%)",
          }}
        >
          <h2 className="mx-auto max-w-[720px] font-display text-4xl font-extrabold leading-tight tracking-tight md:text-[44px]">
            Veja a Agrega com os dados da sua obra.
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-lg leading-relaxed text-gray-300">
            Uma conversa rápida para entender a operação e mostrar o produto certo.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contato" className="btn h-[52px] bg-white px-7 text-agrega-ink hover:bg-gray-100">
              Agendar demonstração
            </Link>
            <Link href="/contato" className="btn h-[52px] border border-gray-600 px-7 text-white hover:bg-white/10">
              Falar com um especialista
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
