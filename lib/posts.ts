import fs from "node:fs";
import path from "node:path";

export type Post = {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: string;
  produto: "construtoras" | "incorporadoras" | "concreteiras" | "hub";
  data: string; // AAAA-MM-DD
  autor: string;
  /** Foto de capa (Unsplash, licença Unsplash: uso comercial livre) e crédito do fotógrafo */
  imagem?: string;
  credito?: string;
};

// Texto de cada post em content/blog/<slug>.md
export const posts: Post[] = [
  {
    slug: "orcado-x-realizado-desvio-por-etapa",
    titulo: "Orçado x realizado: como ler o desvio por etapa antes que vire prejuízo",
    resumo: "Por que o total da obra engana, quais números acompanhar em cada etapa e o que fazer quando o desvio aparece.",
    categoria: "Orçamento",
    produto: "construtoras",
    data: "2026-12-10",
    autor: "Equipe Agrega",
    imagem: "https://agregaerp.com.br/blog/orcado-x-realizado-grafico.png",
  },
  {
    slug: "curva-s-avanco-fisico",
    titulo: "Curva S na prática: medir o avanço físico sem planilha paralela",
    resumo: "De onde vem o avanço físico, como ler previsto x realizado e por que a curva precisa sair do mesmo lugar que o orçamento.",
    categoria: "Planejamento",
    produto: "construtoras",
    data: "2026-12-10",
    autor: "Equipe Agrega",
    imagem: "https://images.unsplash.com/photo-1778074762022-c33cc42f79ae?w=1200&q=75&auto=format&fit=crop",
    credito: "alan boyce / Unsplash",
  },
  {
    slug: "custo-por-betoneira",
    titulo: "Custo por betoneira: o que entra na conta e onde a margem escapa",
    resumo: "Custos fixos e variáveis de cada caminhão, os vazamentos mais comuns e como comparar a frota veículo a veículo.",
    categoria: "Frota",
    produto: "concreteiras",
    data: "2026-12-10",
    autor: "Equipe Agrega",
    imagem: "https://images.unsplash.com/photo-1527410651988-c2f385ccd3f7?w=1200&q=75&auto=format&fit=crop",
    credito: "CHUTTERSNAP / Unsplash",
  },
  {
    slug: "manutencao-preventiva-frota",
    titulo: "Manutenção preventiva da frota: horímetro, km e alertas que evitam caminhão parado",
    resumo: "Como montar um plano preventivo que funciona, com gatilhos por quilometragem, horas e calendário.",
    categoria: "Manutenção",
    produto: "concreteiras",
    data: "2026-12-10",
    autor: "Equipe Agrega",
    imagem: "https://images.unsplash.com/photo-1777213003301-9efd6d58357d?w=1200&q=75&auto=format&fit=crop",
    credito: "Diego Romeo / Unsplash",
  },
  {
    slug: "o-que-e-cde",
    titulo: "O que é um CDE e por que a coordenação de projetos precisa de um",
    resumo: "Ambiente comum de dados, estados da informação, revisões e status: o que muda quando o projeto sai do e-mail.",
    categoria: "Coordenação de projetos",
    produto: "hub",
    data: "2026-12-10",
    autor: "Equipe Agrega",
    imagem: "https://images.unsplash.com/photo-1781888688940-5730c3fd5baf?w=1200&q=75&auto=format&fit=crop",
    credito: "Jonathan Borba / Unsplash",
  },
  {
    slug: "ciclos-de-compatibilizacao",
    titulo: "Ciclos de compatibilização por etapa: prazos, portões e pendências",
    resumo: "Como dar ritmo à compatibilização com etapas, ciclos, matriz de pares e pendências classificadas.",
    categoria: "Coordenação de projetos",
    produto: "hub",
    data: "2026-12-10",
    autor: "Equipe Agrega",
    imagem: "https://images.unsplash.com/photo-1581094488379-6a10d04c0f04?w=1200&q=75&auto=format&fit=crop",
    credito: "ThisisEngineering / Unsplash",
  },
  {
    slug: "antes-de-comprar-o-terreno-a-conta-fecha",
    titulo: "Antes de comprar o terreno, saiba se a conta fecha",
    resumo: "As cinco perguntas que um estudo de viabilidade precisa responder e onde a conta costuma escapar.",
    categoria: "Viabilidade",
    produto: "incorporadoras",
    data: "2026-12-15",
    autor: "Equipe Agrega",
  },
  {
    slug: "o-terreno-vale-a-compra",
    titulo: "O terreno vale a compra? O que ele permite e o que ele rende",
    resumo: "Separar o que o lote permite construir do que o negócio rende, e os erros comuns na hora de decidir.",
    categoria: "Viabilidade",
    produto: "incorporadoras",
    data: "2026-12-15",
    autor: "Equipe Agrega",
  },
  {
    slug: "viabilidade-do-terreno-em-minutos",
    titulo: "Viabilidade do terreno em minutos: triagem rápida sem perder o rigor",
    resumo: "Como separar triagem e estudo completo e o que ajuda a ganhar velocidade sem pular a diligência.",
    categoria: "Viabilidade",
    produto: "incorporadoras",
    data: "2026-12-15",
    autor: "Equipe Agrega",
  },
  {
    slug: "margem-tir-e-fluxo-de-caixa",
    titulo: "Margem, TIR e fluxo de caixa: o que olhar antes de comprar o terreno",
    resumo: "O que cada indicador responde, por que olhar o fluxo mês a mês e como usar sensibilidade e cenários.",
    categoria: "Indicadores",
    produto: "incorporadoras",
    data: "2026-12-15",
    autor: "Equipe Agrega",
  },
];

export function buscarPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function textoDoPost(slug: string) {
  return fs.readFileSync(path.join(process.cwd(), "content", "blog", `${slug}.md`), "utf8");
}

export function dataPorExtenso(data: string) {
  const [a, m, d] = data.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

export function minutosDeLeitura(texto: string) {
  return Math.max(1, Math.round(texto.split(/\s+/).length / 200));
}

/** Cor do selo de categoria: o Hub usa verde, os demais o azul da marca. */
export function classeCategoria(produto: Post["produto"]) {
  return produto === "hub" ? "bg-agrega-hub-soft text-agrega-hub-dark" : "bg-agrega-blue-soft text-agrega-blue";
}
