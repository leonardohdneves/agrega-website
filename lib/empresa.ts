/**
 * Dados da empresa que aparecem no rodapé e nas páginas legais (Decreto 7.962/2013, art. 2º).
 * PREENCHER antes de publicar: o rodapé só mostra a linha da empresa quando estes campos estiverem preenchidos.
 */
export const empresa = {
  razaoSocial: "Agrega Inova Simples (I.S.)", // cartão CNPJ de 16/12/2026; trocar quando a nova razão social sair
  cnpj: "64.095.641/0001-50",
  endereco: "Rua dos Crisântemos, 3, Qd 42 Lt 03, Jardim Bela Vista, Palmas/TO, CEP 77060-613",
  /** Endereço do Agrega Conta (cadastro e cancelamento). Trocar pelo domínio próprio quando existir. */
  contaUrl: "https://web-production-c0e4cafe.up.railway.app",
  emailContato: "contato@agregaerp.com.br",
  emailPrivacidade: "privacidade@agregaerp.com.br",
  /** Versão dos textos legais: mesma de agrega-conta (src/legal.js). Mude a data a cada alteração de texto. */
  versaoLegal: "2026-12-16-minuta",
  /** Enquanto os textos não forem revisados por advogado, as páginas mostram o aviso de minuta. */
  minuta: true,
};
export const empresaCompleta = () => Boolean(empresa.razaoSocial && empresa.cnpj && empresa.endereco);
