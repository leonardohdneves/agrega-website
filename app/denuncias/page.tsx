import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Denúncias e direitos autorais", "Canal para denunciar conteúdo e notificar violação de direitos autorais.");

export default function Pagina() {
  return <PaginaLegal arquivo="denuncias" rotulo="Legal" titulo="Denúncias e direitos autorais" />;
}
