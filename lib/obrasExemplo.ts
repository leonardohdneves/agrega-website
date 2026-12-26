/**
 * Mapa do Tocantins com obras de exemplo, usado no slide do tipo "mapa" (apresentação de obras públicas).
 *
 * TUDO AQUI É FICTÍCIO: obras, municípios das obras, empresas, contratos e valores. São as quatro obras que
 * aparecem no vídeo de demonstração e no painel do Agrega ERP. Só o contorno do Estado e a posição das
 * cidades são reais.
 *
 * Contorno e posições: Natural Earth 1:10m (domínio público), simplificados. O desenho tem LARGURA x ALTURA,
 * já corrigido pela latitude, e não depende de nenhum serviço de mapa.
 *
 * Para incluir uma obra, acrescente um item em `obras` com o id da região. Obra sem `detalhe` mostra só o resumo.
 */
export const LARGURA_MAPA = 598;
export const ALTURA_MAPA = 1000;

export const CONTORNO_TOCANTINS =
  "M598 628L595 630L592 639L588 644L559 659L533 680L532 684L536 687L541 698L525 706L514 732L506 738L501 748L503 756L510 759L516 770L546 776L559 783L557 791L539 799L536 804L538 812L553 812L561 822L544 832L539 838L530 843L529 847L528 873L531 883L550 893L550 904L540 920L541 928L533 933L516 935L495 942L476 960L438 965L415 977L388 984L385 989L378 975L370 966L362 974L370 994L369 996L347 989L337 983L331 985L320 977L309 975L312 963L309 961L283 976L271 977L257 972L252 973L247 993L240 1000L236 993L238 979L237 965L233 954L233 945L226 933L208 922L209 911L193 921L174 953L166 970L164 981L161 984L141 976L127 975L93 956L83 956L58 943L56 926L65 911L65 899L74 887L71 880L47 897L36 917L31 934L24 934L21 932L21 929L17 929L14 912L8 905L11 904L13 887L16 884L14 865L8 855L7 837L12 818L8 815L4 801L4 796L10 791L11 783L1 774L0 767L9 741L9 727L16 717L13 701L16 696L14 688L19 680L17 668L27 656L30 639L40 625L41 607L53 591L56 578L71 552L83 505L119 457L141 444L163 398L173 390L182 356L185 352L190 321L167 306L162 296L162 290L164 284L186 253L186 233L183 214L208 197L228 192L247 182L251 175L249 168L256 155L269 144L284 145L284 142L278 131L278 121L295 114L295 108L289 105L289 99L300 95L303 91L294 81L294 71L295 69L307 65L312 56L304 46L294 43L284 28L263 30L242 23L248 17L257 19L264 7L269 3L289 0L316 12L322 13L329 8L341 11L345 14L349 27L360 27L378 37L385 38L393 52L391 70L395 74L400 86L398 114L405 130L400 144L400 160L395 168L391 187L391 210L388 224L379 232L372 243L367 241L362 243L360 247L370 255L372 261L379 256L391 260L391 270L378 278L389 278L393 288L400 288L401 293L405 295L408 303L412 301L416 313L421 315L424 322L431 327L447 350L454 349L465 340L497 333L511 342L513 355L509 365L511 370L508 379L504 383L510 393L483 394L470 402L463 416L459 435L461 446L442 464L440 471L445 475L456 475L462 479L468 488L472 511L479 517L504 529L505 534L499 540L497 546L490 550L489 557L510 572L514 580L513 590L528 609L534 611L547 610L559 614L567 622L576 627Z";

/** Endereço do sistema, para passar da apresentação à demonstração ao vivo. */
export const ERP = "https://app.agregaerp.com.br";

/** x e y no desenho acima. */
export const regioes = [
  { id: "araguaina", cidade: "Araguaína", x: 304, y: 246 },
  { id: "palmas", cidade: "Palmas", x: 295, y: 617 },
  { id: "gurupi", cidade: "Gurupi", x: 202, y: 797 },
];

type Numero = { rotulo: string; valor: string; nota?: string; alerta?: boolean };

export type DetalheObra = {
  contrato: { numeros: Numero[]; imagem?: string; alt?: string; saldos?: { material: string; contratado: string; entregue: string; saldo: string }[] };
  medicao: { titulo: string; itens: { servico: string; quantidade: string; preco: string; valor: string }[]; total: string; rotuloTotal?: string; numeros: Numero[] };
  andamento?: { texto: string; etapas: { nome: string; percentual: number }[] };
  fotos?: { imagem: string; legenda: string }[];
};

export type ObraExemplo = {
  codigo: string;
  regiao: string;
  nome: string;
  municipio: string;
  contratada?: string;
  /** Administração direta: o próprio Estado executa e mede o que cada fornecedor entrega. */
  direta?: boolean;
  situacao: string;
  alerta?: boolean;
  resumo: Numero[];
  detalhe?: DetalheObra;
};

