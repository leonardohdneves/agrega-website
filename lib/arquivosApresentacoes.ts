/**
 * Arquivos das apresentações que abrem só com a senha (vídeo e telas).
 *
 * Ficam na pasta privado/apresentacoes, fora de public/, e saem por /apresentacoes/arquivos/<nome>,
 * que confere o acesso antes de entregar. Só os nomes desta lista são servidos.
 */
export const PASTA_ARQUIVOS = "privado/apresentacoes";

export const arquivosApresentacoes: Record<string, string> = {
  "obras-publicas.mp4": "video/mp4",
  "obras-publicas-capa.jpg": "image/jpeg",
  "obras-publicas-painel.jpg": "image/jpeg",
  "obras-publicas-contrato.jpg": "image/jpeg",
  "obras-publicas-pagamento.jpg": "image/jpeg",
  "obras-publicas-diario.jpg": "image/jpeg",
  "obras-publicas-foto-alvenaria.jpg": "image/jpeg",
  "obras-publicas-foto-cobertura.jpg": "image/jpeg",
  "obras-publicas-foto-canteiro.jpg": "image/jpeg",
};

export function enderecoArquivo(nome: string): string {
  return `/apresentacoes/arquivos/${nome}`;
}

/** Trecho pedido pelo navegador (cabeçalho Range). O iPhone só toca o vídeo se o site responder por trechos. */
export function trechoPedido(range: string | null, tamanho: number): { inicio: number; fim: number } | "invalido" | null {
  if (!range) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let inicio: number;
  let fim: number;
  if (m[1] === "") {
    // Últimos N bytes.
    inicio = Math.max(0, tamanho - Number(m[2]));
    fim = tamanho - 1;
    if (Number(m[2]) === 0) return "invalido";
  } else {
    inicio = Number(m[1]);
    fim = m[2] === "" ? tamanho - 1 : Math.min(Number(m[2]), tamanho - 1);
  }
  if (inicio >= tamanho || inicio > fim) return "invalido";
  return { inicio, fim };
}
