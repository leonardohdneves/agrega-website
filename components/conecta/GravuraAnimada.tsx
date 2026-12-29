"use client";

import { useEffect, useRef, useState } from "react";

// As gravuras animadas rodam uma vez só. Por isso o desenho só é carregado quando entra na tela.

type Props = { src: string; alt: string; width: number; height: number; className?: string };

export default function GravuraAnimada({ src, alt, width, height, className }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (!img || !("IntersectionObserver" in window)) {
      setVisivel(true);
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observador.observe(img);
    return () => observador.disconnect();
  }, []);

  const vazio = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'/%3E`;
  return (
    <>
      <img ref={ref} className={className} src={visivel ? src : vazio} data-gravura={src} alt={alt} width={width} height={height} />
      <noscript>
        <img className={className} src={src} alt={alt} width={width} height={height} />
      </noscript>
    </>
  );
}
