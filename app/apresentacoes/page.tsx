import Link from "next/link";
import { LogOut, Play } from "lucide-react";
import Logo from "@/components/Logo";
import { exigirAcesso } from "@/lib/apresentacoesAcesso";
import { apresentacoes } from "@/lib/apresentacoes";

export const dynamic = "force-dynamic";

export default function ListaApresentacoes() {
  exigirAcesso("/apresentacoes");

  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-agrega-surface">
      <div className="mx-auto max-w-4xl px-6 py-10 sm:py-14">
        <div className="flex items-center justify-between">
          <Logo tamanho={32} />
          <form action="/apresentacoes/sair" method="post">
            <button type="submit" className="flex items-center gap-2 text-sm font-semibold text-agrega-muted hover:text-agrega-ink">
              <LogOut size={16} /> Sair
            </button>
          </form>
        </div>
        <h1 className="mt-10 font-display text-3xl font-extrabold tracking-tight text-agrega-ink sm:text-4xl">Apresentações</h1>
        <p className="mt-2 text-agrega-muted">Toque numa apresentação para abrir em tela cheia.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {apresentacoes.map((a) => (
            <Link
              key={a.slug}
              href={`/apresentacoes/${a.slug}`}
              className="group flex flex-col rounded-2xl border border-agrega-line-strong bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-agrega-blue">{a.slides.length} slides</span>
              <h2 className="mt-3 font-display text-xl font-bold text-agrega-ink">{a.titulo}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-agrega-muted">{a.resumo}</p>
              <span className="mt-5 flex items-center gap-2 text-[15px] font-semibold text-agrega-blue">
                <Play size={16} /> Apresentar
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
