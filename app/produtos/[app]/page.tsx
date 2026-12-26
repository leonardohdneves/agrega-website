import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Plus } from "lucide-react";
import FormReuniao from "@/components/FormReuniao";
import { produtos } from "@/lib/produtos";
import { paginasApps, linkProposta } from "@/lib/pacotes";

// Página de pacotes de cada app (18/12/2026, pedido do Leo): a explicação dos pacotes, sempre sem preço,
// com Pedir proposta (abre o pedido no Agrega Conta com o app e o pacote marcados) e Agendar reunião.

export const dynamicParams = false;
export function generateStaticParams() {
  return paginasApps.map((a) => ({ app: a.slug }));
}

function dados(slug: string) {
  const pagina = paginasApps.find((a) => a.slug === slug);
  const produto = pagina && produtos.find((p) => p.id === pagina.produto);
  return pagina && produto ? { pagina, produto } : null;
}

export function generateMetadata({ params }: { params: { app: string } }) {
  const d = dados(params.app);
  if (!d) return {};
  const { pagina, produto } = d;
  return {
    title: pagina.planoUnico ? `${produto.nome}: o que vem no plano` : `Pacotes do ${produto.nome}`,
    description: pagina.planoUnico
      ? `${produto.descricao} Peça a proposta ou agende uma reunião.`
      : `${pagina.pacotes.map((p) => p.nome).join(", ")}: os módulos de cada pacote do ${produto.nome}. Peça a proposta ou agende uma reunião.`,
    alternates: { canonical: `/produtos/${pagina.slug}` },
  };
}

