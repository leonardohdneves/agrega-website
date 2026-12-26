// Pacotes de cada app para as páginas /produtos/<app> (18/12/2026, pedido do Leo).
// Sempre sem preço: os valores vêm só na proposta. Os pacotes e os módulos seguem o catálogo do Agrega Conta
// (agrega-conta src/modulos.js). Laudos (ERP) e o Personalizado não aparecem no site: o "Sob medida" leva à reunião.

export type Modulo = { nome: string; texto: string };
export type Pacote = { id: "essencial" | "profissional" | "completo"; nome: string; texto: string; selo?: string; modulos: Modulo[] };
export type PaginaApp = {
  /** Caminho da página: /produtos/<slug>. */
  slug: string;
  /** Id do produto em lib/produtos.ts. */
  produto: string;
  /** Id do app no Agrega Conta (pedido de proposta e reunião). */
  conta: string;
  nomeCurto: string;
  minimoUsuarios: number;
  /** Módulos que vêm sempre, no Sob medida. */
  sempre?: string;
  /** Quem usa, para o texto da reunião. */
  publico: string;
  pacotes: Pacote[];
  /** Plano único: os recursos do produto no lugar dos pacotes. */
  planoUnico?: boolean;
};

const ERP = {
  engenharia: { nome: "Engenharia", texto: "Orçamento, cronograma, canteiro e acompanhamento da obra." },
  financeiro: { nome: "Financeiro", texto: "Contas a pagar e a receber, conciliação bancária e notas fiscais." },
  suprimentos: { nome: "Suprimentos", texto: "Solicitações, cotações, pedidos, estoque e contratos com prestadores." },
  gerencial: { nome: "Gerencial", texto: "DRE, fluxo de caixa, indicadores e relatórios das obras." },
  administrativo: { nome: "Administrativo", texto: "Cadastro de clientes, fornecedores e colaboradores." },
  comercial: { nome: "Comercial", texto: "Propostas e contratos com os seus clientes, com as parcelas a receber." },
};

const INC = {
  terreno: { nome: "Terreno e viabilidade", texto: "Potencial construtivo, quadro de áreas, custo pelo CUB e fluxo de caixa com TIR, VPL e payback." },
  aquisicao: { nome: "Aquisição", texto: "A compra do terreno, com permuta, pagamentos e documentos." },
  projetos: { nome: "Projetos e aprovações", texto: "Os projetos do empreendimento e o andamento das aprovações." },
  incorporacao: { nome: "Incorporação", texto: "O registro da incorporação e os documentos que ele pede." },
  vendas: { nome: "Vendas", texto: "Tabela, unidades vendidas e o que entra no caixa do empreendimento." },
  obra: { nome: "Obra", texto: "Custo e avanço da obra comparados ao estudo de viabilidade." },
  entrega: { nome: "Entrega", texto: "Habite-se e entrega das unidades aos compradores." },
};

const CRM = {
  espelho: { nome: "Espelho de vendas", texto: "As unidades de cada empreendimento, com a situação de cada uma e a tabela de preços." },
  reservas: { nome: "Reservas", texto: "Reserva de unidades com prazo, para segurar a venda." },
  funil: { nome: "Funil", texto: "Funil de leads com ficha, agenda e cadastro rápido no plantão." },
  propostas: { nome: "Propostas", texto: "Propostas com simulador e aprovação de desconto." },
  gestao: { nome: "Gestão comercial", texto: "Corretores, imobiliárias parceiras, comissões e o painel com VGV, VSO e conversão." },
};

const HUB = {
  documentos: { nome: "Documentos e etapas", texto: "Pastas por disciplina, revisões e entregas em IFC, DWG e PDF em cada etapa." },
  pendencias: { nome: "Pendências e reuniões", texto: "Pendências com responsável e prazo, reuniões e atas." },
  compatibilizacao: { nome: "Compatibilização", texto: "Ciclos de compatibilização entre as disciplinas." },
  bep: { nome: "BEP", texto: "O plano de execução BIM, com as regras combinadas entre as equipes." },
  obra: { nome: "Obra", texto: "Os projetos em dia para quem está na obra." },
  relatorios: { nome: "Relatórios e painel", texto: "Relatório semanal e painel do andamento dos projetos." },
};

