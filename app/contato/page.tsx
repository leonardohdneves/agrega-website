"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

const vazio = {
  nome: "",
  email: "",
  telefone: "",
  empresa: "",
  tipo: "construtora",
  mensagem: "",
};

export default function ContatoPage() {
  const [formData, setFormData] = useState(vazio);
  const [enviado, setEnviado] = useState(false);

  // Vindo do botão "Solicitar proposta" da página Contratar: já escreve o combo na mensagem.
  useEffect(() => {
    const combo = new URLSearchParams(window.location.search).get("combo");
    if (!combo) return;
    setFormData((prev) => ({
      ...prev,
      tipo: combo.includes("Concreteiras") ? "concreteira" : prev.tipo,
      mensagem: prev.mensagem || `Quero uma proposta do combo ${combo}.`,
    }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ainda não há backend: abre o e-mail do visitante já preenchido (nada é enviado sem ele confirmar).
    const corpo = `Nome: ${formData.nome}\nE-mail: ${formData.email}\nTelefone: ${formData.telefone}\nEmpresa: ${formData.empresa}\nTipo: ${formData.tipo}\n\n${formData.mensagem}`;
    window.location.href = `mailto:contato@agregaerp.com.br?subject=${encodeURIComponent("Contato pelo site")}&body=${encodeURIComponent(corpo)}`;
    setEnviado(true);
    setFormData(vazio);
    setTimeout(() => setEnviado(false), 4000);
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
              <label htmlFor="telefone" className={rotulo}>Telefone</label>
              <input id="telefone" name="telefone" value={formData.telefone} onChange={handleChange} className={campo} />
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
          <p className="text-sm text-agrega-muted">
            Usamos seus dados só para responder a este contato. Veja a <Link href="/privacidade" className="font-semibold text-agrega-blue hover:underline">Política de Privacidade</Link>.
          </p>
          <button type="submit" className="btn-primario w-full">
            Abrir meu e-mail para enviar
          </button>
          {enviado && <p className="text-center text-green-700">Abrimos o seu aplicativo de e-mail com a mensagem pronta. Confirme o envio por lá.</p>}
        </form>
      </div>
    </div>
  );
}
