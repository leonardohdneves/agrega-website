import Link from "next/link";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import { produtos } from "@/lib/produtos";
import { classeCategoria, dataPorExtenso, posts } from "@/lib/posts";

export const metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description: "Conteúdo prático sobre orçamento, planejamento, frota e coordenação de projetos na construção civil.",
};

export default function BlogPage() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Blog"
        titulo="Gestão de obras, vendas, frotas e projetos."
        texto="Conteúdo prático sobre orçamento, planejamento, vendas de imóveis, frota e coordenação de projetos na construção civil."
      />

      <div className="mx-auto max-w-6xl space-y-16 px-6 pb-24">
        {produtos.map((produto) => {
          const doProduto = posts.filter((p) => p.produto === produto.id);
          if (!doProduto.length) return null;
          return (
            <section key={produto.id}>
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={produto.icone} alt="" aria-hidden="true" className="h-9 w-9 rounded-xl" />
                <h2 className="font-display text-xl font-bold">{produto.nome}</h2>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {doProduto.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group flex flex-col rounded-3xl border border-agrega-line bg-agrega-surface p-8 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                  >
                    <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${classeCategoria(p.produto)}`}>
                      {p.categoria}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug">{p.titulo}</h3>
                    <p className="mt-3 leading-relaxed text-agrega-muted">{p.resumo}</p>
                    <span className="mt-auto pt-6 text-sm text-agrega-subtle">
                      {dataPorExtenso(p.data)}
                      <span className="float-right font-semibold text-agrega-blue">
                        Ler <span className="inline-block transition group-hover:translate-x-1">→</span>
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
