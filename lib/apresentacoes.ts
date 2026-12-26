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
  | { tipo: "pacotes"; app: string; rotulo: string; titulo: string }
  /** Dois cartões lado a lado. `erp` é o caminho da tela que o botão do cartão abre no Agrega ERP, em outra aba. */
  | { tipo: "colunas"; rotulo: string; titulo: string; texto?: string; colunas: { titulo: string; texto?: string; itens: string[]; pendente?: boolean; erp?: string }[] }
  /** Mapa do Tocantins com as obras fictícias de lib/obrasExemplo.ts: cidade, lista e obra. */
  | { tipo: "mapa"; rotulo: string; titulo: string; texto: string }
  /** Tela do sistema. `imagem` é um nome de lib/arquivosApresentacoes.ts; `retrato` põe a imagem de celular ao lado do texto. */
  | { tipo: "tela"; rotulo: string; titulo: string; texto: string; imagem: string; alt: string; retrato?: boolean }
  /** Números em destaque; `alerta` pinta o número de vermelho. */
  | { tipo: "numeros"; rotulo: string; titulo: string; texto?: string; numeros: { rotulo: string; valor: string; nota?: string; alerta?: boolean }[] }
  /** Tabela: a primeira coluna é o nome da linha. No celular, cada linha vira um cartão. */
  | { tipo: "tabela"; rotulo: string; titulo: string; texto?: string; colunas: string[]; linhas: string[][]; total: { rotulo: string; valor: string } };

