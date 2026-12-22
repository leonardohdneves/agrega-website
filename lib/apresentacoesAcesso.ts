import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Acesso à área de apresentações (/apresentacoes).
 *
 * A senha NÃO fica no código: ela vem da variável de ambiente APRESENTACOES_SENHA, que o Leo define no
 * serviço do site no Railway. Sem a variável, a área fica fechada para todo mundo.
 *
 * Depois de acertar a senha, o navegador guarda um cookie (httpOnly) com um código tirado da senha.
 * Trocar a senha no Railway desconecta todo mundo que já tinha entrado.
 */
export const COOKIE_APRESENTACOES = "agrega_apresentacoes";
export const DIAS_ACESSO = 30;

export function senhaDefinida(): boolean {
  return Boolean(process.env.APRESENTACOES_SENHA && process.env.APRESENTACOES_SENHA.length > 0);
}

function codigoDaSenha(senha: string): string {
  return createHmac("sha256", senha).update("agrega-apresentacoes-v1").digest("hex");
}

function iguais(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Confere a senha digitada contra a variável de ambiente. */
export function senhaConfere(digitada: string): boolean {
  const senha = process.env.APRESENTACOES_SENHA;
  if (!senha) return false;
  return iguais(codigoDaSenha(digitada), codigoDaSenha(senha));
}

/** Valor do cookie para quem acertou a senha. */
export function cookieDeAcesso(): string {
  return codigoDaSenha(process.env.APRESENTACOES_SENHA ?? "");
}

export function temAcesso(): boolean {
  if (!senhaDefinida()) return false;
  const valor = cookies().get(COOKIE_APRESENTACOES)?.value;
  return Boolean(valor && iguais(valor, cookieDeAcesso()));
}

/** Usar no começo de cada página protegida. */
export function exigirAcesso(volta: string) {
  if (!temAcesso()) redirect(`/apresentacoes/entrar?volta=${encodeURIComponent(volta)}`);
}

/** Só aceita voltar para dentro da área de apresentações. */
export function voltaSegura(volta: string | null | undefined): string {
  if (volta && /^\/apresentacoes(\/[a-z0-9-]*)?$/.test(volta)) return volta;
  return "/apresentacoes";
}
