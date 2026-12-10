import Link from "next/link";
import type { Produto } from "@/lib/produtos";

export default function ProdutoCard({ produto, destaque = false }: { produto: Produto; destaque?: boolean }) {
  return (
    <Link
      href={`/produtos#${produto.id}`}
      className={`group flex flex-col rounded-3xl border p-8 transition hover:-translate-y-1 ${
        destaque
          ? "border-agrega-ink bg-agrega-ink text-white hover:shadow-2xl"
          : "border-agrega-line bg-agrega-surface text-agrega-ink hover:bg-white hover:shadow-xl"
      }`}
    >
      <div className="flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={produto.icone}
          alt=""
          aria-hidden="true"
          className={`h-14 w-14 rounded-2xl ${destaque ? "ring-1 ring-white/15" : ""}`}
        />
        {produto.novo && (
          <span className="rounded-full bg-agrega-hub-dark px-3 py-1 text-xs font-semibold text-white">Novo</span>
        )}
      </div>
      <h3 className={`mt-6 font-display text-[22px] font-bold ${destaque ? "text-white" : ""}`}>{produto.nome}</h3>
      <p className={`mt-2.5 leading-relaxed ${destaque ? "text-gray-300" : "text-agrega-muted"}`}>{produto.resumo}</p>
      <span className={`mt-auto pt-7 font-semibold ${destaque ? "text-agrega-hub-light" : "text-agrega-blue"}`}>
        Conhecer <span className="inline-block transition group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
