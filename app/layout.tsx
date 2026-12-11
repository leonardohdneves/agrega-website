import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
  title: "Agrega - ERP para Construção Civil",
  description:
    "Software de gestão para construtoras, incorporadoras, concreteiras e coordenação de projetos. Viabilidade, orçamento, obra, frota e projetos conectados.",
  openGraph: {
    title: "Agrega - ERP para Construção Civil",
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
      <body className="flex min-h-screen flex-col bg-agrega-night font-sans text-agrega-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