export default function PaginaPacotes({ params }: { params: { app: string } }) {
  const d = dados(params.app);
  if (!d) notFound();
  const { pagina, produto } = d;
  const ultimo = pagina.pacotes.length - 1;
  const outros = paginasApps.filter((a) => a.slug !== pagina.slug);

  return (
    <div className="pb-24 md:pb-0">
      <section className="hero-diagonal border-b border-agrega-line px-6 pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="mx-auto max-w-6xl">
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
          </div>
          <h1 className="mt-5 max-w-[820px] font-display text-[38px] font-light leading-[1.08] tracking-[-0.02em] md:text-[52px]">
            {pagina.planoUnico ? (
              <>
                O que vem no <b className="font-extrabold">{produto.nome}</b>
              </>
            ) : (
              <>
                Os <b className="font-extrabold">pacotes</b> do {produto.nome}
              </>
            )}
          </h1>
          <p className="mt-5 max-w-[640px] text-lg leading-relaxed text-agrega-muted">
            {produto.descricao}{" "}
            {pagina.planoUnico
              ? "Um plano único, com tudo incluído. Os valores vêm na proposta, feita para a sua empresa."
              : `Escolha o pacote que cabe na sua ${pagina.publico}: os valores vêm na proposta, feita para a sua empresa.`}
          </p>
          <div className="mt-8 hidden flex-wrap gap-3 md:flex">
            <a href={pagina.planoUnico ? linkProposta(pagina.conta) : "#pacotes"} className="btn-primario h-[54px] px-8">
              Pedir proposta
            </a>
            <a href="#reuniao" className="btn-contorno h-[54px] px-8">
              Agendar reunião
            </a>
          </div>
        </div>
      </section>

      <section id="pacotes" className="scroll-mt-24 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="titulo-secao text-[32px] md:text-[40px]">
            {pagina.planoUnico ? (
              <>
                Tudo <b>incluído</b>
              </>
            ) : (
              <>
                Escolha o <b>pacote</b>
              </>
            )}
          </h2>
          <p className="mt-3 text-[17px] text-agrega-muted">
            Mínimo de {pagina.minimoUsuarios} usuários. Você diz quantos usuários precisa no pedido.
          </p>

          {pagina.planoUnico ? (
            <div className="mt-9 grid gap-5 md:grid-cols-[1fr_340px]">
              <ul className="space-y-1 rounded-3xl border border-agrega-line-strong bg-white p-6 md:p-8">
                {produto.recursos.map((r) => (
                  <li key={r} className="flex items-start gap-3 py-2.5">
                    <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-agrega-blue-soft text-agrega-blue">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-between gap-6 rounded-3xl border-2 border-agrega-blue bg-white p-8 shadow-azul">
                <div>
                  <h3 className="font-display text-[26px] font-extrabold">Plano único</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-agrega-muted">Todos os recursos, para toda a equipe que você contratar.</p>
                </div>
                <a href={linkProposta(pagina.conta)} className="btn-primario">
                  Pedir proposta
                </a>
              </div>
            </div>
          ) : (
            <div className={`mt-9 grid items-stretch gap-5 ${pagina.pacotes.length > 2 ? "lg:grid-cols-4 md:grid-cols-2" : "md:grid-cols-3"}`}>
              {pagina.pacotes.map((p, i) => {
                const destaque = i === ultimo;
                return (
                  <div
                    key={p.id}
                    className={`flex flex-col rounded-3xl bg-white p-7 ${destaque ? "border-2 border-agrega-blue shadow-azul" : "border border-agrega-line-strong"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-[26px] font-extrabold">{p.nome}</h3>
                      {p.selo && (
                        <span className="rounded-full bg-agrega-blue-soft px-3 py-1 text-xs font-semibold text-agrega-blue-dark">{p.selo}</span>
                      )}
                    </div>
                    <p className="mt-2 text-[15px] leading-normal text-agrega-muted">{p.texto}</p>
                    <ul className="mt-6 flex flex-col gap-4">
                      {p.modulos.map((m) => (
                        <li key={m.nome} className="flex gap-3">
                          <span
                            className={`mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full ${
                              i === 0 ? "bg-agrega-blue-soft text-agrega-blue" : "bg-agrega-blue text-white"
                            }`}
                            aria-hidden="true"
                          >
                            {i === 0 ? <Check size={13} strokeWidth={3} /> : <Plus size={13} strokeWidth={3} />}
                          </span>
                          <span>
                            <b className="font-semibold">{m.nome}</b>
                            <br />
                            <span className="text-sm leading-normal text-agrega-muted">{m.texto}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <a
                        href={linkProposta(pagina.conta, p.id)}
                        aria-label={`Pedir proposta do ${p.nome}`}
                        className={`btn w-full ${destaque ? "bg-agrega-blue text-white hover:bg-agrega-blue-dark" : "border border-agrega-blue text-agrega-blue hover:bg-agrega-blue-soft"}`}
                      >
                        Pedir proposta
                      </a>
                    </div>
                  </div>
                );
              })}
              <div className="flex flex-col rounded-3xl border border-dashed border-[#B8C4D6] bg-agrega-surface p-7">
                <h3 className="font-display text-[26px] font-extrabold">Sob medida</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-agrega-muted">
                  Precisa de outra combinação de módulos? Montamos o pacote com você numa conversa rápida. {pagina.sempre} vêm sempre.
                </p>
                <div className="mt-auto pt-8">
                  <a href="#reuniao" className="btn-contorno w-full">
                    Agendar reunião
                  </a>
                </div>
              </div>
            </div>
          )}
          <p className="mt-6 text-[15px] text-agrega-muted">
            Usa outros apps do Agrega? Veja os{" "}
            <Link href="/contratar" className="font-semibold text-agrega-blue hover:text-agrega-blue-dark">
              combos com o ERP
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="px-6 pb-16 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-7 rounded-3xl border border-agrega-line-strong p-8 md:grid-cols-3">
          {[
            ["01", "Peça a proposta", pagina.planoUnico ? "Diga quantos usuários precisa." : "Escolha o pacote e diga quantos usuários precisa."],
            ["02", "Receba os valores", "A proposta chega por e-mail, feita para a sua empresa."],
            ["03", "Comece a usar", "Aceite, pague a implantação com a primeira mensalidade e comece com o acompanhamento do time."],
          ].map(([n, t, d]) => (
            <div key={n}>
              <p className="font-mono text-[13px] text-agrega-blue">{n}</p>
              <h3 className="mt-2 font-display text-[19px] font-bold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-agrega-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reuniao" className="scroll-mt-24 border-t border-agrega-line bg-agrega-surface px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div>
            <p className="rotulo">Reunião</p>
            <h2 className="titulo-secao mt-4 text-[32px] md:text-[40px]">
              Prefere <b>conhecer antes</b>?
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-agrega-muted">
              Diga o melhor dia e horário. Mostramos o {produto.nome} com o jeito de trabalhar da sua {pagina.publico} e tiramos as
              dúvidas{pagina.planoUnico ? "" : " sobre os pacotes"}.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-agrega-muted">Confirmamos o horário por WhatsApp ou e-mail.</p>
          </div>
          <FormReuniao appInicial={pagina.conta} />
        </div>
      </section>

      <section className="border-t border-agrega-line px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
          <span className="text-agrega-subtle">Os outros apps:</span>
          {outros.map((a) => (
            <Link key={a.slug} href={`/produtos/${a.slug}`} className="font-semibold text-agrega-blue hover:text-agrega-blue-dark">
              {a.nomeCurto}
            </Link>
          ))}
          <Link href="/produtos/vista" className="font-semibold text-agrega-blue hover:text-agrega-blue-dark">
            Vista
          </Link>
        </div>
      </section>

      {/* No celular, os dois botões ficam presos no pé da tela. */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-agrega-line-strong bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <a href={pagina.planoUnico ? linkProposta(pagina.conta) : "#pacotes"} className="btn-primario h-12 flex-1 px-3 text-[15px]">
          Pedir proposta
        </a>
        <a href="#reuniao" className="btn-contorno h-12 flex-1 px-3 text-[15px]">
          Agendar reunião
        </a>
      </div>
    </div>
  );
}
