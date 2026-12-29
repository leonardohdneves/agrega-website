import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Desenho from "@/components/site/Desenho";
import Gravura from "@/components/site/Gravura";
import MolduraSite from "@/components/site/MolduraSite";
import Perguntas from "@/components/site/Perguntas";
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
    <MolduraSite>
      <JsonLd dados={jsonLdErp} />
      <JsonLd dados={jsonLdFaq} />
      <section className="cx-topo ag-pagina">
        <div className="cx-larg cx-topo-grade">
          <div>
            <h1>ERP para construtoras: a gestão de cada obra num só sistema.</h1>
            <p className="cx-chamada">
              O Agrega ERP conecta orçamento, cronograma, compras, medições, diário de obra e financeiro. Você acompanha
              custo e prazo de cada obra sem depender de planilhas.
            </p>
            <div className="cx-acoes">
              <Link href="/contato" className="cx-btn cx-ouro">
                Agendar demonstração
              </Link>
              <Link href="/contratar" className="cx-btn cx-linha">
                Como contratar
              </Link>
            </div>
          </div>
          <Desenho>
            <Gravura app="construtoras" onde="topo" />
          </Desenho>
        </div>
      </section>

      <section className="cx-sec">
        <div className="cx-larg">
          <h2>O que o Agrega ERP faz</h2>
          <ul className="ag-modulos">
            {modulos.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cx-sec cx-nevoa">
        <Perguntas itens={faqs} />
      </section>
    </MolduraSite>
  );
}
