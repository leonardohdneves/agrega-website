import { notFound } from "next/navigation";
import ApresentacaoSlides from "@/components/ApresentacaoSlides";
import { exigirAcesso } from "@/lib/apresentacoesAcesso";
import { apresentacaoPorSlug, videoDaApresentacao } from "@/lib/apresentacoes";

export const dynamic = "force-dynamic";

export default function Apresentacao({ params }: { params: { slug: string } }) {
  const apresentacao = apresentacaoPorSlug(params.slug);
  if (!apresentacao) {
    exigirAcesso("/apresentacoes");
    notFound();
  }
  exigirAcesso(`/apresentacoes/${apresentacao.slug}`);
  return <ApresentacaoSlides apresentacao={apresentacao} video={videoDaApresentacao(apresentacao)} />;
}
