import PlanosClient from "./PlanosClient";

export const metadata = {
  title: "Planos do Agrega ERP",
  alternates: { canonical: "/planos" },
  description:
    "Cobrança por usuário e implantação única, com um login e uma fatura para todos os apps. Hub, Agrega ERP, Incorporadoras, Agrega CRM e Agrega ERP - Concreteiras.",
};

export default function PlanosPage() {
  return <PlanosClient />;
}
