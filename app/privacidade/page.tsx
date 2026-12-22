import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Política de Privacidade", "Como a Agrega trata dados pessoais (LGPD).");

export default function Pagina() {
  return <PaginaLegal arquivo="privacidade" rotulo="Legal" titulo="Política de Privacidade" semAvisoMinuta />;
}
