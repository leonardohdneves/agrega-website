import JanelaApp from "@/components/JanelaApp";

const disciplinas = [
  { nome: "Arquitetura", rev: "R04", ok: true },
  { nome: "Estrutura", rev: "R02", ok: true },
  { nome: "Elétrica", rev: "R01", ok: false },
];

/** Notebook com o painel da obra, anel de luz atrás e um recorte redondo do Agrega Hub. */
export default function Notebook() {
  return (
    <div className="relative mx-auto max-w-[1040px] px-2 pb-10 pt-6 md:px-10">
      {/* Anel de luz */}
      <div
        className="anel-brilho pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-agrega-blue/15"
        aria-hidden="true"
      />

      {/* Tela */}
      <div className="relative rounded-t-[22px] border border-[#2A313B] bg-[#1F2328] p-2.5 pb-0 shadow-[0_30px_100px_rgba(31,95,173,0.25)] md:p-3.5 md:pb-0">
        <JanelaApp />
      </div>
      {/* Base */}
      <div className="relative mx-[-4%] h-4 rounded-b-[14px] bg-gradient-to-b from-[#D5DAE1] to-[#AEB6C1]" aria-hidden="true">
        <div className="mx-auto h-1.5 w-28 rounded-b-lg bg-[#9AA3AF]" />
      </div>

      {/* Recorte do Hub */}
      <div
        className="absolute -bottom-2 left-0 hidden h-56 w-56 overflow-hidden rounded-full border-4 border-white bg-agrega-hub-soft p-7 shadow-[0_0_0_1px_rgba(47,163,107,0.35),0_20px_50px_rgba(17,20,24,0.18)] md:block lg:-left-6"
        role="img"
        aria-label="Agrega Hub: revisões aprovadas por disciplina"
      >
        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/agrega-hub-icone.svg" alt="" className="h-7 w-7 rounded-lg" />
          <span className="text-[13px] font-semibold text-agrega-ink">Agrega Hub</span>
        </div>
        <div className="mt-3 space-y-1.5" aria-hidden="true">
          {disciplinas.map((d) => (
            <div key={d.nome} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[11px]">
              <span className="text-agrega-muted">{d.nome}</span>
              <span className={`font-mono ${d.ok ? "text-agrega-hub-dark" : "text-amber-600"}`}>{d.rev}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
