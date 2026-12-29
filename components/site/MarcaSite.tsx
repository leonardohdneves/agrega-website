import Link from "next/link";

export default function MarcaSite() {
  return (
    <Link className="ag-marca" href="/" aria-label="Agrega, página inicial">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="22" cy="40" r="14" fill="#3B82F6" />
        <circle cx="45" cy="45" r="10" fill="#fff" />
        <circle cx="38" cy="20" r="9" fill="#fff" />
        <circle cx="54" cy="25" r="5" fill="#3B82F6" />
      </svg>
      agrega
    </Link>
  );
}

/** Ícone do app ao lado do nome dele. */
export function Icone({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" aria-hidden="true" />;
}
