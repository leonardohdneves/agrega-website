import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import JsonLd from "@/components/JsonLd";
import { jsonLdErp } from "@/lib/seo";

export const metadata = {
  title: "Agrega ERP: ERP para construtoras e gestão de obras",
  description:
    "O Agrega ERP reúne orçamento, cronograma, compras, medições, diário de obra e financeiro por obra num só sistema para construtoras.",
  alternates: { canonical: "/erp-para-construtoras" },
};

const modulos = [
  ["Orçamento", "Composições, curva ABC e comparação de orçado x realizado por etapa."],
  ["Planejamento e cronograma", "Etapas, dependências, linha de base e curva S de avanço físico."],
  ["Compras e suprimentos", "Solicitações, cotações, ordens de compra e controle de estoque da obra."],
  ["Medições", "Medição de contratos com fornecedores e de avanço físico, com histórico."],
  ["Diário de obra", "Registro diário com fotos, clima, equipe e relatório de visita enviado ao cliente."],
  ["Financeiro por obra", "Contas a pagar e receber, fluxo de caixa e DRE por obra."],
];

const faqs = [
  {
    pergunta: "O que é o Agrega ERP?",
    resposta:
      "É um sistema de gestão para construtoras que conecta orçamento, cronograma, compras, medições, diário de obra e financeiro na mesma base de dados.",
  },
  {
    pergunta: "Para quem o Agrega ERP serve?",
    resposta:
      "Para construtoras e empresas de engenharia que querem controlar custo e prazo de cada obra sem planilhas soltas. Há também produtos para incorporadoras, vendas de unidades, concreteiras e coordenação de projetos.",
  },
  {
    pergunta: "Como funciona a contratação?",
    resposta: "Você escolhe os apps e o número de usuários na página de contratação, que mostra os valores. A implantação e a primeira mensalidade são pagas juntas, e a assinatura começa quando a implantação termina.",
  },
  {
    pergunta: "O Agrega ERP funciona no celular?",
    resposta: "Sim. É um sistema web que funciona no computador, no tablet e no celular, inclusive no canteiro de obras.",
  },
];

export default function ErpParaConstrutoras() {
  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.pergunta,
      acceptedAnswer: { "@type": "Answer", text: f.resposta },
    })),
  };
  return (
    <>
      <JsonLd dados={jsonLdErp} />
      <JsonLd dados={jsonLdFaq} />
      <CabecalhoPagina
        rotulo="Agrega ERP"
        titulo="ERP para construtoras: a gestão de cada obra num só sistema."
        texto="O Agrega ERP conecta orçamento, cronograma, compras, medições, diário de obra e financeiro. Você acompanha custo e prazo de cada obra sem depender de planilhas."
      />
      <div className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em]">O que o Agrega ERP faz</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {modulos.map(([t, d]) => (
            <li key={t} className="rounded-3xl border border-agrega-line bg-agrega-surface p-7">
              <p className="flex items-center gap-2 font-display text-lg font-bold">
                <Check size={18} aria-hidden="true" /> {t}
              </p>
              <p className="mt-2 text-agrega-muted">{d}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-display text-3xl font-extrabold tracking-[-0.02em]">Perguntas frequentes</h2>
        <dl className="mt-8 space-y-6">
          {faqs.map((f) => (
            <div key={f.pergunta}>
              <dt className="font-display text-lg font-bold">{f.pergunta}</dt>
              <dd className="mt-1 text-agrega-muted">{f.resposta}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row">
          <Link href="/contato" className="btn-primario h-[54px] px-9">
            Agendar demonstração <ArrowRight size={18} />
          </Link>
          <Link href="/contratar" className="btn-contorno h-[54px] px-9">
            Como contratar
          </Link>
        </div>
      </div>
    </>
  );
}
