import type { ReactNode } from "react";
import CabecalhoSite from "./CabecalhoSite";
import RodapeSite from "./RodapeSite";
import { marcellus } from "./fonte";
import "@/app/conecta/conecta.css";
import "./site.css";

/**
 * Topo, rodapé e estilo do visual novo do site, no padrão da página do Conecta.
 * A página que usar esta moldura entra também na lista de ForaDoConecta, que tira dela o topo e o rodapé antigos.
 */
export default function MolduraSite({ children }: { children: ReactNode }) {
  return (
    <div className={`cx ag-site ${marcellus.variable}`} id="inicio">
      <CabecalhoSite />
      {children}
      <RodapeSite />
    </div>
  );
}
