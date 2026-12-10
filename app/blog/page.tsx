import Link from "next/link";
import CabecalhoPagina from "@/components/CabecalhoPagina";

export const metadata = {
  title: "Blog | Agrega",
};

const posts = [
  {
    slug: "5-estrategias-controle-financeiro",
    titulo: "5 estratégias para melhorar o controle financeiro das suas obras",
    excerpt: "Práticas simples para melhorar a gestão do dinheiro em seus projetos.",
    categoria: "Gestão financeira",
  },
  {
    slug: "cronograma-construcao-precisao",
    titulo: "Cronograma na construção: como planejar e executar com precisão",
    excerpt: "Como criar cronogramas realistas e acompanhá-los do início ao fim da obra.",
    categoria: "Planejamento",
  },
  {
    slug: "otimizacao-frota-concreteiras",
    titulo: "Otimização de frota: reduzindo custos operacionais em concreteiras",
    excerpt: "Estratégias para aproveitar melhor seus equipamentos e reduzir despesas.",
    categoria: "Operações",
  },
  {
    slug: "orcamento-vs-realizado",
    titulo: "Orçado x realizado: como acompanhar variações na obra",
    excerpt: "Entenda por que a obra saiu do orçamento e como usar dados para corrigir o rumo.",
    categoria: "Orçamento",
  },
];

export default function BlogPage() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Blog"
        titulo="Gestão de obras, frotas e projetos."
        texto="Conteúdo prático sobre planejamento, orçamento, operação e finanças na construção civil."
      />

      <div className="mx-auto grid max-w-6xl gap-5 px-6 pb-24 md:grid-cols-2">
        {posts.map((p) => (
          <article
            key={p.slug}
            className="group flex flex-col rounded-3xl border border-agrega-line bg-agrega-surface p-8 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl"
          >
            <span className="self-start rounded-full bg-agrega-blue-soft px-3 py-1 text-xs font-semibold text-agrega-blue">
              {p.categoria}
            </span>
            <h2 className="mt-5 font-display text-xl font-bold leading-snug">{p.titulo}</h2>
            <p className="mt-3 leading-relaxed text-agrega-muted">{p.excerpt}</p>
            <Link href="#" className="mt-auto pt-6 font-semibold text-agrega-blue">
              Ler mais <span className="inline-block transition group-hover:translate-x-1">→</span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
