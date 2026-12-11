import { posts } from "@/lib/posts";

// Lista dos posts em JSON, lida pela tela de novidades dos apps Agrega (Hub, Construtoras, Incorporadoras).
export const dynamic = "force-static";

const SITE = "https://agregaerp.com.br";

export function GET() {
  const itens = [...posts]
    .sort((a, b) => b.data.localeCompare(a.data))
    .map((p) => ({ ...p, url: `${SITE}/blog/${p.slug}` }));
  return Response.json({ posts: itens });
}
