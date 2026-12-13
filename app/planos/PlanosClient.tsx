"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import CabecalhoPagina from "@/components/CabecalhoPagina";

const CADASTRO = "https://conta.agregaerp.com.br/cadastro";

// Valores iguais aos do serviço Agrega Conta (lib de preços). Em reais.
const planos = [
  {
    id: "hub",
    nome: "Agrega Hub",
    selo: "coordenação de projetos",
    icone: "/logos/agrega-hub-icone.svg",
    cor: "#15803D",
    fundo: "#E7F6EE",
    preco: 59,
    minimo: 3,
    implantacao: 490,
    itens: ["Documentos, revisões e fluxo de aprovação", "Compatibilização e pendências", "Convidado (cliente) também conta como usuário"],
  },
  {
    id: "erp",
    nome: "Agrega Construtoras",
    selo: "obras e financeiro",
    icone: "/logos/agrega-construtoras-icone.svg",
    cor: "#1F5FAD",
    fundo: "#E8EFF8",
    preco: 149,
    minimo: 3,
    implantacao: 1690,
    itens: ["Orçamento, cronograma, compras e medições", "Financeiro e fluxo de caixa por obra", "Obras ilimitadas"],
  },
  {
    id: "incorporadoras",
    nome: "Agrega Incorporadoras",
    selo: "viabilidade ao habite-se",
    icone: "/logos/agrega-incorporadoras-icone.svg",
    cor: "#5B3FD6",
    fundo: "#EFEBFF",
    preco: 119,
    minimo: 2,
    implantacao: 1490,
    itens: ["Viabilidade, memorial e quadros da NBR 12721", "Vendas, contratos e distrato", "Empreendimentos ilimitados"],
  },
  {
    id: "concreteiras",
    nome: "Agrega Concreteiras",
    selo: "usinas",
    icone: "/logos/agrega-concreteiras-icone.svg",
    cor: "#C2410C",
    fundo: "#FFF0E6",
    preco: 99,
    minimo: 3,
    implantacao: 990,
    itens: ["Pedidos, programação e entregas", "Custo por betoneira e frota", "Manutenção preventiva"],
  },
];

const pacote = [
  { apps: "1 app", mensal: "—", impl: "—", exemplo: "ERP: R$ 745/mês + R$ 1.690 única" },
  { apps: "2 apps", mensal: "10%", impl: "25%", exemplo: "ERP + Hub: R$ 936/mês + R$ 1.635 única" },
  { apps: "3 apps", mensal: "15%", impl: "50%", exemplo: "ERP + Hub + Incorporadoras: R$ 1.390/mês + R$ 1.835 única" },
  { apps: "4 apps", mensal: "20%", impl: "60%", exemplo: "Todos: R$ 1.704/mês + R$ 1.864 única" },
];

const brl2 = (n: number) =>
  "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const brl = (n: number) => "R$ " + n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });

export default function PlanosClient() {
  const [anual, setAnual] = useState(false);

  return (
    <>
      <CabecalhoPagina
        rotulo="Planos e preços"
        titulo="Escolha o plano da sua empresa."
        texto="Cobrança por usuário. Teste grátis por 15 dias, que começam quando a implantação é concluída. A implantação é cobrada antes; o cartão só é cobrado depois do teste. A assinatura renova automaticamente e você cancela quando quiser."
      />

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex justify-center md:justify-start">
          <div role="group" aria-label="Ciclo de cobrança" className="inline-flex rounded-full border border-agrega-line-strong bg-white p-1">
            {[
              { v: false, t: "Mensal" },
              { v: true, t: "Anual · 2 meses grátis" },
            ].map((o) => (
              <button
                key={o.t}
                onClick={() => setAnual(o.v)}
                aria-pressed={anual === o.v}
                className={`h-10 rounded-full px-5 text-sm font-semibold transition ${
                  anual === o.v ? "bg-agrega-ink text-white" : "text-agrega-muted hover:text-agrega-ink"
                }`}
              >
                {o.t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {planos.map((p) => {
            const valor = anual ? (p.preco * 10) / 12 : p.preco;
            return (
              <section key={p.id} className="flex flex-col rounded-3xl border border-agrega-line-strong bg-white p-6">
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
                <p className="mt-5 font-display text-4xl font-extrabold tracking-tight">
                  {brl2(valor)}
                  <span className="ml-1 text-sm font-medium text-agrega-subtle">/usuário/mês</span>
                </p>
                <p className="mt-1 h-5 text-xs text-agrega-subtle">
                  {anual ? `Cobrado ${brl(p.preco * 10)} por usuário ao ano` : " "}
                </p>
                <ul className="mt-4 space-y-2 text-[15px]">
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
                  <p className="border-t border-agrega-line-strong pt-4 text-sm text-agrega-muted">
                    Implantação única de <b className="text-agrega-ink">{brl(p.implantacao)}</b>
                  </p>
                  <a href={CADASTRO} className="btn-primario mt-4 w-full px-3 text-sm">
                    Começar teste de 15 dias
                  </a>
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-8 rounded-3xl border border-agrega-line-strong bg-agrega-surface p-6 md:p-10">
          <p className="rotulo">Pacote Agrega</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">Quanto mais apps, maior o desconto.</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-agrega-line-strong text-sm text-agrega-subtle">
                  <th className="py-3 pr-4 font-medium">Apps contratados</th>
                  <th className="py-3 pr-4 font-medium">Desconto na mensalidade</th>
                  <th className="py-3 pr-4 font-medium">Desconto na implantação</th>
                  <th className="py-3 font-medium">Exemplo (5 usuários por app)</th>
                </tr>
              </thead>
              <tbody>
                {pacote.map((l) => (
                  <tr key={l.apps} className="border-b border-agrega-line-strong last:border-0">
                    <td className="py-3.5 pr-4 font-semibold">{l.apps}</td>
                    <td className="py-3.5 pr-4">{l.mensal}</td>
                    <td className="py-3.5 pr-4">{l.impl}</td>
                    <td className="py-3.5 text-agrega-muted">{l.exemplo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-agrega-muted">Um login, uma fatura. Pix, boleto ou cartão. Valores sem impostos adicionais além dos informados. Veja os <a href="/termos" className="font-semibold text-agrega-blue hover:underline">Termos de Uso</a> e a <a href="/cancelamento-e-reembolso" className="font-semibold text-agrega-blue hover:underline">política de cancelamento e reembolso</a>.</p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Teste de 15 dias", "Use todos os recursos do app escolhido. A implantação é paga antes e, quando ela termina, começam os 15 dias de teste. O cartão é cadastrado no início e só é cobrado depois do teste: no dia 16, 50% da mensalidade (plano mensal) ou o valor anual, e a mensalidade cheia a cada 30 dias. Renova automaticamente; cancele quando quiser, sem nova cobrança."],
            ["Plano anual", "Pague 10 mensalidades e use 12: dois meses grátis em todos os apps."],
            ["Implantação", "Valor único por empresa para configurar o app e treinar sua equipe, cobrado antes do teste. Os valores da tabela são os cobrados no cadastro; escopo maior sob proposta."],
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
