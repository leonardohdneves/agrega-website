import { notFound } from "next/navigation";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import VideoYoutube from "@/components/VideoYoutube";
import { grupos, videosDeApresentacao } from "@/lib/videos";

export const metadata = {
  title: "Vídeos",
  alternates: { canonical: "/videos" },
  description: "Vídeos de apresentação dos apps do Agrega.",
};

export default function VideosPage() {
  // Enquanto nenhuma apresentação tiver o código do YouTube em lib/videos.ts, a página não existe.
  if (!videosDeApresentacao.length) notFound();

  return (
    <>
      <CabecalhoPagina
        rotulo="Vídeos"
        titulo="O Agrega em vídeo."
        texto="A apresentação dos apps do Agrega."
      />

      <div className="mx-auto grid max-w-6xl gap-x-6 gap-y-14 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {grupos.map((g) =>
          videosDeApresentacao
            .filter((v) => v.grupo === g.id)
            .map((v) => (
              <article key={v.id}>
                <h2 className="mb-5 font-display text-xl font-bold">{g.nome}</h2>
                <VideoYoutube video={v} />
                <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-agrega-ink">{v.titulo}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-agrega-muted">{v.resumo}</p>
              </article>
            )),
        )}
      </div>
    </>
  );
}
