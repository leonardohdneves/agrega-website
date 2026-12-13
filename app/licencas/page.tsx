import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Licenças de terceiros", "Software de código aberto e imagens usados nos produtos Agrega.");

export default function Pagina() {
  return <PaginaLegal arquivo="licencas" rotulo="Legal" titulo="Licenças de terceiros" />;
}
