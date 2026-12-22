import { notFound } from "next/navigation";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import VideoYoutube from "@/components/VideoYoutube";
import { grupos, videosPublicados } from "@/lib/videos";

export const metadata = {
  title: "Vídeos",
  alternates: { canonical: "/videos" },
  description: "Vídeos de apresentação e de operação dos apps do Agrega.",
};

export default function VideosPage() {
  // Enquanto nenhum vídeo tiver o código do YouTube em lib/videos.ts, a página não existe.
  if (!videosPublicados.length) notFound();

  return (
    <>
      <CabecalhoPagina
        rotulo="Vídeos"
        titulo="O Agrega em vídeo."
        texto="Apresentações e passo a passo de operação de cada app do Agrega."
      />

      <div className="mx-auto max-w-6xl space-y-16 px-6 pb-24">
        {grupos.map((g) => {
          const doGrupo = videosPublicados.filter((v) => v.grupo === g.id);
          if (!doGrupo.length) return null;
          return (
            <section key={g.id}>
              <h2 className="font-display text-xl font-bold">{g.nome}</h2>
              <div className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {doGrupo.map((v) => (
                  <article key={v.id}>
                    <VideoYoutube video={v} />
                    <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-agrega-ink">{v.titulo}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-agrega-muted">{v.resumo}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
