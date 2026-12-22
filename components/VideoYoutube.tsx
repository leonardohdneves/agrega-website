"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/lib/videos";

/**
 * Vídeo do YouTube que só carrega o player quando a pessoa clica.
 * Até lá mostra a capa guardada no próprio site, então nada do YouTube é carregado
 * (nem cookies) para quem não assiste. O player usa o domínio youtube-nocookie.com.
 */
export default function VideoYoutube({ video, grande = false }: { video: Video; grande?: boolean }) {
  const [tocando, setTocando] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0E1B2E] shadow-xl shadow-black/10">
      {tocando ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtube)}?autoplay=1&rel=0&modestbranding=1`}
          title={video.titulo}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setTocando(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`Assistir: ${video.titulo}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={video.capa} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/25" aria-hidden="true" />
          <span
            className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-agrega-blue shadow-lg transition group-hover:scale-110 ${
              grande ? "h-20 w-20" : "h-14 w-14"
            }`}
            aria-hidden="true"
          >
            <Play size={grande ? 34 : 24} className="ml-1" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
