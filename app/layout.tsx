import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ForaDoConecta from "@/components/ForaDoConecta";
import CampanhaNoPedido from "@/components/CampanhaNoPedido";
import JsonLd from "@/components/JsonLd";
import { jsonLdOrganizacao, jsonLdSite } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agregaerp.com.br"),
  title: {
    default: "Agrega ERP | Software de gestão para construtoras e construção civil",
    template: "%s | Agrega ERP",
  },
  description:
    "Agrega ERP: sistema de gestão para construtoras, incorporadoras e concreteiras. Orçamento, cronograma, compras, medições, financeiro, vendas e coordenação de projetos conectados.",
  applicationName: "Agrega ERP",
  keywords: ["Agrega ERP", "ERP para construtoras", "software de gestão de obras", "ERP construção civil", "Agrega"],
  robots: { index: true, follow: true },
  // Código de verificação do Google Search Console (método "tag HTML"). Opcional: a verificação por DNS dispensa.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: {
    type: "website",
    siteName: "Agrega ERP",
    locale: "pt_BR",
    title: "Agrega ERP | Gestão de obras, terrenos, vendas, frotas e projetos",
    description: "A gestão da sua obra, num só lugar.",
    url: "https://agregaerp.com.br",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable} ${plexMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-agrega-ink">
        <JsonLd dados={jsonLdOrganizacao} />
        <JsonLd dados={jsonLdSite} />
        <ForaDoConecta><Header /></ForaDoConecta>
        <main className="flex-1">{children}</main>
        <ForaDoConecta><Footer /></ForaDoConecta>
        <CampanhaNoPedido />
      </body>
    </html>
  );
}
