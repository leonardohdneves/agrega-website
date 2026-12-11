const menu = ["Painel da obra", "Orçamento", "Cronograma", "Compras", "Medições", "Financeiro"];

const kpis = [
  { rotulo: "Avanço físico", valor: "48,2%" },
  { rotulo: "Orçado", valor: "R$ 8,4 mi" },
  { rotulo: "Realizado", valor: "R$ 3,9 mi" },
  { rotulo: "Desvio", valor: "−2,6%", positivo: true },
];

const etapas = [
  { nome: "Estrutura", pct: 97 },
  { nome: "Alvenaria", pct: 80 },
  { nome: "Instalações", pct: 35 },
];

/** Ilustração do painel da obra (dados fictícios) usada no topo da home. */
export default function JanelaApp() {
  return (
    <div
      className="mx-auto max-w-[1120px] overflow-hidden rounded-t-[20px] border border-b-0 border-agrega-line-strong bg-agrega-panel text-left shadow-janela"
      role="img"
      aria-label="Tela do Agrega Construtoras com o painel de uma obra: avanço físico, orçado, realizado e curva S"
    >
      <div className="flex h-10 items-center gap-2 border-b border-agrega-line bg-agrega-surface px-4" aria-hidden="true">
        <span className="h-[11px] w-[11px] rounded-full bg-agrega-line-strong" />
        <span className="h-[11px] w-[11px] rounded-full bg-agrega-line-strong" />
        <span className="h-[11px] w-[11px] rounded-full bg-agrega-line-strong" />
        <span className="ml-4 rounded-lg border border-agrega-line bg-agrega-night px-3.5 py-1 text-xs text-agrega-subtle">
          app.agregaerp.com.br
        </span>
      </div>

      <div className="flex min-h-[420px]" aria-hidden="true">
        <div className="hidden w-[200px] shrink-0 flex-col gap-1 bg-[#080B10] px-3.5 py-5 text-sm text-gray-500 md:flex">
          {menu.map((m, i) => (
            <span key={m} className={i === 0 ? "rounded-lg bg-agrega-blue/25 px-3 py-2 font-medium text-white" : "px-3 py-2"}>
              {m}
            </span>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4 bg-agrega-surface p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-agrega-subtle">Residencial Exemplo</p>
              <p className="mt-0.5 text-lg font-semibold">Torre A · Medição 07</p>
            </div>
            <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">No prazo</span>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpis.map((k) => (
              <div key={k.rotulo} className="rounded-xl border border-agrega-line bg-[#111720] p-3.5">
                <p className="text-xs text-agrega-subtle">{k.rotulo}</p>
                <p className={`mt-1.5 font-mono text-xl font-medium ${k.positivo ? "text-green-400" : ""}`}>{k.valor}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="min-w-0 flex-[2_1_360px] rounded-xl border border-agrega-line bg-[#111720] p-4">
              <p className="text-[13px] font-semibold">Curva S · previsto x realizado</p>
              <svg viewBox="0 0 480 150" className="mt-2.5 block h-auto w-full">
                <defs>
                  <linearGradient id="curva-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#6FA3E6" stopOpacity="0.3" />
                    <stop offset="1" stopColor="#1F5FAD" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g stroke="#1E2530">
                  <line x1="0" y1="40" x2="480" y2="40" />
                  <line x1="0" y1="80" x2="480" y2="80" />
                  <line x1="0" y1="120" x2="480" y2="120" />
                </g>
                <path d="M0 145 C 90 142, 150 125, 230 85 S 380 15, 480 8" fill="none" stroke="#4B5563" strokeWidth="2" strokeDasharray="5 5" />
                <path d="M0 145 C 90 143, 150 130, 230 96 L230 150 L0 150 Z" fill="url(#curva-area)" />
                <path d="M0 145 C 90 143, 150 130, 230 96" fill="none" stroke="#6FA3E6" strokeWidth="3" />
                <circle cx="230" cy="96" r="5" fill="#0C1017" stroke="#6FA3E6" strokeWidth="3" />
              </svg>
            </div>
            <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-3 rounded-xl border border-agrega-line bg-[#111720] p-4 text-[13px]">
              <p className="font-semibold">Orçado x realizado</p>
              {etapas.map((e) => (
                <div key={e.nome}>
                  <div className="flex justify-between">
                    <span>{e.nome}</span>
                    <span className="font-mono">{e.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-agrega-line">
                    <div className="h-1.5 rounded-full bg-agrega-blue-light" style={{ width: `${e.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
