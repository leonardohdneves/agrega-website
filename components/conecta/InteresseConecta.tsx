"use client";

import { useState } from "react";
import { CONTA_URL } from "@/lib/pacotes";
import { campanhaDaVisita } from "@/components/CampanhaNoPedido";

// Interesse no Agrega Conecta: usa a mesma entrada do Saiba mais. O perfil vai também na mensagem.

const PERFIS = [
  ["investidor", "Quero investir"],
  ["terrenista", "Tenho um terreno"],
  ["construtora", "Tenho uma construtora"],
  ["outro", "Outro assunto"],
] as const;

export default function InteresseConecta() {
  const [estado, setEstado] = useState<"livre" | "enviando" | "enviado">("livre");
  const [erro, setErro] = useState("");

  async function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const texto = String(f.get("texto") ?? "").trim();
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
          apps: ["conecta"],
          mensagem: `Interesse no Agrega Conecta. Perfil: ${f.get("perfil")}.${texto ? ` ${texto}` : ""}`,
          whatsappAceite: f.get("aceite") === "sim",
          pagina: "/conecta",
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

  if (estado === "enviado")
    return (
      <div className="cx-form" role="status">
        <h3>Recebemos seu contato</h3>
        <p>Vamos falar com você pelo WhatsApp ou pelo e-mail. As ofertas continuam fechadas até o aviso de abertura.</p>
      </div>
    );

  return (
    <form className="cx-form" onSubmit={enviar}>
      <fieldset>
        <legend>De que lado você está?</legend>
        <div className="cx-perfil">
          {PERFIS.map(([valor, nome], i) => (
            <label key={valor}>
              <input type="radio" name="perfil" value={valor} id={`cx-perfil-${valor}`} defaultChecked={i === 0} />
              <span>{nome}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="cx-campo">
        Seu nome
        <input id="cx-nome" name="nome" required maxLength={120} autoComplete="name" />
      </label>
      <div className="cx-par">
        <label className="cx-campo">
          WhatsApp com DDD
          <input id="cx-whatsapp" name="whatsapp" type="tel" required autoComplete="tel" />
        </label>
        <label className="cx-campo">
          E-mail
          <input id="cx-email" name="email" type="email" required maxLength={120} autoComplete="email" />
        </label>
      </div>
      <label className="cx-campo">
        Quer contar algo? (opcional)
        <textarea id="cx-texto" name="texto" rows={3} maxLength={400} />
      </label>
      <label className="cx-aceite">
        <input id="cx-aceite" type="checkbox" name="aceite" value="sim" />
        <span>Quero receber novidades do Agrega pelo WhatsApp. Posso sair quando quiser.</span>
      </label>
      {/* Campo escondido: só robô preenche. */}
      <input className="cx-escondido" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {erro && (
        <p className="cx-erro" role="alert">
          {erro}
        </p>
      )}
      <button className="cx-btn cx-azul" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando..." : "Quero saber quando abrir"}
      </button>
      <p className="cx-miudo">
        Usamos seus dados só para falar com você sobre o Agrega Conecta. Veja a <a href="/privacidade">Política de Privacidade</a>.
      </p>
    </form>
  );
}
