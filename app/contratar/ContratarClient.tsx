"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, KeyRound } from "lucide-react";
import CabecalhoPagina from "@/components/CabecalhoPagina";

// Sem valores no site: os preços vêm na proposta feita para cada empresa.
// Todo combo inclui o Agrega ERP. O Agrega Hub também é contratado sozinho, sem o ERP (pedido do Leo em 17/12/2026).

type App = { id: string; nome: string; icone: string };

const ERP: App = { id: "erp", nome: "Agrega ERP", icone: "/logos/agrega-construtoras-icone.svg" };
const HUB: App = { id: "hub", nome: "Agrega Hub", icone: "/logos/agrega-hub-icone.svg" };
const INCORPORADORAS: App = { id: "incorporadoras", nome: "Agrega Incorporadoras", icone: "/logos/agrega-incorporadoras-icone.svg" };
const CRM: App = { id: "crm", nome: "Agrega CRM", icone: "/logos/agrega-crm-icone.svg" };

const modulosErp = [
  ["Engenharia", "Orçamento, cronograma, canteiro e acompanhamento da obra."],
  ["Suprimentos", "Solicitações, cotações, pedidos, estoque e contratos com prestadores."],
  ["Financeiro", "Contas a pagar e a receber, conciliação bancária e notas fiscais."],
  ["Gerencial", "DRE, fluxo de caixa, indicadores e relatórios das obras."],
  ["Administrativo", "Cadastro de clientes, fornecedores e colaboradores."],
  ["Comercial", "Propostas e contratos com os seus clientes, com as parcelas a receber."],
];

const combos: { id: string; nome: string; texto: string; apps: App[]; destaque?: boolean }[] = [
  { id: "construtora", nome: "Construtora", texto: "Para quem executa obras.", apps: [ERP] },
  { id: "construtora-projetos", nome: "Construtora + Projetos", texto: "Para quem também coordena projetos.", apps: [ERP, HUB] },
  { id: "incorporadora", nome: "Incorporadora", texto: "Da viabilidade à venda das unidades.", apps: [ERP, INCORPORADORAS, CRM] },
  {
    id: "completo",
    nome: "Completo",
    texto: "Toda a família Agrega numa empresa, com todos os módulos do ERP.",
    apps: [ERP, INCORPORADORAS, CRM, HUB],
    destaque: true,
  },
];

// O pedido de proposta é feito no Agrega Conta, que já abre com os apps do combo marcados.
// Quem chega por um link de campanha (?c=código) leva o código junto, para o lead ficar marcado com a campanha.
// Nada fica guardado no navegador: o código só segue nesta visita à página.
const PEDIDO = "https://conta.agregaerp.com.br/cadastro";
const CODIGO = /^[a-z0-9][a-z0-9-]{0,38}[a-z0-9]$/;
function linkProposta(apps: string[], campanha = "") {
  const c = campanha ? `&c=${campanha}` : "";
  return `${PEDIDO}?${apps.map((a) => `app=${a}`).join("&")}${c}`;
}

