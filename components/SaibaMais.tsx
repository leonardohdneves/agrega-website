"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { CONTA_URL, paginasApps } from "@/lib/pacotes";
import { campanhaDaVisita } from "@/components/CampanhaNoPedido";

// Botão Saiba mais (22/12/2026, pedido do Leo): abre um cadastro curto e quem preenche já vira lead
// no funil do Agrega Conta, com a página e a campanha de origem (?c= no link), quando houver.
// Nada é guardado no navegador: o código da campanha fica só na memória da aba.

const APPS = [
  ["erp", "Agrega ERP"],
  ["incorporadoras", "Incorporadoras"],
  ["crm", "CRM"],
  ["hub", "Hub"],
  ["concreteiras", "ERP - Concreteiras"],
  ["vista", "Vista"],
] as const;

// O Agrega Conta ainda não tem o Vista entre os apps e descarta esse id. A escolha vai também na mensagem,
// que o Conta guarda no histórico do lead e mostra no aviso por e-mail.
const recado = (apps: string[]) => (apps.includes("vista") ? "Marcou o Agrega Vista na lista de apps do site." : undefined);

const campo =
  "mt-1.5 h-12 w-full rounded-xl border border-agrega-line-strong bg-white px-3.5 text-[15px] font-normal text-agrega-ink outline-none focus:border-agrega-blue";

/** App da página de pacotes em que a pessoa está (/produtos/hub marca o Hub). */
function appDaPagina(caminho: string) {
  const slug = caminho.match(/^\/produtos\/([^/]+)/)?.[1];
  if (slug === "vista") return "vista";
  return paginasApps.find((a) => a.slug === slug)?.conta;
}

export default function SaibaMais({ className, rotulo = "Saiba mais" }: { className: string; rotulo?: string }) {
  const caminho = usePathname() || "/";
  const [aberto, setAberto] = useState(false);
  const [apps, setApps] = useState<string[]>([]);
  const [estado, setEstado] = useState<"livre" | "enviando" | "enviado">("livre");
  const [erro, setErro] = useState("");
  const primeiro = useRef<HTMLInputElement>(null);

  function abrir() {
    const a = appDaPagina(caminho);
    setApps(a ? [a] : []);
    setErro("");
    if (estado === "enviado") setEstado("livre");
    setAberto(true);
  }

  useEffect(() => {
    if (!aberto) return;
    primeiro.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", esc);
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = antes;
    };
  }, [aberto]);

  const alternar = (k: string) => setApps((a) => (a.includes(k) ? a.filter((x) => x !== k) : [...a, k]));

  async function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    setErro("");
    setEstado("enviando");
    try {
      const r = await fetch(`${CONTA_URL}/api/publico/interesse`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          entrada: "saiba-mais",
          nome: f.get("nome"),
          whatsapp: f.get("whatsapp"),
          email: f.get("email"),
          empresa: f.get("empresa"),
          apps,
          mensagem: recado(apps),
          whatsappAceite: f.get("aceite") === "sim",
          pagina: caminho,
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

  return (
    <>
      <button type="button" onClick={abrir} className={className}>
        {rotulo}
      </button>
      {aberto && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#0E1B2E]/60 p-0 sm:items-center sm:p-6"
          onMouseDown={(e) => e.target === e.currentTarget && setAberto(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="saiba-mais-titulo"
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 text-left text-agrega-ink shadow-2xl sm:rounded-3xl md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="saiba-mais-titulo" className="font-display text-2xl font-extrabold">
                {estado === "enviado" ? "Recebemos seu contato." : caminho === "/produtos/vista" ? "Quer saber mais sobre o Agrega Vista?" : "Quer saber mais sobre o Agrega?"}
              </h2>
              <button type="button" onClick={() => setAberto(false)} aria-label="Fechar" className="-mr-2 -mt-1 p-2 text-agrega-muted hover:text-agrega-ink">
                <X size={22} />
              </button>
            </div>

            {estado === "enviado" ? (
              <div role="status">
                <p className="mt-3 text-[16px] leading-relaxed text-agrega-muted">
                  Vamos falar com você pelo WhatsApp ou pelo e-mail. Se quiser adiantar, escreva para{" "}
                  <a href="mailto:contato@agregaerp.com.br" className="font-semibold text-agrega-blue">contato@agregaerp.com.br</a>.
                </p>
                <button type="button" onClick={() => setAberto(false)} className="btn-primario mt-6 w-full justify-center">
                  Fechar
                </button>
              </div>
            ) : (
              <form onSubmit={enviar} className="mt-2 grid gap-4">
                <p className="text-[15px] leading-relaxed text-agrega-muted">Deixe seu contato e a gente fala com você.</p>
                <label className="text-sm font-medium">
                  Seu nome
                  <input ref={primeiro} name="nome" required maxLength={120} autoComplete="name" className={campo} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    WhatsApp
                    <input name="whatsapp" type="tel" required placeholder="(63) 9 0000-0000" autoComplete="tel" className={campo} />
                  </label>
                  <label className="text-sm font-medium">
                    E-mail
                    <input name="email" type="email" required maxLength={120} autoComplete="email" className={campo} />
                  </label>
                </div>
                <label className="text-sm font-medium">
                  Empresa (opcional)
                  <input name="empresa" maxLength={120} autoComplete="organization" className={campo} />
                </label>
                <fieldset>
                  <legend className="text-sm font-medium">Apps que interessam (opcional)</legend>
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
                <label className="flex items-start gap-3 text-sm leading-relaxed text-agrega-muted">
                  <input type="checkbox" name="aceite" value="sim" className="mt-0.5 h-5 w-5 shrink-0 accent-agrega-blue" />
                  Quero receber novidades do Agrega pelo WhatsApp. Posso sair quando quiser.
                </label>
                {/* Campo escondido: só robô preenche. */}
                <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
                {erro && (
                  <p className="text-sm font-medium text-red-700" role="alert">
                    {erro}
                  </p>
                )}
                <button type="submit" disabled={estado === "enviando"} className="btn-primario justify-center disabled:opacity-60">
                  {estado === "enviando" ? "Enviando..." : "Quero saber mais"}
                </button>
                <p className="text-xs leading-relaxed text-agrega-subtle">
                  Usamos seus dados só para falar com você sobre o Agrega. Veja a{" "}
                  <a href="/privacidade" className="underline">Política de Privacidade</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
