import { enderecoArquivo } from "@/lib/arquivosApresentacoes";
import type { VideoDoSite as Dados } from "@/lib/apresentacoes";

/** Vídeo guardado no próprio site, atrás da senha das apresentações (não está no YouTube). */
export default function VideoDoSite({ video, tocar = false }: { video: Dados; tocar?: boolean }) {
  return (
    <video
      className="aspect-video w-full rounded-2xl bg-[#0E1B2E] shadow-xl shadow-black/10"
      src={enderecoArquivo(video.arquivo)}
      poster={enderecoArquivo(video.capa)}
      aria-label={video.titulo}
      controls
      playsInline
      autoPlay={tocar}
      preload="none"
    />
  );
}