export const obras: ObraExemplo[] = [
  {
    codigo: "OBP-001",
    regiao: "palmas",
    nome: "Escola estadual de tempo integral",
    municipio: "Nova Aurora",
    contratada: "Construtora Horizonte Ltda",
    situacao: "No prazo",
    resumo: [],
    detalhe: {
      contrato: {
        numeros: [
          { rotulo: "Valor do contrato", valor: "R$ 1.315.423,90", nota: "Contrato 001/2026" },
          { rotulo: "Medido até a 6ª medição", valor: "R$ 762.397,70", nota: "57,96% do contrato" },
          { rotulo: "Saldo do contrato", valor: "R$ 553.026,20", nota: "Antes da 7ª medição" },
          { rotulo: "Vigência", valor: "até 31/05/2027", nota: "Início em 15/06/2026" },
        ],
        imagem: "obras-publicas-contrato.jpg",
        alt: "Itens e saldo do contrato fictício da escola de Nova Aurora no Agrega ERP",
      },
      medicao: {
        titulo: "7ª medição, de 01/12 a 21/12/2026",
        itens: [
          { servico: "Alvenaria de vedação", quantidade: "420 m²", preco: "R$ 76,31", valor: "R$ 32.050,20" },
          { servico: "Cobertura com telha termoacústica", quantidade: "520 m²", preco: "R$ 149,69", valor: "R$ 77.838,80" },
        ],
        total: "R$ 109.889,00",
        numeros: [
          { rotulo: "Retenções", valor: "R$ 11.538,35", nota: "Caução, ISS e INSS" },
          { rotulo: "Líquido a pagar", valor: "R$ 98.350,65" },
          { rotulo: "Medido acumulado", valor: "R$ 872.286,70", nota: "66,31% do contrato" },
          { rotulo: "Saldo do contrato", valor: "R$ 443.137,20" },
        ],
      },
      andamento: {
        texto: "Avanço físico de cada etapa em 18/12/2026. IDP de 1,00: a obra está no prazo.",
        etapas: [
          { nome: "Fundação", percentual: 100 },
          { nome: "Estrutura", percentual: 100 },
          { nome: "Alvenaria", percentual: 76.6 },
          { nome: "Cobertura", percentual: 31.5 },
          { nome: "Acabamentos", percentual: 0 },
        ],
      },
      fotos: [
        { imagem: "obras-publicas-foto-alvenaria.jpg", legenda: "Alvenaria em andamento" },
        { imagem: "obras-publicas-foto-cobertura.jpg", legenda: "Tesouras da cobertura" },
        { imagem: "obras-publicas-foto-canteiro.jpg", legenda: "Canteiro: blocos cerâmicos estocados" },
      ],
    },
  },
  {
    codigo: "OBP-002",
    regiao: "palmas",
    nome: "Unidade básica de saúde",
    municipio: "São Bento do Norte",
    contratada: "Engenharia Ipê Ltda",
    situacao: "Atrasada",
    alerta: true,
    resumo: [
      { rotulo: "Orçado (custo direto)", valor: "R$ 612.892,00" },
      { rotulo: "Executado", valor: "R$ 370.436,79" },
      { rotulo: "IDP", valor: "0,78", nota: "Executou 78% do previsto até a data", alerta: true },
      { rotulo: "Previsão de término", valor: "31/03/2027", nota: "Início em 01/06/2026" },
    ],
  },
  {
    codigo: "OBP-005",
    regiao: "palmas",
    nome: "Reforma do Centro de Convivência",
    municipio: "Vila Nova",
    direta: true,
    situacao: "Em andamento",
    resumo: [],
    detalhe: {
      contrato: {
        numeros: [
          { rotulo: "Contrato de fornecimento", valor: "R$ 81.720,00", nota: "Contrato 002/2026" },
          { rotulo: "Entregue até a 2ª entrega", valor: "R$ 38.798,00", nota: "47,48% do contrato" },
          { rotulo: "Saldo do contrato", valor: "R$ 42.922,00", nota: "Antes da 3ª entrega" },
          { rotulo: "Fornecedor", valor: "Depósito São Bento", nota: "Empresa fictícia" },
        ],
        saldos: [
          { material: "Cimento CP II", contratado: "600 sacos", entregue: "320", saldo: "280 sacos" },
          { material: "Areia média lavada", contratado: "140 m³", entregue: "75", saldo: "65 m³" },
          { material: "Brita 1", contratado: "90 m³", entregue: "45", saldo: "45 m³" },
          { material: "Tijolo cerâmico", contratado: "28 milheiros", entregue: "10", saldo: "18 milheiros" },
        ],
      },
      medicao: {
        titulo: "3ª entrega do fornecedor, em dezembro de 2026",
        itens: [
          { servico: "Cimento CP II", quantidade: "120 sacos", preco: "R$ 42,90", valor: "R$ 5.148,00" },
          { servico: "Areia média lavada", quantidade: "30 m³", preco: "R$ 128,00", valor: "R$ 3.840,00" },
          { servico: "Tijolo cerâmico", quantidade: "8 milheiros", preco: "R$ 890,00", valor: "R$ 7.120,00" },
        ],
        total: "R$ 16.108,00",
        rotuloTotal: "Total desta entrega",
        numeros: [
          { rotulo: "Entregue acumulado", valor: "R$ 54.906,00", nota: "67,19% do contrato" },
          { rotulo: "Saldo do contrato", valor: "R$ 26.814,00", nota: "Depois da 3ª entrega" },
        ],
      },
    },
  },
  {
    codigo: "OBP-003",
    regiao: "araguaina",
    nome: "Pavimentação e drenagem urbana",
    municipio: "Vale do Sol",
    contratada: "Pavimenta Norte",
    situacao: "Em andamento",
    resumo: [{ rotulo: "Extensão", valor: "2,4 km" }],
  },
  {
    codigo: "OBP-004",
    regiao: "gurupi",
    nome: "Recuperação de ponte",
    municipio: "Vila do Cerrado",
    contratada: "Rio Claro Obras de Arte Ltda",
    situacao: "Em andamento",
    resumo: [],
  },
];
