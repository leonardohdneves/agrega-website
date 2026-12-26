export const SITE_URL = "https://agregaerp.com.br";

/** Dados estruturados (JSON-LD) que o Google usa para entender quem é a Agrega e o que o Agrega ERP faz. */
export const jsonLdOrganizacao = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Agrega",
  alternateName: ["Agrega ERP", "Agrega Hub", "Agrega Incorporadoras", "Agrega CRM", "Agrega ERP - Concreteiras", "Agrega Vista"],
  url: SITE_URL,
  logo: `${SITE_URL}/logos/agrega-simbolo.svg`,
  email: "contato@agregaerp.com.br",
  sameAs: ["https://www.youtube.com/@Agregaerp"],
};

export const jsonLdSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Agrega ERP",
  alternateName: "Agrega",
  url: SITE_URL,
  inLanguage: "pt-BR",
};

export const jsonLdErp = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Agrega ERP",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "ERP para construção civil",
  operatingSystem: "Web",
  url: `${SITE_URL}/erp-para-construtoras`,
  description:
    "ERP para construtoras: orçamento, cronograma, compras, medições, diário de obra e financeiro por obra num só sistema.",
  inLanguage: "pt-BR",
  publisher: { "@type": "Organization", name: "Agrega", url: SITE_URL },
};
