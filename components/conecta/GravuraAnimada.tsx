"use client";

import { useEffect, useRef, useState } from "react";

// As gravuras animadas rodam uma vez só. Por isso o desenho só é carregado quando entra na tela.
// As que ficam no mesmo bloco (data-gravuras) começam juntas, desde que o bloco caiba na tela.

type Props = { src: string; alt: string; width: number; height: number; className?: string };

const ESPERA = 800; // ms que a primeira gravura à vista espera pelo resto do bloco
const mostrar = new Map<Element, (url: string) => void>();
const chamados = new WeakSet<Element>();

// O arquivo é baixado antes, para a velocidade da internet não separar o começo de cada uma.
async function baixa(src: string) {
  try {
    const r = await fetch(src);
    return r.ok ? URL.createObjectURL(await r.blob()) : src;
  } catch {
    return src;
  }
}

function comeca(img: HTMLImageElement) {
  if (chamados.has(img)) return;
  let bloco: Element | null = null;
  for (let e = img.closest("[data-gravuras]"); e; e = e.parentElement?.closest("[data-gravuras]") ?? null) {
    if (e.getBoundingClientRect().height <= window.innerHeight) bloco = e;
  }
  const todas = bloco ? Array.from(bloco.querySelectorAll<HTMLImageElement>("img[data-gravura]")) : [img];
  const juntas = todas.filter((i) => mostrar.has(i) && !chamados.has(i));
  juntas.forEach((i) => chamados.add(i));
  const espera = new Promise<void>((pronto) => {
    if (!bloco || juntas.length < 2) return pronto();
    const inteiro = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.intersectionRatio >= 0.85)) fim();
      },
      { threshold: 0.85 },
    );
    const relogio = setTimeout(fim, ESPERA);
    function fim() {
      inteiro.disconnect();
      clearTimeout(relogio);
      pronto();
    }
    inteiro.observe(bloco);
  });
  Promise.all([Promise.all(juntas.map((i) => baixa(i.dataset.gravura!))), espera]).then(([urls]) =>
    juntas.forEach((i, n) => mostrar.get(i)?.(urls[n])),
  );
}

export default function GravuraAnimada({ src, alt, width, height, className }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const img = ref.current;
    if (!img || !("IntersectionObserver" in window)) {
      setUrl(src);
      return;
    }
    mostrar.set(img, setUrl);
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          comeca(img);
          observador.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observador.observe(img);
    return () => {
      observador.disconnect();
      mostrar.delete(img);
    };
  }, [src]);

  const vazio = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'/%3E`;
  return (
    <>
      <img ref={ref} className={className} src={url || vazio} data-gravura={src} alt={alt} width={width} height={height} />
      <noscript>
        <img className={className} src={src} alt={alt} width={width} height={height} />
      </noscript>
    </>
  );
}
