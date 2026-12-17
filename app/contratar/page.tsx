import ContratarClient from "./ContratarClient";

export const metadata = {
  title: "Contratar",
  alternates: { canonical: "/contratar" },
  description:
    "Combos com o Agrega ERP para construtora, construtora com projetos, incorporadora e completo, e o Agrega Hub sozinho para coordenação de projetos. Um e-mail e uma senha para todos os apps e uma fatura só.",
};

export default function ContratarPage() {
  return <ContratarClient />;
}
