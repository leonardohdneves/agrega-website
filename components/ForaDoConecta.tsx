"use client";

import { usePathname } from "next/navigation";

// A página /conecta tem topo e rodapé próprios, só do Agrega Conecta. O topo e o rodapé do site ficam de fora dela.
export default function ForaDoConecta({ children }: { children: React.ReactNode }) {
  return usePathname() === "/conecta" ? null : <>{children}</>;
}
