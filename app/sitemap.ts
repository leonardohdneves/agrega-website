import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { SITE_URL } from "@/lib/seo";
import { paginasApps } from "@/lib/pacotes";
import { videosDeApresentacao } from "@/lib/videos";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixas: [string, number][] = [
    ["", 1],
    ["/erp-para-construtoras", 0.9],
    ["/produtos", 0.8],
    ["/contratar", 0.8],
    ["/blog", 0.7],
    ...(videosDeApresentacao.length ? ([["/videos", 0.6]] as [string, number][]) : []),
    ["/sobre", 0.5],
    ["/contato", 0.5],
    ["/termos", 0.2],
    ["/privacidade", 0.2],
  ];
  return [
    ...fixas.map(([caminho, priority]) => ({ url: `${SITE_URL}${caminho}`, priority })),
    ...paginasApps.map((a) => ({ url: `${SITE_URL}/produtos/${a.slug}`, priority: 0.7 })),
    { url: `${SITE_URL}/produtos/vista`, priority: 0.7 },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.data, priority: 0.6 })),
  ];
}
