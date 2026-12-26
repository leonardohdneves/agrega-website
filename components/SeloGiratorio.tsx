/** Selo redondo com os produtos girando em volta do símbolo da Agrega. */
export default function SeloGiratorio({ tamanho = 150 }: { tamanho?: number }) {
  const texto = "CONSTRUTORAS • INCORPORADORAS • CRM • CONCRETEIRAS • HUB • VISTA • ";
  return (
    <div className="relative" style={{ width: tamanho, height: tamanho }} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="girar absolute inset-0 h-full w-full">
        <defs>
          <path id="circulo-selo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text fill="#4B5563" fontSize="11.6" fontFamily="var(--font-plex-mono), monospace">
          {/* textLength faz o texto dar a volta inteira no círculo (2π × 78), sem sobrar nem cortar. */}
          <textPath href="#circulo-selo" textLength="488" lengthAdjust="spacing">
            {texto}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 64 64" className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2">
        <circle cx="22" cy="40" r="14" fill="#1F5FAD" />
        <circle cx="45" cy="45" r="10" fill="#1F2328" />
        <circle cx="38" cy="20" r="9" fill="#1F2328" />
        <circle cx="54" cy="25" r="5" fill="#7C5CFF" />
      </svg>
    </div>
  );
}
