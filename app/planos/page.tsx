import PlanosClient from "./PlanosClient";

export const metadata = {
  title: "Planos e preços do Agrega ERP",
  alternates: { canonical: "/planos" },
  description:
    "Cobrança por usuário, teste grátis de 15 dias e desconto progressivo no pacote Agrega. Hub, Agrega ERP, Incorporadoras e Agrega ERP - Concreteiras.",
};

export default function PlanosPage() {
  return <PlanosClient />;
}
