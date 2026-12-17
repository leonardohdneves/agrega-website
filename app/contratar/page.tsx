import ContratarClient from "./ContratarClient";

export const metadata = {
  title: "Contratar",
  alternates: { canonical: "/contratar" },
  description:
    "Todo plano começa pelo Agrega ERP. Combos para construtora, construtora com projetos, incorporadora e completo, com um e-mail e uma senha para todos os apps e uma fatura só.",
};

export default function ContratarPage() {
  return <ContratarClient />;
}
