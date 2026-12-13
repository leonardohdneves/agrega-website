import PaginaLegal, { metadadosLegais } from "@/components/PaginaLegal";

export const metadata = metadadosLegais("Cancelamento e reembolso", "Como cancelar a assinatura, arrependimento e reembolso.");

export default function Pagina() {
  return <PaginaLegal arquivo="cancelamento" rotulo="Legal" titulo="Cancelamento e reembolso" />;
}
