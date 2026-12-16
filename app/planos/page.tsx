import PlanosClient from "./PlanosClient";

export const metadata = {
  title: "Planos do Agrega ERP",
  alternates: { canonical: "/planos" },
  description:
    "Cobrança por usuário, implantação única e desconto progressivo no pacote Agrega. Hub, Agrega ERP, Incorporadoras e Agrega ERP - Concreteiras.",
};

export default function PlanosPage() {
  return <PlanosClient />;
}
