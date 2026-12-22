/**
 * Apresentações da área protegida (/apresentacoes).
 *
 * Cada apresentação é uma lista de slides. Para criar outra, copie um bloco do array `apresentacoes`,
 * mude o slug (vira o endereço /apresentacoes/<slug>) e os slides.
 *
 * Atenção: este repositório é público no GitHub, então o texto dos slides fica visível lá.
 * Use aqui só conteúdo que já pode ser mostrado a clientes.
 */
export type Slide =
  | { tipo: "capa"; rotulo: string; titulo: string; texto: string }
  | { tipo: "texto"; rotulo: string; titulo: string; texto?: string; itens?: { texto: string; cor?: string }[] }
  | { tipo: "produtos"; rotulo: string; titulo: string; texto: string }
  | { tipo: "produto"; id: string; extra?: { rotulo: string; texto: string; itens: string[] } }
  | { tipo: "passos"; rotulo: string; titulo: string; passos: { titulo: string; texto: string }[] }
  | { tipo: "segmentos"; rotulo: string; titulo: string; itens: string[] }
  | { tipo: "fechamento"; rotulo: string; titulo: string; texto: string; contato: string[] };

export type Apresentacao = {
  slug: string;
  titulo: string;
  resumo: string;
  slides: Slide[];
};

export const apresentacoes: Apresentacao[] = [
  {
    slug: "agrega-visao-geral",
    titulo: "O Agrega: visão geral",
    resumo: "O que é o Agrega, os cinco produtos, o Agrega Conta e como contratar.",
    slides: [
      {
        tipo: "capa",
        rotulo: "Software para a construção civil",
        titulo: "Gestão de **obras**, **terrenos**, **vendas**, **frotas** e **projetos** conectada num **só lugar**.",
        texto:
          "Cinco produtos com a mesma base de dados, feitos para quem constrói, incorpora, vende imóveis, entrega concreto e coordena projetos.",
      },
      {
        tipo: "texto",
        rotulo: "Por que o Agrega",
        titulo: "Feito por quem **conhece a obra**.",
        texto:
          "O Agrega nasceu da experiência de profissionais da engenharia e da arquitetura, para resolver o que o software genérico não resolve:",
        itens: [
          { texto: "Orçamento que vira cronograma", cor: "#1F5FAD" },
          { texto: "Viabilidade antes de comprar o terreno", cor: "#7C5CFF" },
          { texto: "Vendas do primeiro contato à proposta aceita", cor: "#DC2626" },
          { texto: "Custo por betoneira", cor: "#C2410C" },
          { texto: "Projetos compatibilizados", cor: "#15803D" },
        ],
      },
      {
        tipo: "produtos",
        rotulo: "Produtos",
        titulo: "Uma plataforma, **cinco frentes** da construção.",
        texto: "Cada empresa contrata os apps de que precisa, e todos usam a mesma base de dados.",
      },
      {
        tipo: "produto",
        id: "construtoras",
        extra: {
          rotulo: "Módulo de produção",
          texto: "Canteiro vertical: as ordens de serviço saem da engenharia direto para a equipe.",
          itens: ["OS das centrais de concreto", "OS da grua", "Kanban de OS"],
        },
      },
      { tipo: "produto", id: "incorporadoras" },
      { tipo: "produto", id: "crm" },
      { tipo: "produto", id: "concreteiras" },
      { tipo: "produto", id: "hub" },
      {
        tipo: "texto",
        rotulo: "Agrega Conta",
        titulo: "Uma **conta só** para contratar e entrar nos apps.",
        texto: "O Agrega Conta reúne a relação da empresa com o Agrega, do pedido de proposta ao dia a dia.",
        itens: [
          { texto: "Pedido de proposta direto pelo site" },
          { texto: "Proposta feita para cada empresa, com aceite e pagamento pela própria proposta" },
          { texto: "Área do cliente com os apps contratados, as faturas e a mudança de plano" },
          { texto: "Entrada nos apps a partir da mesma conta" },
        ],
      },
      {
        tipo: "passos",
        rotulo: "Contratação",
        titulo: "Como **começar**.",
        passos: [
          { titulo: "Escolha", texto: "Você escolhe os apps e o número de usuários." },
          { titulo: "Proposta", texto: "O time monta a proposta para a sua empresa." },
          { titulo: "Implantação", texto: "A implantação é paga junto com a primeira mensalidade e inclui acompanhamento do time." },
          { titulo: "Uso", texto: "A equipe começa a usar com os dados da própria empresa." },
        ],
      },
      {
        tipo: "segmentos",
        rotulo: "Para quem é",
        titulo: "**Feito para** quem constrói e projeta.",
        itens: ["Construtoras", "Incorporadoras", "Concreteiras", "Escritórios de projeto", "Coordenação BIM", "Gerenciadoras de obra"],
      },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos ver o Agrega **na prática**?",
        texto: "Uma conversa rápida para entender a operação e mostrar o produto certo, com os dados da sua empresa.",
        contato: ["agregaerp.com.br", "contato@agregaerp.com.br"],
      },
    ],
  },
];

export function apresentacaoPorSlug(slug: string): Apresentacao | undefined {
  return apresentacoes.find((a) => a.slug === slug);
}
