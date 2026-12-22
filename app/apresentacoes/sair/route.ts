import { NextResponse } from "next/server";
import { COOKIE_APRESENTACOES } from "@/lib/apresentacoesAcesso";

export const dynamic = "force-dynamic";

export async function POST() {
  const resposta = new NextResponse(null, { status: 303, headers: { Location: "/apresentacoes/entrar?saiu=1" } });
  resposta.cookies.set(COOKIE_APRESENTACOES, "", { path: "/", maxAge: 0 });
  return resposta;
}
