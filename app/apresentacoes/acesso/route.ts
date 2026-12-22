import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_APRESENTACOES, DIAS_ACESSO, cookieDeAcesso, senhaConfere, senhaDefinida, voltaSegura } from "@/lib/apresentacoesAcesso";

export const dynamic = "force-dynamic";

// Limite simples de tentativas por endereço (fica na memória do servidor; zera quando o serviço reinicia).
const LIMITE = 8;
const JANELA_MS = 15 * 60 * 1000;
const tentativas = new Map<string, { n: number; desde: number }>();

function ip(req: NextRequest): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "desconhecido";
}

function para(req: NextRequest, caminho: string) {
  // Endereço relativo ao próprio site, para funcionar atrás do proxy do Railway.
  return new NextResponse(null, { status: 303, headers: { Location: caminho } });
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const senha = String(form.get("senha") ?? "");
  const volta = voltaSegura(String(form.get("volta") ?? ""));
  const sufixo = volta !== "/apresentacoes" ? `&volta=${encodeURIComponent(volta)}` : "";

  if (!senhaDefinida()) return para(req, `/apresentacoes/entrar?erro=fechada${sufixo}`);

  const chave = ip(req);
  const agora = Date.now();
  const t = tentativas.get(chave);
  if (t && agora - t.desde < JANELA_MS && t.n >= LIMITE) {
    return para(req, `/apresentacoes/entrar?erro=espera${sufixo}`);
  }

  if (!senhaConfere(senha)) {
    const atual = t && agora - t.desde < JANELA_MS ? t : { n: 0, desde: agora };
    atual.n += 1;
    tentativas.set(chave, atual);
    await new Promise((r) => setTimeout(r, 600));
    return para(req, `/apresentacoes/entrar?erro=senha${sufixo}`);
  }

  tentativas.delete(chave);
  const resposta = para(req, volta);
  resposta.cookies.set(COOKIE_APRESENTACOES, cookieDeAcesso(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DIAS_ACESSO * 24 * 60 * 60,
  });
  return resposta;
}
