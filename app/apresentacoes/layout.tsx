import type { Metadata } from "next";

// Área fora do menu e do Google: não aparece no sitemap e pede para os buscadores não indexarem.
export const metadata: Metadata = {
  title: "Apresentações",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function LayoutApresentacoes({ children }: { children: React.ReactNode }) {
  return children;
}
