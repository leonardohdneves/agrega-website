import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Cookies", "Cookies e armazenamento local usados pelo site e pelos apps.");

export default function Pagina() {
  return <PaginaLegal arquivo="cookies" rotulo="Legal" titulo="Cookies" />;
}
