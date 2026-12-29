"use client";

import { usePathname } from "next/navigation";

// Páginas com topo e rodapé próprios: a do Agrega Conecta e as que já estão no visual novo (components/site/MolduraSite).
// O topo e o rodapé antigos do site ficam de fora delas.
const COM_TOPO_PROPRIO = ["/conecta", "/", "/erp-para-construtoras"];

export default function ForaDoConecta({ children }: { children: React.ReactNode }) {
  return COM_TOPO_PROPRIO.includes(usePathname() ?? "") ? null : <>{children}</>;
}
