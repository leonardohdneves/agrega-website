import Link from "next/link";
import { LogOut, Play, Video as IconeVideo } from "lucide-react";
import Logo from "@/components/Logo";
import VideoDoSite from "@/components/VideoDoSite";
import VideoYoutube from "@/components/VideoYoutube";
import { exigirAcesso } from "@/lib/apresentacoesAcesso";
import { apresentacoes, videoDaApresentacao } from "@/lib/apresentacoes";
import { produtos } from "@/lib/produtos";

export const dynamic = "force-dynamic";

// Lista das apresentações: cada uma com o seu vídeo de apresentação ao lado (22/12/2026, pedido do Leo).
export default function ListaApresentacoes() {
  exigirAcesso("/apresentacoes");

  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-agrega-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
        <div className="flex items-center justify-between">
          <Logo tamanho={32} />
          <form action="/apresentacoes/sair" method="post">
            <button type="submit" className="flex items-center gap-2 text-sm font-semibold text-agrega-muted hover:text-agrega-ink">
              <LogOut size={16} /> Sair
            </button>
          </form>
        </div>
        <h1 className="mt-10 font-display text-3xl font-extrabold tracking-tight text-agrega-ink sm:text-4xl">Apresentações</h1>
        <p className="mt-2 text-agrega-muted">Toque em Apresentar para abrir em tela cheia. O vídeo de cada sistema fica ao lado.</p>

        <div className="mt-8 space-y-5">
          {apresentacoes.map((a) => {
            const produto = produtos.find((p) => p.id === a.produto);
            const cor = produto?.cor ?? "#1F5FAD";
            const video = videoDaApresentacao(a);
            return (
              <section
                key={a.slug}
                className="grid gap-5 rounded-3xl border border-agrega-line-strong bg-white p-5 sm:p-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-8"
              >
                <Link href={`/apresentacoes/${a.slug}`} className="group flex flex-col">
                  <div className="flex items-center gap-3">
                    {produto ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={produto.icone} alt="" className="h-11 w-11 rounded-xl shadow-md shadow-black/10" />
                    ) : (
                      <Logo tamanho={28} />
                    )}
                    <span className="font-mono text-[12px] uppercase tracking-[0.14em]" style={{ color: cor }}>
                      {a.slides.length} slides
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-agrega-ink">{a.titulo}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-agrega-muted">{a.resumo}</p>
                  <span
                    className="mt-5 inline-flex h-11 w-fit items-center gap-2 rounded-full px-5 text-[15px] font-semibold text-white transition group-hover:opacity-90"
                    style={{ background: cor }}
                  >
                    <Play size={16} /> Apresentar
                  </span>
                </Link>
                {a.videoDoSite ? (
                  <VideoDoSite video={a.videoDoSite} />
                ) : video ? (
                  <VideoYoutube video={video} />
                ) : (
                  <div
                    className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#B8C4D6] bg-agrega-surface px-6 text-center"
                    aria-label="Vídeo de apresentação ainda não publicado"
                  >
                    <IconeVideo size={28} style={{ color: cor }} />
                    <p className="font-display font-semibold text-agrega-ink">Vídeo em breve</p>
                    <p className="text-sm text-agrega-muted">O vídeo de apresentação aparece aqui quando for publicado no YouTube.</p>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