export default function ContratarClient() {
  const [campanha, setCampanha] = useState("");
  useEffect(() => {
    const c = (new URLSearchParams(window.location.search).get("c") || "").toLowerCase();
    if (CODIGO.test(c)) setCampanha(c);
  }, []);
  return (
    <>
      <CabecalhoPagina
        rotulo="Contratar"
        titulo="Os combos começam pelo Agrega ERP."
        texto="O ERP é a base da sua empresa: engenharia, suprimentos, financeiro, gerencial, administrativo e comercial já vêm juntos. Os outros apps se somam a ele e alimentam o mesmo financeiro."
      />

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <section className="rounded-3xl border border-agrega-line-strong bg-agrega-blue-soft p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ERP.icone} alt="" aria-hidden="true" className="h-12 w-12 rounded-xl" />
            <div>
              <h2 className="font-display text-2xl font-extrabold">Agrega ERP</h2>
              <p className="text-sm font-semibold text-agrega-blue">Base de todos os combos · mínimo de 3 usuários</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modulosErp.map(([nome, texto]) => (
              <div key={nome} className="rounded-2xl bg-white p-5">
                <h3 className="font-display text-base font-extrabold">{nome}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-agrega-muted">{texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Escolha o combo da sua empresa</h2>
          <p className="mt-3 text-agrega-muted">Os combos incluem o Agrega ERP, e o Agrega Hub também é contratado sozinho. Você escolhe o número de usuários de cada app.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {combos.map((c) => (
              <section
                key={c.id}
                className={`flex flex-col rounded-3xl border bg-white p-6 ${
                  c.destaque ? "border-agrega-blue shadow-azul" : "border-agrega-line-strong"
                }`}
              >
                <h3 className="font-display text-xl font-extrabold">{c.nome}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-agrega-muted">{c.texto}</p>
                <ul className="mt-5 space-y-3">
                  {c.apps.map((a) => (
                    <li key={a.nome} className="flex items-center gap-3 text-[15px] font-medium">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.icone} alt="" aria-hidden="true" className="h-8 w-8 rounded-lg" />
                      {a.nome}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <a href={linkProposta(c.apps.map((a) => a.id), campanha)} className="btn-primario w-full px-3 text-sm">
                    Solicitar proposta
                  </a>
                </div>
              </section>
            ))}
          </div>
          <section className="mt-5 flex flex-col gap-4 rounded-3xl border border-agrega-line-strong bg-white p-6 sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={HUB.icone} alt="" aria-hidden="true" className="h-12 w-12 shrink-0 rounded-xl" />
            <div className="flex-1">
              <h3 className="font-display text-xl font-extrabold">Agrega Hub sozinho</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-agrega-muted">
                Para quem só coordena projetos. Contratado sem o Agrega ERP.
              </p>
            </div>
            <a href={linkProposta([HUB.id], campanha)} className="btn-primario px-6 text-sm sm:w-auto">
              Solicitar proposta
            </a>
          </section>
        </section>

        <section className="mt-8 flex flex-col gap-4 rounded-3xl border border-agrega-line-strong bg-agrega-surface p-6 md:flex-row md:items-start md:p-10">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-agrega-blue-soft text-agrega-blue">
            <KeyRound size={22} />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight">Um e-mail e uma senha para todos os apps.</h2>
            <p className="mt-3 max-w-2xl text-agrega-muted">
              O dono entra uma vez na área do cliente do Agrega Conta e abre cada app contratado sem digitar outra senha. Uma fatura só para o combo inteiro.
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-agrega-line-strong p-6 md:p-10">
          <p className="flex gap-2.5 text-agrega-muted">
            <Check size={18} strokeWidth={3} className="mt-0.5 shrink-0 text-agrega-blue" />
            <span>
              Os valores vêm na proposta, feita para a sua empresa. A implantação e a primeira mensalidade são pagas juntas, e a assinatura começa quando a implantação termina.
            </span>
          </p>
          <p className="mt-3 flex gap-2.5 text-agrega-muted">
            <Check size={18} strokeWidth={3} className="mt-0.5 shrink-0 text-agrega-blue" />
            <span>
              Usina de concreto? O Agrega ERP - Concreteiras tem proposta própria.{" "}
              <a href={linkProposta(["concreteiras"], campanha)} className="font-semibold text-agrega-blue hover:underline">
                Solicitar proposta
              </a>
            </span>
          </p>
          <p className="mt-5 text-sm text-agrega-muted">
            Pague por Pix, boleto ou cartão. Veja os{" "}
            <a href="/termos" className="font-semibold text-agrega-blue hover:underline">Termos de Uso</a> e a{" "}
            <a href="/cancelamento-e-reembolso" className="font-semibold text-agrega-blue hover:underline">política de cancelamento e reembolso</a>.
          </p>
        </section>

        <section className="faixa-marca mt-12 rounded-3xl px-8 pb-24 pt-12 text-white md:px-14">
          <h2 className="max-w-xl font-display text-3xl font-light leading-tight md:text-4xl">
            Quer ver o Agrega <b className="font-extrabold">funcionando</b> antes de decidir?
          </h2>
          <p className="mt-3 max-w-xl text-white/85">Agende uma demonstração com o nosso time.</p>
          <Link href="/contato" className="btn mt-6 bg-white text-agrega-ink hover:bg-agrega-surface">
            Fale conosco <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </>
  );
}
