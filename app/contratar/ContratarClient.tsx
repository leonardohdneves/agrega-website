"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CabecalhoPagina from "@/components/CabecalhoPagina";

const CADASTRO = "https://conta.agregaerp.com.br/cadastro";

// Sem valores no site: os preços aparecem só na página de contratação do Agrega Conta.
const planos = [
  {
    id: "hub",
    nome: "Agrega Hub",
    selo: "coordenação de projetos",
    icone: "/logos/agrega-hub-icone.svg",
    cor: "#15803D",
    fundo: "#E7F6EE",
    minimo: 3,
    itens: ["Documentos, revisões e fluxo de aprovação", "Compatibilização e pendências", "Convidado (cliente) também conta como usuário"],
  },
  {
    id: "erp",
    nome: "Agrega ERP",
    selo: "obras e financeiro",
    icone: "/logos/agrega-construtoras-icone.svg",
    cor: "#1F5FAD",
    fundo: "#E8EFF8",
    minimo: 3,
    itens: ["Orçamento, cronograma, compras e medições", "Financeiro e fluxo de caixa por obra", "Obras ilimitadas"],
  },
  {
    id: "incorporadoras",
    nome: "Agrega Incorporadoras",
    selo: "viabilidade ao habite-se",
    icone: "/logos/agrega-incorporadoras-icone.svg",
    cor: "#5B3FD6",
    fundo: "#EFEBFF",
    minimo: 2,
    itens: ["Viabilidade, memorial e quadros da NBR 12721", "Vendas, contratos e distrato", "Empreendimentos ilimitados"],
  },
  {
    id: "crm",
    nome: "Agrega CRM",
    selo: "vendas de unidades",
    icone: "/logos/agrega-crm-icone.svg",
    cor: "#B91C1C",
    fundo: "#FDECEC",
    minimo: 3,
    itens: ["Funil de leads, reservas e espelho de vendas", "Propostas com simulador e comissões", "Corretor parceiro também conta como usuário"],
  },
  {
    id: "concreteiras",
    nome: "Agrega ERP - Concreteiras",
    selo: "usinas",
    icone: "/logos/agrega-concreteiras-icone.svg",
    cor: "#C2410C",
    fundo: "#FFF0E6",
    minimo: 3,
    itens: ["Pedidos, programação e entregas", "Custo por betoneira e frota", "Manutenção preventiva"],
  },
];

export default function ContratarClient() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Contratar"
        titulo="Escolha os apps da sua empresa."
        texto="Cobrança por usuário, com implantação única por empresa. Você escolhe os apps e o número de usuários na página de contratação, que mostra os valores. A assinatura renova automaticamente e você cancela quando quiser."
      />

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-wrap justify-center gap-5">
          {planos.map((p) => (
            <section
              key={p.id}
              className="flex w-full flex-col rounded-3xl border border-agrega-line-strong bg-white p-6 sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)]"
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icone} alt="" aria-hidden="true" className="h-11 w-11 rounded-xl" />
                <h2 className="font-display text-lg font-extrabold leading-tight">{p.nome}</h2>
              </div>
              <span
                className="mt-3 self-start rounded-full px-3 py-1 text-xs font-semibold"
                style={{ background: p.fundo, color: p.cor }}
              >
                {p.selo}
              </span>
              <ul className="mt-5 space-y-2 text-[15px]">
                <li className="flex gap-2.5">
                  <Check size={16} strokeWidth={3} className="mt-1 shrink-0" style={{ color: p.cor }} />
                  <span>Mínimo de {p.minimo} usuários</span>
                </li>
                {p.itens.map((i) => (
                  <li key={i} className="flex gap-2.5">
                    <Check size={16} strokeWidth={3} className="mt-1 shrink-0" style={{ color: p.cor }} />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <a href={CADASTRO} className="btn-primario w-full px-3 text-sm">
                  Contratar
                </a>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-8 rounded-3xl border border-agrega-line-strong bg-agrega-surface p-6 md:p-10">
          <p className="rotulo">Pacote Agrega</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">Um login e uma fatura para todos os apps.</h2>
          <p className="mt-4 max-w-2xl text-agrega-muted">
            Contrate um ou mais apps e use todos com o mesmo login. Os valores de cada app aparecem na página de contratação.
          </p>
          <p className="mt-5 text-agrega-muted">Pague por Pix, boleto ou cartão. Veja os <a href="/termos" className="font-semibold text-agrega-blue hover:underline">Termos de Uso</a> e a <a href="/cancelamento-e-reembolso" className="font-semibold text-agrega-blue hover:underline">política de cancelamento e reembolso</a>.</p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Contratação", "Na página de contratação você escolhe os apps e os usuários e vê os valores. A implantação e a primeira mensalidade são pagas juntas, e a assinatura começa quando a implantação termina. Renova automaticamente; cancele quando quiser."],
            ["Plano anual", "Pague o ano de uma vez: 12 mensalidades numa cobrança só, renovada a cada 12 meses."],
            ["Implantação", "Valor único por empresa para configurar o app e treinar sua equipe, pago junto com a primeira mensalidade. Escopo maior sob proposta."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-agrega-line-strong p-6">
              <h3 className="font-display text-lg font-extrabold">{t}</h3>
              <p className="mt-2 leading-relaxed text-agrega-muted">{d}</p>
            </div>
          ))}
        </section>

        <section className="faixa-marca mt-12 rounded-3xl px-8 pb-24 pt-12 text-white md:px-14">
          <h2 className="max-w-xl font-display text-3xl font-light leading-tight md:text-4xl">
            Time grande, vários apps ou <b className="font-extrabold">necessidade especial</b>?
          </h2>
          <p className="mt-3 max-w-xl text-white/85">Montamos uma proposta sob medida para a sua empresa.</p>
          <Link href="/contato" className="btn mt-6 bg-white text-agrega-ink hover:bg-agrega-surface">
            Fale conosco <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </>
  );
}
