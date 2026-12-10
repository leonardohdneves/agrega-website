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
    <section className="brilho px-6 pb-14 pt-20 text-center md:pt-24">
      <p className="rotulo">{rotulo}</p>
      <h1 className="mx-auto mt-3 max-w-[820px] font-display text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-[56px]">
        {titulo}
      </h1>
      {texto && <p className="mx-auto mt-5 max-w-[620px] text-lg leading-relaxed text-agrega-muted">{texto}</p>}
    </section>
  );
}
