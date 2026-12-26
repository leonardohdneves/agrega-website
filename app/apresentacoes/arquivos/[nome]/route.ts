import { createReadStream } from "fs";
import { stat } from "fs/promises";
import path from "path";
import { Readable } from "stream";
import { temAcesso } from "@/lib/apresentacoesAcesso";
import { arquivosApresentacoes, PASTA_ARQUIVOS, trechoPedido } from "@/lib/arquivosApresentacoes";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Vídeo e telas das apresentações: só para quem já entrou com a senha.
export async function GET(req: Request, { params }: { params: { nome: string } }) {
  if (!temAcesso()) return new Response("Acesso só com a senha das apresentações.", { status: 401 });

  const tipo = Object.prototype.hasOwnProperty.call(arquivosApresentacoes, params.nome)
    ? arquivosApresentacoes[params.nome]
    : undefined;
  if (!tipo) return new Response("Arquivo não encontrado.", { status: 404 });

  const caminho = path.join(process.cwd(), PASTA_ARQUIVOS, params.nome);
  let tamanho: number;
  try {
    tamanho = (await stat(caminho)).size;
  } catch {
    return new Response("Arquivo não encontrado.", { status: 404 });
  }

  const cabecalhos: Record<string, string> = {
    "Content-Type": tipo,
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, max-age=3600",
  };

  const trecho = trechoPedido(req.headers.get("range"), tamanho);
  if (trecho === "invalido") {
    return new Response(null, { status: 416, headers: { ...cabecalhos, "Content-Range": `bytes */${tamanho}` } });
  }

  const { inicio, fim } = trecho ?? { inicio: 0, fim: tamanho - 1 };
  const corpo = Readable.toWeb(createReadStream(caminho, { start: inicio, end: fim })) as unknown as ReadableStream;
  return new Response(corpo, {
    status: trecho ? 206 : 200,
    headers: {
      ...cabecalhos,
      "Content-Length": String(fim - inicio + 1),
      ...(trecho ? { "Content-Range": `bytes ${inicio}-${fim}/${tamanho}` } : {}),
    },
  });
}
