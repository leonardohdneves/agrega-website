export default function Logo({ tamanho = 30 }: { tamanho?: number }) {
  return (
    <span className="flex items-center gap-2.5 text-agrega-ink">
      <svg width={tamanho} height={tamanho} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="22" cy="40" r="14" fill="#1F5FAD" />
        <circle cx="45" cy="45" r="10" fill="#1F2328" />
        <circle cx="38" cy="20" r="9" fill="#1F2328" />
        <circle cx="54" cy="25" r="5" fill="#1F5FAD" />
      </svg>
      <span className="font-display text-[21px] font-extrabold tracking-tight">agrega</span>
    </span>
  );
}
