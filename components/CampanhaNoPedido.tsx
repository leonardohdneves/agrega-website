"use client";

import { useEffect } from "react";

// Quem chega ao site por um link de campanha (?c=código) leva o código ao pedido de proposta no Agrega Conta,
// em qualquer página com botão de pedido (Contratar e páginas de pacotes), também depois de navegar pelo site.
// O código fica só na memória da aba durante a visita: nada é guardado no navegador.
const CODIGO = /^[a-z0-9][a-z0-9-]{0,38}[a-z0-9]$/;
const CADASTRO = "https://conta.agregaerp.com.br/cadastro";

// Código da visita, também para os formulários do site (Saiba mais, Contato e Pedir reunião). Só na memória da aba.
let codigoDaVisita = "";
export const campanhaDaVisita = () => codigoDaVisita;

export default function CampanhaNoPedido() {
  useEffect(() => {
    const c = (new URLSearchParams(window.location.search).get("c") || "").toLowerCase();
    if (!CODIGO.test(c)) return;
    codigoDaVisita = c;
    const aoClicar = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !a.href.startsWith(CADASTRO)) return;
      const url = new URL(a.href);
      if (url.searchParams.has("c")) return;
      url.searchParams.set("c", c);
      a.href = url.toString();
    };
    document.addEventListener("click", aoClicar, true);
    document.addEventListener("auxclick", aoClicar, true);
    return () => {
      document.removeEventListener("click", aoClicar, true);
      document.removeEventListener("auxclick", aoClicar, true);
    };
  }, []);
  return null;
}
