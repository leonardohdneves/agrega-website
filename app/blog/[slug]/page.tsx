import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Markdown from "@/components/Markdown";
import { produtos } from "@/lib/produtos";
import { buscarPost, classeCategoria, dataPorExtenso, minutosDeLeitura, posts, textoDoPost } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = buscarPost(params.slug);
  if (!post) return {};
  return {
    title: post.titulo,
    alternates: { canonical: `/blog/${post.slug}` },
    description: post.resumo,
    openGraph: { title: post.titulo, description: post.resumo, type: "article", publishedTime: post.data },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = buscarPost(params.slug);
  if (!post) notFound();
  const texto = textoDoPost(post.slug);
  const produto = produtos.find((p) => p.id === post.produto)!;
  const outros = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.produto === post.produto) - Number(a.produto === post.produto))
    .slice(0, 2);

  return (
    <>
      <article className="brilho px-6 pb-20 pt-16 md:pt-20">
        <div className="mx-auto max-w-[720px]">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-agrega-muted hover:text-agrega-ink">
            <ArrowLeft size={16} /> Blog
          </Link>
          <span className={`mt-8 block w-fit rounded-full px-3 py-1 text-xs font-semibold ${classeCategoria(post.produto)}`}>
            {post.categoria}
          </span>
          <h1 className="mt-5 font-display text-[34px] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[44px]">
            {post.titulo}
          </h1>
          <p className="mt-5 text-sm text-agrega-subtle">
            {post.autor} · <time dateTime={post.data}>{dataPorExtenso(post.data)}</time> · {minutosDeLeitura(texto)} min de leitura
          </p>
          <div className="mt-10 border-t border-agrega-line pt-4 text-[17px] leading-[1.75] text-gray-700">
            <Markdown texto={texto} />
          </div>

          <div className="mt-14 flex flex-col gap-5 rounded-3xl border border-agrega-line bg-agrega-surface p-7 sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={produto.icone} alt="" aria-hidden="true" className="h-14 w-14 shrink-0 rounded-2xl" />
            <div className="flex-1">
              <p className="font-display text-lg font-bold">{produto.nome}</p>
              <p className="mt-1 text-agrega-muted">{produto.resumo}</p>
            </div>
            <Link href={`/produtos#${produto.id}`} className="btn-contorno shrink-0">
              Conhecer
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-agrega-line bg-agrega-surface px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-2xl font-bold">Continue lendo</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {outros.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group rounded-3xl border border-agrega-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-xs font-semibold text-agrega-blue">{p.categoria}</span>
                <p className="mt-2 font-display text-lg font-bold leading-snug">{p.titulo}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold text-agrega-blue">
                  Ler <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
