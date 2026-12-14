import PlanosClient from "./PlanosClient";

export const metadata = {
  title: "Planos e preços do Agrega ERP",
  alternates: { canonical: "/planos" },
  description:
    "Cobrança por usuário, teste grátis de 15 dias e desconto progressivo no pacote Agrega. Hub, ERP Construtoras, Incorporadoras e Concreteiras.",
};

export default function PlanosPage() {
  return <PlanosClient />;
}
