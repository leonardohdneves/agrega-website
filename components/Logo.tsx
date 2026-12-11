export default function Logo({ tamanho = 30, escuro = false }: { tamanho?: number; escuro?: boolean }) {
  const neutro = escuro ? "#FFFFFF" : "#1F2328";
  return (
    <span className={`flex items-center gap-3 ${escuro ? "text-white" : "text-agrega-ink"}`}>
      <svg width={tamanho} height={tamanho} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="22" cy="40" r="14" fill={escuro ? "#3B82F6" : "#1F5FAD"} />
        <circle cx="45" cy="45" r="10" fill={neutro} />
        <circle cx="38" cy="20" r="9" fill={neutro} />
        <circle cx="54" cy="25" r="5" fill={escuro ? "#3B82F6" : "#1F5FAD"} />
      </svg>
      <span className="font-display font-extrabold tracking-tight" style={{ fontSize: Math.round(tamanho * 0.72) }}>
        agrega
      </span>
    </span>
  );
}
