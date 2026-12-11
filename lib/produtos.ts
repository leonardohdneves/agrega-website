export type Produto = {
  id: string;
  nome: string;
  icone: string;
  resumo: string;
  descricao: string;
  recursos: string[];
  novo?: boolean;
  /** Cor do produto para usar sobre o fundo escuro do site. */
  cor: string;
};

export const produtos: Produto[] = [
  {
    id: "construtoras",
    cor: "#6FA3E6",
    nome: "Agrega Construtoras",
    icone: "/logos/agrega-construtoras-icone.svg",
    resumo: "Orçamento, cronograma, compras, medições e financeiro da obra num só sistema.",
    descricao:
      "ERP para planejamento, orçamento e controle de obras. Integre a equipe, acompanhe o avanço e decida com base em dados.",
    recursos: [
      "Planejamento e cronograma",
      "Orçamento integrado (orçado x realizado)",
      "Compras e medições",
      "Controle financeiro e fluxo de caixa por obra",
      "Painel executivo e relatórios gerenciais",
    ],
  },
  {
    id: "incorporadoras",
    cor: "#A897FF",
    nome: "Agrega Incorporadoras",
    icone: "/logos/agrega-incorporadoras-icone.svg",
    resumo: "Viabilidade de empreendimentos: saiba se o terreno para de pé antes de comprar.",
    descricao:
      "Estudo de viabilidade técnica e econômica de incorporação. Do potencial construtivo do terreno ao fluxo de caixa mês a mês, com os indicadores para decidir a compra.",
    recursos: [
      "Potencial construtivo e quadro de áreas (NBR 12721)",
      "Custo de obra pelo CUB, com base por estado e mês",
      "Vendas, permuta, financiamento e fluxo de caixa mensal",
      "TIR, VPL, exposição máxima e payback",
      "Cenários, sensibilidade e versões do estudo",
    ],
  },
  {
    id: "concreteiras",
    cor: "#F59A5B",
    nome: "Agrega Concreteiras",
    icone: "/logos/agrega-concreteiras-icone.svg",
    resumo: "Frota de betoneiras e bombas, operação e financeiro com custo por veículo.",
    descricao:
      "Gestão de frota e financeiro. Controle betoneiras e bombas, acompanhe custos operacionais e a lucratividade.",
    recursos: [
      "Controle de frota (betoneiras e bombas)",
      "Manutenção e abastecimento",
      "Custo por veículo",
      "Controle financeiro integrado",
      "DRE e indicadores de lucratividade",
    ],
  },
  {
    id: "hub",
    cor: "#5FD39A",
    nome: "Agrega Hub",
    icone: "/logos/agrega-hub-icone.svg",
    novo: true,
    resumo: "Ambiente comum de dados para coordenar projetos de arquitetura e engenharia.",
    descricao:
      "CDE para coordenação de projetos. Pastas por disciplina, revisões, entregas e ciclos de compatibilização num só lugar.",
    recursos: [
      "Pastas por disciplina e controle de revisões",
      "Entregas em IFC, DWG e PDF",
      "Ciclos de compatibilização e pendências",
      "Reuniões, atas e relatório semanal",
      "Acesso por papel: coordenação, projetistas e cliente",
    ],
  },
];

export const apps = [
  { href: "https://app.agregaerp.com.br", label: "Agrega Construtoras", icone: "/logos/agrega-construtoras-icone.svg" },
  { href: "https://incorporadoras.agregaerp.com.br/entrar", label: "Agrega Incorporadoras", icone: "/logos/agrega-incorporadoras-icone.svg" },
  { href: "https://agrega-app-teste.up.railway.app", label: "Agrega Concreteiras", icone: "/logos/agrega-concreteiras-icone.svg" },
  { href: "https://hub.agregaerp.com.br", label: "Agrega Hub", icone: "/logos/agrega-hub-icone.svg" },
];
