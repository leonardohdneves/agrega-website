import Link from "next/link";
import { Check } from "lucide-react";
import SaibaMais from "@/components/SaibaMais";
import { produtos } from "@/lib/produtos";
import { paginasApps } from "@/lib/pacotes";

// Página do Agrega Vista (26/12/2026, pedido do Leo: "Insira o vista no site").
// O Vista ainda não tem pacotes nem forma de contratar: a página explica o app e o botão abre o Saiba mais.
// O texto segue o manual de operação do Vista. As imagens são da sala de exemplo, fictícia.

const produto = produtos.find((p) => p.id === "vista")!;

export const metadata = {
  title: "Agrega Vista: o projeto em tamanho real na obra",
  description: `${produto.descricao} Abre no navegador do celular.`,
  alternates: { canonical: "/produtos/vista" },
};

const passos = [
  ["01", "Fixe a placa", "Uma placa com QR code fica presa num ponto conhecido da obra, como um pilar."],
  ["02", "Aponte o celular", "O Vista lê a placa pela câmera e sabe em que ponto do projeto você está."],
  ["03", "Olhe em volta", "O projeto aparece no lugar, em escala 1:1. Vire o celular para o forro, as paredes e o piso."],
];

const telas = [
  {
    src: "/vista/modelo-completo.jpg",
    alt: "Sala de exemplo vista de fora, com paredes e telhado transparentes e as instalações aparecendo por dentro",
    titulo: "A obra inteira",
    texto: "Gire o modelo e deixe paredes, laje e telhado mais ou menos transparentes.",
  },
  {
    src: "/vista/so-instalacoes.jpg",
    alt: "A mesma sala só com as instalações hidráulicas, sanitárias, elétricas, de dados e de incêndio",
    titulo: "Só o que interessa",
    texto: "Ligue e desligue cada disciplina para ver por onde passam as redes.",
  },
  {
    src: "/vista/por-dentro.jpg",
    alt: "Vista de dentro da sala, com a placa QR no pilar, o quadro elétrico e a eletrocalha no teto",
    titulo: "Por dentro",
    texto: "Caminhe pelo modelo na altura dos olhos, partindo da placa do pilar.",
  },
];

export default function PaginaVista() {
  return (
    <div>
      <section className="hero-diagonal overflow-hidden border-b border-agrega-line px-6 pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div>
            <p className="text-sm text-agrega-subtle">
              <Link href="/produtos" className="text-agrega-muted hover:text-agrega-blue">
                Produtos
              </Link>{" "}
              <span aria-hidden="true">›</span> {produto.nome}
            </p>
            <div className="mt-7 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={produto.icone} alt="" aria-hidden="true" className="h-16 w-16 rounded-2xl shadow-md shadow-black/10" />
              <p className="rotulo">{produto.nome}</p>
              <span className="rounded-full bg-agrega-hub-dark px-3 py-1 text-xs font-semibold text-white">Novo</span>
            </div>
            <h1 className="mt-5 font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] md:text-[52px]">
              O projeto em <b className="font-extrabold">tamanho real</b>, dentro da obra
            </h1>
            <p className="mt-5 max-w-[600px] text-lg leading-relaxed text-agrega-muted">{produto.descricao}</p>
            <SaibaMais rotulo="Quero saber mais" className="btn-primario mt-8 h-[54px] px-8" />
          </div>
          <div className="mx-auto w-full max-w-[290px] rounded-[36px] border-[8px] border-agrega-graphite bg-agrega-graphite shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={telas[0].src} alt={telas[0].alt} width={780} height={1560} className="h-auto w-full rounded-[28px]" />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="titulo-secao text-[32px] md:text-[40px]">
            Como <b>funciona</b>
          </h2>
          <div className="mt-9 grid gap-7 rounded-3xl border border-agrega-line-strong p-8 md:grid-cols-3">
            {passos.map(([n, t, d]) => (
              <div key={n}>
                <p className="font-mono text-[13px] text-agrega-blue">{n}</p>
                <h3 className="mt-2 font-display text-[19px] font-bold">{t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-agrega-muted">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[720px] text-[15px] leading-relaxed text-agrega-muted">
            O modelo acompanha o giro do celular. Quando mudar de lugar na obra, leia a placa mais próxima para ele se encaixar de novo.
          </p>
        </div>
      </section>

      <section className="border-y border-agrega-line bg-agrega-surface px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="titulo-secao text-[32px] md:text-[40px]">
            O que você <b>vê na tela</b>
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6 md:gap-10">
            {telas.map((t) => (
              <figure key={t.src}>
                <div className="mx-auto max-w-[270px] rounded-[32px] border-[7px] border-agrega-graphite bg-agrega-graphite shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt={t.alt} width={780} height={1560} loading="lazy" className="h-auto w-full rounded-[25px]" />
                </div>
                <figcaption className="mx-auto mt-5 max-w-[270px]">
                  <b className="font-display text-[19px] font-bold">{t.titulo}</b>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-agrega-muted">{t.texto}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-sm text-agrega-subtle">Imagens do app com uma sala de exemplo, fictícia.</p>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="titulo-secao text-[32px] md:text-[40px]">
              Quer ver na <b>sua obra</b>?
            </h2>
            <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-agrega-muted">
              Deixe seu contato e a gente fala com você sobre o Agrega Vista.
            </p>
            <SaibaMais rotulo="Quero saber mais" className="btn-primario mt-8 h-[54px] px-8" />
          </div>
          <ul className="space-y-1 self-start rounded-3xl border border-agrega-line-strong bg-white p-6 md:p-8">
            {produto.recursos.map((r) => (
              <li key={r} className="flex items-start gap-3 py-2.5">
                <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-agrega-blue-soft text-agrega-blue">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-agrega-line px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
          <span className="text-agrega-subtle">Os outros apps:</span>
          {paginasApps.map((a) => (
            <Link key={a.slug} href={`/produtos/${a.slug}`} className="font-semibold text-agrega-blue hover:text-agrega-blue-dark">
              {a.nomeCurto}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
