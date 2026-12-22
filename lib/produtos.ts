export type Produto = {
  id: string;
  nome: string;
  icone: string;
  resumo: string;
  descricao: string;
  recursos: string[];
  novo?: boolean;
  /** Cor do produto para usar no site. */
  cor: string;
};

export const produtos: Produto[] = [
  {
    id: "construtoras",
    cor: "#1F5FAD",
    nome: "Agrega ERP",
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
    cor: "#7C5CFF",
    nome: "Agrega Incorporadoras",
    icone: "/logos/agrega-incorporadoras-icone.svg",
    resumo: "Viabilidade de empreendimentos: do terreno ao fluxo de caixa, decida a compra com números.",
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
    id: "crm",
    cor: "#DC2626",
    nome: "Agrega CRM",
    icone: "/logos/agrega-crm-icone.svg",
    novo: true,
    resumo: "Vendas de unidades: do primeiro contato do interessado à proposta aceita.",
    descricao:
      "CRM de vendas para incorporadoras. Funil de leads, espelho de vendas com reservas e tabela de preços, propostas com simulador e comissão dos corretores, num app ligado ao Agrega Incorporadoras.",
    recursos: [
      "Funil de leads com ficha, agenda e cadastro rápido no plantão",
      "Espelho de vendas com reservas e tabela de preços",
      "Propostas com simulador e aprovação de desconto",
      "Corretores, imobiliárias parceiras e comissões",
      "Painel comercial com VGV, VSO e conversão",
    ],
  },
  {
    id: "concreteiras",
    cor: "#C2410C",
    nome: "Agrega ERP - Concreteiras",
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
    cor: "#2FA36B",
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
  { href: "https://app.agregaerp.com.br", label: "Agrega ERP", icone: "/logos/agrega-construtoras-icone.svg" },
  { href: "https://incorporadoras.agregaerp.com.br/entrar", label: "Agrega Incorporadoras", icone: "/logos/agrega-incorporadoras-icone.svg" },
  { href: "https://crm.agregaerp.com.br", label: "Agrega CRM", icone: "/logos/agrega-crm-icone.svg" },
  { href: "https://agrega-app-teste.up.railway.app", label: "Agrega ERP - Concreteiras", icone: "/logos/agrega-concreteiras-icone.svg" },
  { href: "https://hub.agregaerp.com.br", label: "Agrega Hub", icone: "/logos/agrega-hub-icone.svg" },
];
