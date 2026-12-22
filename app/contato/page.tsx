"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { CONTA_URL } from "@/lib/pacotes";
import { campanhaDaVisita } from "@/components/CampanhaNoPedido";

const vazio = {
  nome: "",
  email: "",
  telefone: "",
  empresa: "",
  tipo: "construtora",
  mensagem: "",
  aceite: false,
  site: "",
};

export default function ContatoPage() {
  const [formData, setFormData] = useState(vazio);
  const [estado, setEstado] = useState<"livre" | "enviando" | "enviado">("livre");
  const [erro, setErro] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const marcado = e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : undefined;
    setFormData((prev) => ({ ...prev, [name]: marcado ?? value }));
  };

  // 22/12/2026: a mensagem vai para o Agrega Conta e já vira lead no funil (antes só abria o e-mail do visitante).
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    setEstado("enviando");
    try {
      const r = await fetch(`${CONTA_URL}/api/publico/interesse`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          entrada: "contato",
          nome: formData.nome,
          email: formData.email,
          whatsapp: formData.telefone,
          empresa: formData.empresa,
          tipo: formData.tipo,
          mensagem: formData.mensagem,
          whatsappAceite: formData.aceite,
          pagina: "/contato",
          campanha: campanhaDaVisita(),
          site: formData.site,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro || "Não deu para enviar agora. Tente de novo em instantes.");
      setEstado("enviado");
      setFormData(vazio);
    } catch (er) {
      setErro(er instanceof Error ? er.message : "Não deu para enviar agora.");
      setEstado("livre");
    }
  };

  const campo =
    "mt-1.5 w-full rounded-xl border border-agrega-line-strong bg-white px-4 py-3 text-agrega-ink transition focus:border-agrega-blue focus:outline-none focus:ring-4 focus:ring-agrega-blue/10";
  const rotulo = "text-sm font-medium text-agrega-ink";

  return (
    <div className="brilho">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
        <div>
          <p className="rotulo">Contato</p>
          <h1 className="mt-3 font-display text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-[56px]">
            Fale com a gente
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-agrega-muted">
            Conte um pouco sobre sua empresa e nosso time entra em contato para agendar uma demonstração.
          </p>

          <div className="mt-10 space-y-3">
            <a
              href="mailto:contato@agregaerp.com.br"
              className="flex items-center gap-4 rounded-2xl border border-agrega-line bg-white p-4 hover:border-agrega-blue"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-agrega-blue-soft text-agrega-blue">
                <Mail size={20} />
              </span>
              contato@agregaerp.com.br
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-agrega-line bg-white p-8 shadow-xl shadow-black/5">
          <div>
            <label htmlFor="nome" className={rotulo}>Nome</label>
            <input id="nome" required name="nome" value={formData.nome} onChange={handleChange} className={campo} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className={rotulo}>E-mail</label>
              <input id="email" required type="email" name="email" value={formData.email} onChange={handleChange} className={campo} />
            </div>
            <div>
              <label htmlFor="telefone" className={rotulo}>WhatsApp</label>
              <input id="telefone" required type="tel" name="telefone" placeholder="(63) 9 0000-0000" autoComplete="tel" value={formData.telefone} onChange={handleChange} className={campo} />
            </div>
          </div>
          <div>
            <label htmlFor="empresa" className={rotulo}>Empresa</label>
            <input id="empresa" name="empresa" value={formData.empresa} onChange={handleChange} className={campo} />
          </div>
          <div>
            <label htmlFor="tipo" className={rotulo}>Tipo de negócio</label>
            <select id="tipo" name="tipo" value={formData.tipo} onChange={handleChange} className={campo}>
              <option value="construtora">Construtora / Incorporadora</option>
              <option value="concreteira">Concreteira</option>
              <option value="projetos">Escritório de projeto / Coordenação</option>
            </select>
          </div>
          <div>
            <label htmlFor="mensagem" className={rotulo}>Mensagem</label>
            <textarea id="mensagem" name="mensagem" rows={4} value={formData.mensagem} onChange={handleChange} className={campo} />
          </div>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-agrega-muted">
            <input type="checkbox" name="aceite" checked={formData.aceite} onChange={handleChange} className="mt-0.5 h-5 w-5 shrink-0 accent-agrega-blue" />
            Quero receber novidades do Agrega pelo WhatsApp. Posso sair quando quiser.
          </label>
          {/* Campo escondido: só robô preenche. */}
          <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" value={formData.site} onChange={handleChange} className="absolute -left-[9999px] h-px w-px opacity-0" />
          <p className="text-sm text-agrega-muted">
            Usamos seus dados só para responder a este contato. Veja a <Link href="/privacidade" className="font-semibold text-agrega-blue hover:underline">Política de Privacidade</Link>.
          </p>
          {erro && (
            <p className="text-sm font-medium text-red-700" role="alert">
              {erro} Se preferir, escreva para <a href="mailto:contato@agregaerp.com.br" className="font-semibold underline">contato@agregaerp.com.br</a>.
            </p>
          )}
          <button type="submit" disabled={estado === "enviando"} className="btn-primario w-full disabled:opacity-60">
            {estado === "enviando" ? "Enviando..." : "Enviar"}
          </button>
          {estado === "enviado" && (
            <p className="text-center text-green-700" role="status">
              Recebemos sua mensagem. Vamos responder pelo WhatsApp ou pelo e-mail.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