export const paginasApps: PaginaApp[] = [
  {
    slug: "erp",
    produto: "construtoras",
    conta: "erp",
    nomeCurto: "ERP",
    minimoUsuarios: 3,
    sempre: "Engenharia, Financeiro e Suprimentos",
    publico: "construtora",
    pacotes: [
      { id: "essencial", nome: "Essencial", texto: "Os três módulos que tocam a obra.", modulos: [ERP.engenharia, ERP.financeiro, ERP.suprimentos] },
      { id: "completo", nome: "Completo", texto: "Tudo do Essencial, mais a gestão da empresa.", selo: "Base dos combos", modulos: [ERP.gerencial, ERP.administrativo, ERP.comercial] },
    ],
  },
  {
    slug: "incorporadoras",
    produto: "incorporadoras",
    conta: "incorporadoras",
    nomeCurto: "Incorporadoras",
    minimoUsuarios: 2,
    sempre: "Terreno e viabilidade e Aquisição",
    publico: "incorporadora",
    pacotes: [
      { id: "essencial", nome: "Essencial", texto: "Para estudar e comprar o terreno.", modulos: [INC.terreno, INC.aquisicao] },
      { id: "profissional", nome: "Profissional", texto: "Tudo do Essencial, mais projetos e incorporação.", modulos: [INC.projetos, INC.incorporacao] },
      { id: "completo", nome: "Completo", texto: "Tudo do Profissional, até a entrega das unidades.", modulos: [INC.vendas, INC.obra, INC.entrega] },
    ],
  },
  {
    slug: "crm",
    produto: "crm",
    conta: "crm",
    nomeCurto: "CRM",
    minimoUsuarios: 3,
    sempre: "Espelho de vendas e Reservas",
    publico: "incorporadora",
    pacotes: [
      { id: "essencial", nome: "Essencial", texto: "O espelho de vendas e as reservas.", modulos: [CRM.espelho, CRM.reservas] },
      { id: "profissional", nome: "Profissional", texto: "Tudo do Essencial, mais o funil de leads.", modulos: [CRM.funil] },
      { id: "completo", nome: "Completo", texto: "Tudo do Profissional, mais propostas e gestão comercial.", modulos: [CRM.propostas, CRM.gestao] },
    ],
  },
  {
    slug: "hub",
    produto: "hub",
    conta: "hub",
    nomeCurto: "Hub",
    minimoUsuarios: 3,
    sempre: "Documentos e etapas e Pendências e reuniões",
    publico: "empresa",
    pacotes: [
      { id: "essencial", nome: "Essencial", texto: "Documentos, revisões e pendências.", modulos: [HUB.documentos, HUB.pendencias] },
      { id: "profissional", nome: "Profissional", texto: "Tudo do Essencial, mais compatibilização e BEP.", modulos: [HUB.compatibilizacao, HUB.bep] },
      { id: "completo", nome: "Completo", texto: "Tudo do Profissional, mais obra e relatórios.", modulos: [HUB.obra, HUB.relatorios] },
    ],
  },
  {
    slug: "concreteiras",
    produto: "concreteiras",
    conta: "concreteiras",
    nomeCurto: "ERP - Concreteiras",
    minimoUsuarios: 3,
    publico: "concreteira",
    pacotes: [],
    planoUnico: true,
  },
];

export const paginaDoProduto = (produtoId: string) => paginasApps.find((a) => a.produto === produtoId);

/** Endereço da página de cada produto. O Vista ainda não tem pacotes: usa página própria (app/produtos/vista), com o id no endereço. */
export const linkDoProduto = (produtoId: string) => `/produtos/${paginaDoProduto(produtoId)?.slug ?? produtoId}`;

/** Pedido de proposta no Agrega Conta, com o app e o pacote já marcados. */
export const CONTA_URL = "https://conta.agregaerp.com.br";
export function linkProposta(app: string, pacote?: string) {
  return `${CONTA_URL}/cadastro?app=${app}${pacote ? `&pacote_${app}=${pacote}` : ""}`;
}
