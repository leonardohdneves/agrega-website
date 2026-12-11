export default function CabecalhoPagina({
  rotulo,
  titulo,
  texto,
}: {
  rotulo: string;
  titulo: string;
  texto?: string;
}) {
  return (
    <section className="hero-diagonal mb-14 border-b border-agrega-line px-6 pb-20 pt-20 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <p className="rotulo">{rotulo}</p>
        <h1 className="mt-4 max-w-[820px] font-display text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-[56px]">
          {titulo}
        </h1>
        {texto && <p className="mt-5 max-w-[620px] text-lg leading-relaxed text-agrega-muted">{texto}</p>}
      </div>
    </section>
  );
}
