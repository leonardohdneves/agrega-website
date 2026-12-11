import { produtos } from "@/lib/produtos";

/** O símbolo da Agrega em tamanho grande: cada bolinha é um produto, com a logo do app. */
const posicoes: Record<string, { x: number; y: number; d: number }> = {
  construtoras: { x: 6, y: 38, d: 250 },
  concreteiras: { x: 52, y: 56, d: 180 },
  hub: { x: 44, y: 6, d: 165 },
  incorporadoras: { x: 74, y: 22, d: 140 },
};

export default function SimboloProdutos() {
  return (
    <div className="relative aspect-square w-full max-w-[520px]" aria-hidden="true">
      {produtos.map((p) => {
        const pos = posicoes[p.id];
        return (
          <a
            key={p.id}
            href={`/produtos#${p.id}`}
            tabIndex={-1}
            className="group absolute flex flex-col items-center justify-center rounded-full text-center text-white shadow-2xl transition hover:scale-[1.04]"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: pos.d,
              height: pos.d,
              background: `radial-gradient(circle at 30% 25%, ${p.cor}CC, ${p.cor} 70%)`,
              boxShadow: `0 24px 60px ${p.cor}55`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.icone}
              alt=""
              className="rounded-[22%] ring-2 ring-white/40"
              style={{ width: Math.max(34, pos.d * 0.28), height: Math.max(34, pos.d * 0.28) }}
            />
            {pos.d >= 140 && (
              <span className="mt-2.5 font-display text-[15px] font-bold leading-tight">{p.nome.replace("Agrega ", "")}</span>
            )}
          </a>
        );
      })}
    </div>
  );
}