/** Vídeo guardado no site, atrás da senha (nomes de lib/arquivosApresentacoes.ts). */
export type VideoDoSite = { titulo: string; arquivo: string; capa: string };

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
  /** Vídeo que abre só com a senha, sem passar pelo YouTube. Quando existe, vale no lugar de `videos`. */
  videoDoSite?: VideoDoSite;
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
  // Obras públicas (26/12/2026, pedido do Leo). Dados fictícios, os mesmos do vídeo de demonstração.
  // Mostra só o que o ERP já faz. Sem preços e sem nomes de órgãos ou de pessoas do governo.
  {
    slug: "agrega-obras-publicas",
    titulo: "Agrega ERP para obras públicas",
    resumo: "Como a secretaria que contrata acompanha, mede e aprova cada obra. Demonstração com dados fictícios.",
    produto: "construtoras",
    videos: [],
    videoDoSite: {
      titulo: "Agrega ERP: obras públicas",
      arquivo: "obras-publicas.mp4",
      capa: "obras-publicas-capa.jpg",
    },
    slides: [
      {
        tipo: "capa",
        produto: "construtoras",
        rotulo: "Para obras públicas",
        titulo: "Contrato, medição, cronograma e **campo** de cada obra num só lugar.",
        texto: "Como a secretaria que contrata acompanha, mede e aprova. Demonstração com dados fictícios.",
      },
      {
        tipo: "texto",
        rotulo: "O desafio",
        titulo: "A medição **nasce no canteiro**.",
        texto: "Quando contrato, planilha, fotos e diário ficam em lugares diferentes, a conferência demora e o erro aparece tarde.",
        itens: [
          { texto: "Quantidade medida sem ver o saldo do item" },
          { texto: "Fotos e diário longe do contrato" },
          { texto: "Aprovação sem registro de quem fez" },
          { texto: "Atraso percebido só no fim do prazo" },
        ],
      },
      {
        tipo: "texto",
        rotulo: "O papel do Agrega",
        titulo: "O Agrega **não substitui** os sistemas oficiais do Estado.",
        texto:
          "Ele organiza a informação na origem, no canteiro e no contrato. O envio aos órgãos de controle continua sendo feito por quem o Estado autoriza, nos sistemas oficiais.",
      },
      {
        tipo: "colunas",
        rotulo: "Duas frentes",
        titulo: "Obra **contratada** ou obra **do próprio Estado**.",
        colunas: [
          {
            titulo: "Fiscalização da obra contratada",
            texto: "A construtora executa e o Estado confere.",
            itens: ["Contrato por itens, com saldo", "Medição do fiscal com fotos e aprovação do gestor", "Retenções e autorização de pagamento"],
            erp: "/sup/medicoes",
          },
          {
            titulo: "Administração direta",
            texto: "O Estado executa com equipe própria e compra o material.",
            itens: ["Contrato com cada fornecedor, com saldo", "Medição do que o fornecedor entregou", "Estoque, equipe no diário e custo da obra"],
            erp: "/sup/contratos",
          },
        ],
      },
      {
        tipo: "passos",
        rotulo: "O caminho da obra contratada",
        titulo: "Do orçamento à **autorização de pagamento**.",
        passos: [
          { titulo: "Orçamento", texto: "Planilha por etapas, com a SINAPI importada por mês e o BDI separado." },
          { titulo: "Cronograma", texto: "O custo distribuído nas datas vira o previsto da Curva S." },
          { titulo: "Contrato", texto: "Itens, quantidades, preços unitários, vigência e aditivos." },
          { titulo: "Medição", texto: "O fiscal informa a quantidade ou o percentual de cada item e anexa as fotos." },
          { titulo: "Aprovação", texto: "O gestor confere as fotos antes de aprovar. O fiscal não aprova o que lançou." },
          { titulo: "Pagamento", texto: "A autorização mostra o bruto, as retenções e o líquido." },
        ],
      },
      {
        tipo: "mapa",
        rotulo: "As obras no mapa",
        titulo: "Do Estado inteiro até **uma obra**.",
        texto: "Toque em uma cidade para ver as obras da região. Em Palmas, abra a escola, que é obra contratada, ou o centro de convivência, que é administração direta.",
      },
      {
        tipo: "tela",
        rotulo: "Visão do secretário",
        titulo: "A obra atrasada **aparece no painel**.",
        texto: "Acesso somente leitura. Na unidade de saúde do exemplo, o IDP de 0,78 mostra que foi executado 78% do previsto até a data.",
        imagem: "obras-publicas-painel.jpg",
        alt: "Painel de uma obra fictícia no Agrega ERP, com orçado, executado, saldo, IDP de 0,78, Curva S e etapas",
      },
      {
        tipo: "tela",
        rotulo: "Contrato por itens",
        titulo: "O saldo de **cada serviço**, sempre à vista.",
        texto: "Escola de Nova Aurora, contrato 001/2026, dados fictícios: o que foi contratado, o que já foi medido e o que falta.",
        imagem: "obras-publicas-contrato.jpg",
        alt: "Itens e saldo do contrato fictício da escola de Nova Aurora no Agrega ERP",
      },
      {
        tipo: "numeros",
        rotulo: "Na hora de medir",
        titulo: "O Agrega não deixa medir **além do saldo**.",
        texto: "Alvenaria de vedação da escola do exemplo. Para medir mais do que o contrato permite, é preciso registrar um aditivo.",
        numeros: [
          { rotulo: "Contratado", valor: "2.400 m²" },
          { rotulo: "Já medido", valor: "1.420,08 m²" },
          { rotulo: "Saldo", valor: "979,92 m²" },
          { rotulo: "Tentativa", valor: "1.100 m²", nota: "Acima do saldo: a medição é bloqueada.", alerta: true },
        ],
      },
      {
        tipo: "tabela",
        rotulo: "7ª medição, dados fictícios",
        titulo: "O boletim da **escola de Nova Aurora**.",
        texto: "Contrato 001/2026, período de 01/12 a 21/12/2026. As fotos anexadas à medição saem no boletim impresso.",
        colunas: ["Serviço", "Contratado", "Medido antes", "Nesta medição", "Saldo depois", "Preço unitário", "Valor"],
        linhas: [
          ["Alvenaria de vedação", "2.400 m²", "1.420,08 m²", "420 m²", "559,92 m²", "R$ 76,31", "R$ 32.050,20"],
          ["Cobertura com telha termoacústica", "1.650 m²", "0 m²", "520 m²", "1.130 m²", "R$ 149,69", "R$ 77.838,80"],
        ],
        total: { rotulo: "Total desta medição", valor: "R$ 109.889,00" },
      },
      {
        tipo: "numeros",
        rotulo: "7ª medição, dados fictícios",
        titulo: "Quanto já foi, quanto falta e **quanto pagar**.",
        texto: "Retenções do exemplo: caução de 5% (R$ 5.494,45), ISS de 2% (R$ 2.197,78) e INSS de 3,5% (R$ 3.846,12).",
        numeros: [
          { rotulo: "Valor do contrato", valor: "R$ 1.315.423,90" },
          { rotulo: "Medido acumulado", valor: "R$ 872.286,70", nota: "66,31% do contrato" },
          { rotulo: "Saldo do contrato", valor: "R$ 443.137,20" },
          { rotulo: "Líquido desta medição", valor: "R$ 98.350,65", nota: "De R$ 109.889,00 brutos" },
        ],
      },
      {
        tipo: "tela",
        rotulo: "Aprovação e pagamento",
        titulo: "Bruto, retenções e líquido **no mesmo documento**.",
        texto: "A autorização de pagamento nasce da medição e espera a aprovação do gestor. No exemplo, a 6ª medição da escola.",
        imagem: "obras-publicas-pagamento.jpg",
        alt: "Ordem de pagamento fictícia número 0006 no Agrega ERP, com valor bruto, caução, ISS, INSS e líquido a pagar",
      },
      {
        tipo: "tabela",
        rotulo: "Administração direta, dados fictícios",
        titulo: "A medição **por fornecedor**.",
        texto: "Reforma do Centro de Convivência, contrato de fornecimento 002/2026, 3ª entrega. O saldo de cada material baixa a cada entrega.",
        colunas: ["Material", "Contratado", "Entregue antes", "Nesta entrega", "Saldo depois", "Preço unitário", "Valor"],
        linhas: [
          ["Cimento CP II", "600 sacos", "320", "120", "160", "R$ 42,90", "R$ 5.148,00"],
          ["Areia média lavada", "140 m³", "75", "30", "35", "R$ 128,00", "R$ 3.840,00"],
          ["Tijolo cerâmico", "28 milheiros", "10", "8", "10", "R$ 890,00", "R$ 7.120,00"],
        ],
        total: { rotulo: "Total desta entrega", valor: "R$ 16.108,00" },
      },
      {
        tipo: "colunas",
        rotulo: "Administração direta",
        titulo: "O que **funciona hoje** e o que ainda será feito.",
        colunas: [
          {
            titulo: "Funciona hoje",
            itens: [
              "Obra marcada como administração direta, com filtro na lista",
              "Solicitação, cotação e pedido de compra",
              "Contrato de fornecimento por itens, com saldo",
              "A nota confirmada vira medição do fornecedor",
              "Estoque da obra e saída de material por etapa",
              "Equipe e horas no diário de obra",
              "Custo realizado contra o orçado, no total da obra",
            ],
          },
          {
            titulo: "Ainda será feito",
            pendente: true,
            itens: [
              "Relatório próprio das obras por administração direta",
              "Custo automático da equipe e das máquinas, pelo diário",
              "Custo realizado por etapa",
              "Relatório do material consumido contra o orçado",
            ],
          },
        ],
      },
      {
        tipo: "tela",
        rotulo: "No canteiro, pelo celular",
        titulo: "O diário de obra com **fotos e ocorrências**.",
        texto: "Clima, equipe, equipamentos, atividades, ocorrências e fotos com legenda, com o nome do responsável pelo dia.",
        imagem: "obras-publicas-diario.jpg",
        alt: "Diário de obra fictício no celular, com ocorrências e registro fotográfico",
        retrato: true,
      },
      {
        tipo: "passos",
        rotulo: "Acessos",
        titulo: "Cada pessoa vê o que a **sua função** precisa.",
        passos: [
          { titulo: "O fiscal mede", texto: "Lança a medição com as fotos e preenche o diário da obra." },
          { titulo: "O gestor aprova", texto: "Confere a medição e as fotos e libera a autorização de pagamento." },
          { titulo: "O secretário consulta", texto: "Vê todas as obras, sem alterar nada." },
        ],
      },
      {
        tipo: "passos",
        rotulo: "Como começar",
        titulo: "Um piloto com **uma obra**.",
        passos: [
          { titulo: "Uma obra em andamento", texto: "De preferência com contrato por itens." },
          { titulo: "Três medições", texto: "Três ciclos seguidos, com a equipe da própria obra." },
          { titulo: "Em paralelo", texto: "O processo oficial continua como é hoje." },
          { titulo: "Avaliação", texto: "Tempo, retrabalho, rastreabilidade e documentos de cada medição." },
        ],
      },
      {
        tipo: "fechamento",
        rotulo: "Próximo passo",
        titulo: "Vamos escolher **a primeira obra**?",
        texto: "Uma obra, três medições, e a decisão tomada com o resultado na mão.",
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
