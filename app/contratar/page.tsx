import ContratarClient from "./ContratarClient";

export const metadata = {
  title: "Contratar",
  alternates: { canonical: "/contratar" },
  description:
    "Cobrança por usuário e implantação única, com um login e uma fatura para todos os apps. Hub, Agrega ERP, Incorporadoras, Agrega CRM e Agrega ERP - Concreteiras.",
};

export default function ContratarPage() {
  return <ContratarClient />;
}
