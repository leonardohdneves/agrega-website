"use client";

import { useState } from "react";
import { CONTA_URL } from "@/lib/pacotes";
import { campanhaDaVisita } from "@/components/CampanhaNoPedido";

// Pedido de reunião da página de pacotes (18/12/2026, escolha do Leo: formulário com dia e turno).
// Vai para o Agrega Conta, que cria o lead no funil e avisa o Leo. O horário é confirmado por WhatsApp ou e-mail.

const APPS = [
  ["erp", "Agrega ERP"],
  ["incorporadoras", "Incorporadoras"],
  ["crm", "CRM"],
  ["hub", "Hub"],
  ["concreteiras", "ERP - Concreteiras"],
] as const;

const diaBr = (d: Date) => new Date(d.getTime() - 3 * 3600e3).toISOString().slice(0, 10); // Brasília
const somaDias = (n: number) => diaBr(new Date(Date.now() + n * 86400e3));

const campo =
  "mt-1.5 h-12 w-full rounded-xl border border-agrega-line-strong bg-white px-3.5 text-[15px] font-normal text-agrega-ink outline-none focus:border-agrega-blue";

export default function FormReuniao({ appInicial }: { appInicial: string }) {
  const [apps, setApps] = useState<string[]>([appInicial]);
  const [turno, setTurno] = useState<"manha" | "tarde">("manha");
  const [estado, setEstado] = useState<"livre" | "enviando" | "enviado">("livre");
  const [erro, setErro] = useState("");

  const alternar = (k: string) => setApps((a) => (a.includes(k) ? a.filter((x) => x !== k) : [...a, k]));

  async function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    setErro("");
    if (!apps.length) return setErro("Escolha ao menos um app.");
    setEstado("enviando");
    try {
      const r = await fetch(`${CONTA_URL}/api/publico/reuniao`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nome: f.get("nome"),
          empresa: f.get("empresa"),
          whatsapp: f.get("whatsapp"),
          email: f.get("email"),
          dia: f.get("dia"),
          turno,
          apps,
          mensagem: f.get("mensagem"),
          campanha: campanhaDaVisita(),
          site: f.get("site"),
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro || "Não deu para enviar agora. Tente de novo em instantes.");
      setEstado("enviado");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não deu para enviar agora.");
      setEstado("livre");
    }
  }

  if (estado === "enviado") {
    return (
      <div className="rounded-3xl border border-agrega-line-strong bg-white p-8" role="status">
        <p className="font-display text-2xl font-extrabold">Pedido recebido.</p>
        <p className="mt-3 text-[16px] leading-relaxed text-agrega-muted">
          Vamos confirmar o horário por WhatsApp ou e-mail. Se quiser adiantar, escreva para{" "}
          <a href="mailto:contato@agregaerp.com.br" className="font-semibold text-agrega-blue">contato@agregaerp.com.br</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="grid gap-4 rounded-3xl border border-agrega-line-strong bg-white p-6 sm:grid-cols-2 md:p-8">
      <label className="text-sm font-medium">
        Seu nome
        <input name="nome" required maxLength={120} autoComplete="name" className={campo} />
      </label>
      <label className="text-sm font-medium">
        Empresa
        <input name="empresa" required maxLength={120} autoComplete="organization" className={campo} />
      </label>
      <label className="text-sm font-medium">
        WhatsApp
        <input name="whatsapp" type="tel" required placeholder="(63) 9 0000-0000" autoComplete="tel" className={campo} />
      </label>
      <label className="text-sm font-medium">
        E-mail
        <input name="email" type="email" required maxLength={120} autoComplete="email" className={campo} />
      </label>
      <label className="text-sm font-medium">
        Dia preferido
        <input name="dia" type="date" required min={somaDias(1)} max={somaDias(60)} className={campo} />
        <span className="mt-1 block text-xs font-normal text-agrega-subtle">De segunda a sexta.</span>
      </label>
      <fieldset>
        <legend className="text-sm font-medium">Horário</legend>
        <div className="mt-1.5 flex gap-2">
          {(["manha", "tarde"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={turno === t}
              onClick={() => setTurno(t)}
              className={`h-12 flex-1 rounded-xl text-[15px] font-semibold transition ${
                turno === t ? "bg-agrega-blue text-white" : "border border-agrega-line-strong bg-white text-agrega-ink hover:border-agrega-blue"
              }`}
            >
              {t === "manha" ? "Manhã" : "Tarde"}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">Apps que quer conhecer</legend>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {APPS.map(([k, n]) => {
            const on = apps.includes(k);
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => alternar(k)}
                className={`h-10 rounded-full border px-4 text-sm font-medium transition ${
                  on ? "border-agrega-blue bg-agrega-blue-soft text-agrega-blue-dark" : "border-agrega-line-strong bg-white text-agrega-muted hover:border-agrega-blue"
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </fieldset>
      <label className="text-sm font-medium sm:col-span-2">
        Quer contar algo antes? (opcional)
        <textarea name="mensagem" rows={2} maxLength={1000} className={`${campo} h-auto py-3`} />
      </label>
      {/* Campo escondido: só robô preenche. */}
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      {erro && (
        <p className="text-sm font-medium text-red-700 sm:col-span-2" role="alert">
          {erro}
        </p>
      )}
      <button type="submit" disabled={estado === "enviando"} className="btn-primario justify-center sm:col-span-2 disabled:opacity-60">
        {estado === "enviando" ? "Enviando..." : "Pedir reunião"}
      </button>
      <p className="text-xs leading-relaxed text-agrega-subtle sm:col-span-2">
        Usamos seus dados só para falar com você sobre a reunião. Veja a{" "}
        <a href="/privacidade" className="underline">Política de Privacidade</a>.
      </p>
    </form>
  );
}
