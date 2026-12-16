/**
 * Dados da empresa que aparecem no rodapé e nas páginas legais (Decreto 7.962/2013, art. 2º).
 * PREENCHER antes de publicar: o rodapé só mostra a linha da empresa quando estes campos estiverem preenchidos.
 */
export const empresa = {
  razaoSocial: "Neves Engenharia e Consultoria Ltda", // trocar quando a razão social/CNAE da Agrega for definida
  cnpj: "", // ex.: "00.000.000/0001-00"
  endereco: "", // ex.: "Rua X, 123, Sala 4, Centro, Palmas/TO, CEP 77000-000"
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
