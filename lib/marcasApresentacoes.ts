import { conecta, produtos } from "@/lib/produtos";

/** Nome, ícone e cor que identificam uma apresentação ou um slide. */
export type Marca = { id: string; nome: string; icone: string; cor: string };

/** O Agrega Conecta não entra na lista de produtos, mas tem apresentação própria. */
export const marcaConecta: Marca = { id: "conecta", nome: "Agrega Conecta", icone: conecta.icone, cor: "#0B2A4A" };

export function marcaPorId(id: string | undefined): Marca | undefined {
  return id === marcaConecta.id ? marcaConecta : produtos.find((p) => p.id === id);
}
