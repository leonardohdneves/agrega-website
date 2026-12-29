/**
 * Vídeos do Agrega no YouTube (canal @Agregaerp).
 *
 * Para colocar um vídeo no site: publique-o no YouTube e cole o código dele em `youtube`.
 * O código é o que vem depois de "v=" no link (youtube.com/watch?v=CODIGO) ou depois de
 * "youtu.be/" no link curto. Vídeo sem código não aparece em lugar nenhum do site.
 *
 * - O vídeo marcado com `destaque` aparece na página inicial, logo abaixo da faixa do Conecta.
 * - A página /videos mostra só os vídeos com `apresentacao`, um por app. Os de operação continuam nesta lista
 *   (e no YouTube), mas não aparecem na página.
 * - O link "Vídeos" do menu só aparece quando houver pelo menos um vídeo com código.
 */

export type GrupoVideo = "geral" | "construtoras" | "incorporadoras" | "crm" | "concreteiras" | "hub" | "vista";

export type Video = {
  /** Identificador interno, sem espaços. */
  id: string;
  titulo: string;
  resumo: string;
  grupo: GrupoVideo;
  /** Imagem de capa em /public/videos (a mesma miniatura do YouTube). */
  capa: string;
  /** Código do vídeo no YouTube. Vazio enquanto o vídeo não estiver publicado. */
  youtube: string;
  destaque?: boolean;
  /** Vídeo de apresentação do app: é o que aparece na página /videos. */
  apresentacao?: boolean;
};

export const grupos: { id: GrupoVideo; nome: string }[] = [
  { id: "geral", nome: "Conheça o Agrega" },
  { id: "construtoras", nome: "Agrega ERP" },
  { id: "incorporadoras", nome: "Agrega Incorporadoras" },
  { id: "crm", nome: "Agrega CRM" },
  { id: "concreteiras", nome: "Agrega ERP - Concreteiras" },
  { id: "hub", nome: "Agrega Hub" },
  { id: "vista", nome: "Agrega Vista" },
];

const hub = (n: string, slug: string, titulo: string, resumo: string, youtube = ""): Video => ({
  id: `hub-${n}`,
  titulo,
  resumo,
  grupo: "hub",
  capa: `/videos/hub/${n}-${slug}.jpg`,
  youtube,
});

export const videos: Video[] = [
  {
    id: "apresentacao-geral",
    titulo: "Conheça o Agrega",
    resumo: "Os cinco apps do Agrega trabalhando juntos, da viabilidade do terreno à entrega da obra.",
    grupo: "geral",
    capa: "/videos/agrega-apresentacao-geral.jpg",
    youtube: "",
    destaque: true,
  },
  {
    id: "contratar-hub",
    titulo: "Como contratar o Agrega Hub",
    resumo: "Do site ao primeiro acesso.",
    grupo: "hub",
    capa: "/videos/contratar-o-agrega-hub.jpg",
    youtube: "8wCK6KG_OtU",
  },
  {
    id: "concreteiras-apresentacao",
    titulo: "Agrega ERP Concreteiras: apresentação",
    resumo: "O Agrega para concreteiras: frota de betoneiras e bombas e o financeiro da empresa.",
    grupo: "concreteiras",
    capa: "/videos/concreteiras-apresentacao.jpg",
    youtube: "DzGE-MM1CUI",
    apresentacao: true,
  },
  {
    ...hub("18", "apresentacao", "Agrega Hub: coordenação de projetos do Agrega", "A apresentação do Agrega Hub.", "M5Ntmvp_anc"),
    capa: "/videos/hub-apresentacao.jpg",
    apresentacao: true,
  },
  {
    id: "vista-apresentacao",
    titulo: "Agrega Vista: o projeto no lugar, em tamanho real",
    resumo: "O projeto em tamanho real na obra, pelo celular.",
    grupo: "vista",
    capa: "/videos/vista-apresentacao.jpg",
    youtube: "GUELKvy30ig",
    apresentacao: true,
  },
  hub("01", "visao-geral", "Agrega Hub: visão geral do fluxo de trabalho", "O caminho do projeto, do convite à entrega.", "kkE7a6o1VMY"),
  hub("02", "siglas-e-termos", "Agrega Hub: siglas e termos", "O vocabulário usado no Hub.", "KuNAqG4ve74"),
  hub("03", "primeiro-acesso", "Agrega Hub: primeiro acesso", "Do convite à primeira tela."),
  hub("04", "papeis-e-permissoes", "Agrega Hub: papéis e permissões", "Quem vê e quem faz o quê."),
  hub("05", "criar-o-projeto", "Agrega Hub: criar o projeto e configurar", "O projeto pronto para receber a equipe.", "MY13RlSurxE"),
  hub("06", "formar-a-equipe", "Agrega Hub: formar a equipe e a matriz RACI", "Projetistas, disciplinas e responsabilidades.", "Xf795qq_wyA"),
  hub("07", "bep", "Agrega Hub: BEP, aceite e aprovação", "O plano de execução BIM aceito por todos."),
  hub("08", "etapas-e-sprints", "Agrega Hub: etapas e sprints", "O cronograma do projeto em etapas.", "vt-xh2QrmAc"),
  hub("09", "enviar-documentos", "Agrega Hub: enviar documentos e novas revisões", "Pranchas e modelos sempre na revisão certa.", "bF9gB5yyT_g"),
  hub("10", "aprovacao-em-tres-passos", "Agrega Hub: aprovação em três passos até o A1", "Do envio à aprovação final.", "_TpBo0ZguCc"),
  hub("11", "compatibilizacao", "Agrega Hub: compatibilização em ciclos", "Interferências encontradas e resolvidas.", "PxP_-Osvtww"),
  hub("12", "pendencias-e-restricoes", "Agrega Hub: pendências e restrições", "O que trava o projeto, com dono e prazo.", "chPIKUQm6Vk"),
  hub("13", "reunioes", "Agrega Hub: reuniões, pauta, ata e ações", "Reuniões que viram tarefas.", "YUAbMTNskvw"),
  hub("14", "relatorio-e-painel", "Agrega Hub: relatório semanal e painel", "O andamento do projeto num relance.", "alihuNYPAws"),
  hub("15", "portao-da-etapa", "Agrega Hub: portão da etapa", "A etapa só fecha com tudo aprovado.", "RvHP-rrfVMk"),
  hub("16", "entrega-final-obra", "Agrega Hub: entrega final para a obra", "O pacote certo chegando à obra.", "E6Yvu1Fbjkk"),
  hub("17", "integracao-incorporadoras", "Agrega Hub: integração com o Agrega Incorporadoras", "Projeto e empreendimento conectados.", "-HccJOO_-9k"),
  hub("19", "modelo-3d-do-ifc", "Agrega Hub: modelo 3D do IFC", "O modelo IFC aberto no navegador."),
];

/** Só os vídeos que já têm código do YouTube. */
export const videosPublicados = videos.filter((v) => v.youtube.trim() !== "");

/** Os vídeos da página /videos: só os de apresentação dos apps. */
export const videosDeApresentacao = videosPublicados.filter((v) => v.apresentacao);

/** O vídeo da página inicial, se já estiver publicado. */
export const videoDestaque = videosPublicados.find((v) => v.destaque);
