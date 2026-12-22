/**
 * Apresentações da área protegida (/apresentacoes).
 *
 * Cada apresentação é uma lista de slides. Para criar outra, copie um bloco do array `apresentacoes`,
 * mude o slug (vira o endereço /apresentacoes/<slug>) e os slides.
 *
 * Atenção: este repositório é público no GitHub, então o texto dos slides fica visível lá.
 * Use aqui só conteúdo que já pode ser mostrado a clientes.
 */
import { videosPublicados, type Video } from "@/lib/videos";

export type Slide =
  /** `produto`: mostra o ícone e o nome do app no lugar da marca do Agrega. */
  | { tipo: "capa"; rotulo: string; titulo: string; texto: string; produto?: string }
  | { tipo: "texto"; rotulo: string; titulo: string; texto?: string; itens?: { texto: string; cor?: string }[] }
  | { tipo: "produtos"; rotulo: string; titulo: string; texto: string }
  | { tipo: "produto"; id: string; extra?: { rotulo: string; texto: string; itens: string[] } }
  | { tipo: "passos"; rotulo: string; titulo: string; passos: { titulo: string; texto: string }[] }
  | { tipo: "segmentos"; rotulo: string; titulo: string; itens: string[] }
  | { tipo: "fechamento"; rotulo: string; titulo: string; texto: string; contato: string[] }
  /** Os pacotes do app, tirados de lib/pacotes.ts (sempre sem preço). `app` é o slug de /produtos/<app>. */
  | { tipo: "pacotes"; app: string; rotulo: string; titulo: string };

export type Apresentacao = {
  slug: string;
  titulo: string;
  resumo: string;
  /** Id do produto em lib/produtos.ts: dá a cor e o ícone da apresentação. Vazio na apresentação geral. */
  produto?: string;
  /**
   * Vídeo de apresentação que aparece ao lado, na lista, e no botão Vídeo durante a apresentação.
   * São ids de lib/videos.ts, em ordem de preferência: vale o primeiro que já tiver código do YouTube.
   * Enquanto nenhum tiver código, a lista mostra o lugar do vídeo reservado.
   */
  videos: string[];
  slides: Slide[];
};

