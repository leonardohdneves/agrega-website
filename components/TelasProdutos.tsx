import Link from "next/link";
import { produtos } from "@/lib/produtos";

/** Recortes ilustrativos (dados fictícios) de cada app, no lugar do notebook do topo. */
const telas: Record<string, { titulo: string; linhas: [string, string][]; barra?: number }> = {
  construtoras: {
    titulo: "Torre A · Medição 07",
    linhas: [["Avanço físico", "48,2%"], ["Orçado", "R$ 8,4 mi"], ["Realizado", "R$ 3,9 mi"]],
    barra: 48,
  },
  incorporadoras: {
    titulo: "Terreno Av. Central · Estudo v3",
    linhas: [["VGV", "R$ 42,6 mi"], ["TIR", "21,4% a.a."], ["Exposição máx.", "R$ 6,1 mi"]],
    barra: 72,
  },
  concreteiras: {
    titulo: "Betoneira BT-04 · Novembro",
    linhas: [["m³ entregues", "612"], ["Custo por m³", "R$ 38,90"], ["Manutenção", "Em dia"]],
    barra: 85,
  },
  hub: {
    titulo: "Hospital · Ciclo 03",
    linhas: [["Arquitetura", "R04 aprovada"], ["Estrutura", "R02 aprovada"], ["Elétrica", "R01 em análise"]],
    barra: 66,
  },
};

export default function TelasProdutos() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {produtos.map((p) => {
        const t = telas[p.id];
        return (
          <Link
            key={p.id}
            href={`/produtos#${p.id}`}
            className="group relative overflow-hidden rounded-2xl p-7 pb-0 text-white transition hover:-translate-y-1"
            style={{ background: `linear-gradient(135deg, ${p.cor}, ${p.cor}B3 60%, #0E1B2E)` }}
          >
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.icone} alt="" aria-hidden="true" className="h-11 w-11 rounded-xl ring-1 ring-white/30" />
              <span className="font-display text-xl font-bold">{p.nome}</span>
              <span className="ml-auto text-sm font-semibold opacity-80 transition group-hover:translate-x-1">→</span>
            </div>
            <div
              className="mt-7 rounded-t-xl bg-white p-5 text-agrega-ink shadow-2xl transition group-hover:translate-y-[-4px]"
              aria-hidden="true"
            >
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-agrega-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-agrega-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-agrega-line-strong" />
              </div>
              <p className="mt-4 text-[15px] font-semibold">{t.titulo}</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {t.linhas.map(([r, v]) => (
                  <div key={r} className="rounded-lg border border-agrega-line bg-agrega-surface px-3 py-2.5">
                    <p className="text-[11px] text-agrega-subtle">{r}</p>
                    <p className="mt-1 font-mono text-[13px] font-medium">{v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-1.5 rounded-full bg-agrega-line">
                <div className="h-1.5 rounded-full" style={{ width: `${t.barra}%`, background: p.cor }} />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
