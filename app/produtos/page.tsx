import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import FaixaConecta from "@/components/conecta/FaixaConecta";
import { produtos } from "@/lib/produtos";
import { linkDoProduto } from "@/lib/pacotes";

export const metadata = {
  title: "Produtos: ERP, Hub, Incorporadoras, CRM, Concreteiras e Vista",
  description: "Conheça os produtos Agrega: Agrega ERP para construtoras, Agrega Incorporadoras, Agrega CRM para vendas de unidades, Agrega ERP - Concreteiras, Agrega Hub para coordenação de projetos e Agrega Vista, realidade aumentada na obra.",
  alternates: { canonical: "/produtos" },
};

export default function ProdutosPage() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Produtos"
        titulo="Um produto para cada frente da construção."
        texto="Soluções especializadas para construtoras, incorporadoras, vendas de imóveis, concreteiras e coordenação de projetos, com a mesma base de dados. E o Agrega Vista, para ver o projeto em tamanho real na obra."
      />

      <div className="mx-auto max-w-6xl space-y-6 px-6 pb-24">
        {produtos.map((p) => (
          <section
            key={p.id}
            id={p.id}
            className="grid scroll-mt-24 gap-10 rounded-3xl border border-agrega-line bg-agrega-surface p-8 md:grid-cols-2 md:p-12"
          >
            <div>
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icone} alt="" aria-hidden="true" className="h-16 w-16 rounded-2xl" />
                {p.novo && (
                  <span className="rounded-full bg-agrega-hub-dark px-3 py-1 text-xs font-semibold text-white">Novo</span>
                )}
              </div>
              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight">{p.nome}</h2>
              <p className="mt-4 text-lg leading-relaxed text-agrega-muted">{p.descricao}</p>
              <Link href={linkDoProduto(p.id)} className="btn-primario mt-8">
                Saiba mais <ArrowRight size={18} />
              </Link>
            </div>
            <ul className="space-y-1 self-start rounded-2xl border border-agrega-line bg-white p-6">
              {p.recursos.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-lg px-2 py-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-agrega-blue-soft text-agrega-blue">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <FaixaConecta />
      </div>
    </>
  );
}