export const apresentacoes: Apresentacao[] = [
  {
    slug: "agrega-visao-geral",
    titulo: "O Agrega: visão geral",
    resumo: "O que é o Agrega, os cinco produtos, o Agrega Conta e como contratar.",
    videos: ["apresentacao-geral"],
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
  // Apresentações de cada sistema (22/12/2026, pedido do Leo). O conteúdo vem das páginas do site
  // (lib/produtos.ts e lib/pacotes.ts) e dos roteiros de visão geral tirados dos manuais de operação.
  {
    slug: "agrega-erp",
    titulo: "Agrega ERP",
    resumo: "Orçamento, cronograma, compras, medições e financeiro da obra num só sistema.",
    produto: "construtoras",
    videos: ["erp-apresentacao"],
    slides: [
      {
        tipo: "capa",
        produto: "construtoras",
        rotulo: "Para construtoras",
        titulo: "Orçamento, cronograma, compras, medições e **financeiro da obra** num só sistema.",
        texto:
          "ERP para planejamento, orçamento e controle de obras. Integre a equipe, acompanhe o avanço e decida com base em dados.",
      },
      {
        tipo: "texto",
        rotulo: "Onde funciona",
        titulo: "No **navegador**, no computador e no celular.",
        texto:
          "Sem instalar nada. Cada construtora enxerga só os próprios dados, e cada pessoa vê só os módulos liberados para o seu perfil.",
      },
      {
        tipo: "texto",
        rotulo: "Módulos",
        titulo: "Sete módulos no **menu**.",
        itens: [
          { texto: "Engenharia: obras, EAP e orçamento, planejamento, canteiro, medições e visitas" },
          { texto: "Suprimentos: da solicitação ao contas a pagar" },
          { texto: "Financeiro: o que a empresa deve, o que vai receber e o dinheiro nas contas" },
          { texto: "Comercial: propostas e contratos com o cliente" },
          { texto: "Gerencial: DRE, fluxo de caixa, Curva S, indicadores e aprovações" },
          { texto: "Administrativo: clientes, fornecedores, credores e colaboradores" },
          { texto: "Configurações: empresa, usuários e backup" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Engenharia",
        titulo: "Do orçamento ao **avanço físico**.",
        itens: [
          { texto: "EAP e orçamento, com insumos, serviços e tabelas de referência" },
          { texto: "Planejamento com Gantt e diagrama de rede" },
          { texto: "Medições físicas, Curva S, IDP e IDC" },
          { texto: "Canteiro de obra e boletins" },
          { texto: "Modo campo, diário de obra e OS em campo" },
          { texto: "Visitas de acompanhamento" },
        ],
      },
      {
        tipo: "passos",
        rotulo: "Suprimentos",
        titulo: "A compra segue **um caminho**.",
        passos: [
          { titulo: "Solicitação", texto: "Quem precisa pede o material ou o serviço." },
          { titulo: "Cotação", texto: "Os preços dos fornecedores lado a lado no mapa de cotação." },
          { titulo: "Pedido ou contrato", texto: "A compra fechada com o fornecedor ou o prestador." },
          { titulo: "Recebimento ou medição", texto: "O material chega com a nota fiscal; o serviço é medido." },
          { titulo: "Pagamento", texto: "Depois da autorização, o valor vai para o contas a pagar." },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Módulo de produção",
        titulo: "Canteiro **vertical**.",
        texto: "As ordens de serviço saem da engenharia direto para a equipe.",
        itens: [{ texto: "OS das centrais de concreto" }, { texto: "OS da grua" }, { texto: "Kanban de OS" }],
      },
      { tipo: "pacotes", app: "erp", rotulo: "Pacotes", titulo: "Escolha o **pacote**." },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos ver o Agrega ERP **na prática**?",
        texto: "Uma conversa rápida para entender a sua obra e mostrar o ERP com os dados da sua empresa.",
        contato: ["agregaerp.com.br", "contato@agregaerp.com.br"],
      },
    ],
  },
  {
    slug: "agrega-incorporadoras",
    titulo: "Agrega Incorporadoras",
    resumo: "Viabilidade e acompanhamento do empreendimento, do terreno à entrega das chaves.",
    produto: "incorporadoras",
    videos: ["incorporadoras-apresentacao"],
    slides: [
      {
        tipo: "capa",
        produto: "incorporadoras",
        rotulo: "Para incorporadoras",
        titulo: "Saiba se o terreno **para de pé** antes de comprar.",
        texto:
          "Estudo de viabilidade técnica e econômica de incorporação. Do potencial construtivo do terreno ao fluxo de caixa mês a mês, com os indicadores para decidir a compra.",
      },
      {
        tipo: "texto",
        rotulo: "Onde funciona",
        titulo: "Cada empreendimento, do **terreno à entrega das chaves**.",
        texto:
          "No navegador, no computador e no celular, sem instalar nada. Na tela inicial ficam os terrenos e os estudos, com o resultado, o VGV, a margem, a TIR e a situação de cada um.",
      },
      {
        tipo: "texto",
        rotulo: "Viabilidade",
        titulo: "O estudo que **decide a compra**.",
        itens: [
          { texto: "Potencial construtivo e quadro de áreas (NBR 12721)" },
          { texto: "Custo de obra pelo CUB, com base por estado e mês" },
          { texto: "Vendas, permuta, financiamento e fluxo de caixa mensal" },
          { texto: "TIR, VPL, exposição máxima e payback" },
          { texto: "Cenários, sensibilidade e versões do estudo" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "As fases",
        titulo: "**Nove fases** do empreendimento.",
        texto:
          "A Visão geral mostra em que fase o empreendimento está, os próximos vencimentos e as pendências que travam o avanço.",
        itens: [
          { texto: "Terreno" },
          { texto: "Viabilidade" },
          { texto: "Aquisição" },
          { texto: "Projetos" },
          { texto: "Aprovações" },
          { texto: "Incorporação" },
          { texto: "Vendas" },
          { texto: "Obra" },
          { texto: "Entrega" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Integração",
        titulo: "Conversa com o **Agrega Hub** e o **Agrega ERP**.",
        itens: [
          { texto: "Os projetos vêm do Agrega Hub, onde os projetistas trabalham, sem ninguém digitar de novo", cor: "#2FA36B" },
          {
            texto: "A obra vem do Agrega ERP da construtora: avanço físico, Curva S e fotos do diário, nunca os dados financeiros dela",
            cor: "#1F5FAD",
          },
        ],
      },
      { tipo: "pacotes", app: "incorporadoras", rotulo: "Pacotes", titulo: "Escolha o **pacote**." },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos estudar um terreno **juntos**?",
        texto: "Uma conversa rápida para entender o seu próximo empreendimento e mostrar o Agrega Incorporadoras na prática.",
        contato: ["agregaerp.com.br", "contato@agregaerp.com.br"],
      },
    ],
  },
  {
    slug: "agrega-crm",
    titulo: "Agrega CRM",
    resumo: "Vendas de unidades: do primeiro contato do interessado à proposta aceita.",
    produto: "crm",
    videos: ["crm-apresentacao"],
    slides: [
      {
        tipo: "capa",
        produto: "crm",
        rotulo: "Vendas de unidades",
        titulo: "Do **primeiro contato** do interessado à **proposta aceita**.",
        texto:
          "CRM de vendas para incorporadoras, num app ligado ao Agrega Incorporadoras.",
      },
      {
        tipo: "texto",
        rotulo: "Espelho de vendas",
        titulo: "A situação de **cada unidade** num lugar só.",
        texto: "As unidades de cada empreendimento, com a situação de cada uma e a tabela de preços.",
        itens: [{ texto: "Espelho de vendas por empreendimento" }, { texto: "Tabela de preços" }, { texto: "Reserva com prazo, para segurar a venda" }],
      },
      {
        tipo: "texto",
        rotulo: "Funil e propostas",
        titulo: "Do plantão à **proposta aceita**.",
        itens: [
          { texto: "Funil de leads com ficha e agenda" },
          { texto: "Cadastro rápido no plantão" },
          { texto: "Propostas com simulador" },
          { texto: "Aprovação de desconto" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Gestão comercial",
        titulo: "Corretores, parceiros e **os números da venda**.",
        itens: [
          { texto: "Corretores e imobiliárias parceiras" },
          { texto: "Comissões dos corretores" },
          { texto: "Painel comercial com VGV, VSO e conversão" },
        ],
      },
      { tipo: "pacotes", app: "crm", rotulo: "Pacotes", titulo: "Escolha o **pacote**." },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos ver o Agrega CRM **na prática**?",
        texto: "Uma conversa rápida para entender as suas vendas e mostrar o CRM com um empreendimento seu.",
        contato: ["agregaerp.com.br", "contato@agregaerp.com.br"],
      },
    ],
  },
  {
    slug: "agrega-concreteiras",
    titulo: "Agrega ERP - Concreteiras",
    resumo: "Frota de betoneiras e bombas, operação e financeiro com custo por veículo.",
    produto: "concreteiras",
    videos: ["concreteiras-apresentacao"],
    slides: [
      {
        tipo: "capa",
        produto: "concreteiras",
        rotulo: "Para concreteiras",
        titulo: "Frota, operação e financeiro com **custo por veículo**.",
        texto: "Gestão de frota e financeiro. Controle betoneiras e bombas, acompanhe custos operacionais e a lucratividade.",
      },
      {
        tipo: "texto",
        rotulo: "Frota",
        titulo: "Betoneiras e bombas **sob controle**.",
        itens: [
          { texto: "Controle de frota (betoneiras e bombas)" },
          { texto: "Manutenção e abastecimento" },
          { texto: "Custo por veículo" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Financeiro",
        titulo: "O caixa da concreteira e a **lucratividade**.",
        itens: [{ texto: "Controle financeiro integrado" }, { texto: "DRE e indicadores de lucratividade" }],
      },
      { tipo: "pacotes", app: "concreteiras", rotulo: "Plano", titulo: "Tudo **incluído**." },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos ver a sua frota **no Agrega**?",
        texto: "Uma conversa rápida para entender a operação e mostrar o sistema com os dados da sua concreteira.",
        contato: ["agregaerp.com.br", "contato@agregaerp.com.br"],
      },
    ],
  },
  {
    slug: "agrega-hub",
    titulo: "Agrega Hub",
    resumo: "Ambiente comum de dados para coordenar projetos de arquitetura e engenharia.",
    produto: "hub",
    // O vídeo 18 substitui a apresentação antiga assim que tiver código no YouTube.
    videos: ["hub-18", "hub-apresentacao"],
    slides: [
      {
        tipo: "capa",
        produto: "hub",
        rotulo: "Coordenação de projetos",
        titulo: "Todo mundo do projeto no **mesmo ambiente**.",
        texto:
          "Coordenação, projetistas, cliente, construtora e obra trabalham no mesmo projeto, com cada revisão no lugar certo, com quem enviou e quem validou.",
      },
      {
        tipo: "passos",
        rotulo: "Fluxo de trabalho",
        titulo: "**Seis fases**, do BEP à obra.",
        passos: [
          { titulo: "Governança", texto: "BEP aceito pelos projetistas, equipe montada e plano aprovado pelo cliente." },
          { titulo: "Planejamento", texto: "Cada etapa ganha sprints, com prazos em dias úteis." },
          { titulo: "Produção", texto: "O projetista envia; a coordenação confere e faz a análise técnica." },
          { titulo: "Compatibilização", texto: "Disciplinas cruzadas em pares; cada conflito vira pendência." },
          { titulo: "Validação", texto: "Cliente e construtora aprovam, e o documento é publicado como A1." },
          { titulo: "Obra", texto: "Os documentos seguem por guia de remessa, e a obra confirma o recebimento." },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Documentos",
        titulo: "Cada revisão **no lugar certo**.",
        itens: [
          { texto: "Pastas por disciplina e controle de revisões" },
          { texto: "Código de cada documento no padrão ISO 19650" },
          { texto: "Entregas em IFC, DWG e PDF" },
          { texto: "Três aprovações: análise técnica, cliente e construtora com a equipe DIM" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "Acompanhamento",
        titulo: "Todos **informados**.",
        itens: [
          { texto: "BEP e matriz RACI desde o início" },
          { texto: "Ciclos de compatibilização e pendências com responsável e prazo" },
          { texto: "Reuniões com pauta, ata e ações" },
          { texto: "Relatório semanal e painel" },
          { texto: "Acesso por papel: coordenação, projetistas e cliente" },
        ],
      },
      { tipo: "pacotes", app: "hub", rotulo: "Pacotes", titulo: "Escolha o **pacote**." },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos coordenar o seu projeto **no Hub**?",
        texto: "Uma conversa rápida para entender a sua equipe de projetos e mostrar o Agrega Hub na prática.",
        contato: ["agregaerp.com.br", "contato@agregaerp.com.br"],
      },
    ],
  },
];

export function apresentacaoPorSlug(slug: string): Apresentacao | undefined {
  return apresentacoes.find((a) => a.slug === slug);
}

/** O vídeo de apresentação de uma apresentação: o primeiro da lista que já tem código do YouTube. */
export function videoDaApresentacao(a: Apresentacao): Video | undefined {
  for (const id of a.videos) {
    const v = videosPublicados.find((x) => x.id === id);
    if (v) return v;
  }
  return undefined;
}
