import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Termos de Uso", "Condições de uso dos apps Agrega.");

export default function Pagina() {
  return <PaginaLegal arquivo="termos" rotulo="Legal" titulo="Termos de Uso" />;
}
