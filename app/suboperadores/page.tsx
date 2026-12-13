import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Empresas que tratam dados", "Lista de fornecedores (suboperadores) que tratam dados nos apps Agrega.");

export default function Pagina() {
  return <PaginaLegal arquivo="suboperadores" rotulo="Legal" titulo="Empresas que tratam dados" />;
}
