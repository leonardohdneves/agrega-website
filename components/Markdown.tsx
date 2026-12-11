import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Renderizador mínimo para os posts: parágrafos, ## títulos, listas, **negrito** e [links](url). */

function inline(texto: string): ReactNode[] {
  const partes: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let ultimo = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(texto))) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    if (m[1]) partes.push(<strong key={m.index} className="font-semibold text-agrega-ink">{m[1]}</strong>);
    else
      partes.push(
        <Link key={m.index} href={m[3]} className="font-semibold text-agrega-blue-light underline-offset-4 hover:underline">
          {m[2]}
        </Link>
      );
    ultimo = re.lastIndex;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}

export default function Markdown({ texto }: { texto: string }) {
  const blocos = texto.trim().split(/\n\s*\n/);
  return (
    <>
      {blocos.map((b, i) => {
        const linhas = b.split("\n");
        if (b.startsWith("## "))
          return (
            <h2 key={i} className="mt-12 font-display text-2xl font-bold tracking-tight text-agrega-ink">
              {b.slice(3)}
            </h2>
          );
        if (linhas.every((l) => l.startsWith("- ")))
          return (
            <ul key={i} className="mt-5 space-y-2.5 pl-1">
              {linhas.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-agrega-blue" aria-hidden="true" />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        if (linhas.every((l) => /^\d+\. /.test(l)))
          return (
            <ol key={i} className="mt-5 space-y-2.5">
              {linhas.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="font-mono text-sm leading-7 text-agrega-blue-light">{String(j + 1).padStart(2, "0")}</span>
                  <span>{inline(l.replace(/^\d+\. /, ""))}</span>
                </li>
              ))}
            </ol>
          );
        // Rótulo em negrito seguido de lista (ex.: "**Custos variáveis**\n- ...")
        if (linhas.length > 1 && linhas.slice(1).every((l) => l.startsWith("- ")))
          return (
            <Fragment key={i}>
              <p className="mt-6">{inline(linhas[0])}</p>
              <ul className="mt-3 space-y-2.5 pl-1">
                {linhas.slice(1).map((l, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-agrega-blue" aria-hidden="true" />
                    <span>{inline(l.slice(2))}</span>
                  </li>
                ))}
              </ul>
            </Fragment>
          );
        return (
          <p key={i} className="mt-5">
            {inline(b.replace(/\n/g, " "))}
          </p>
        );
      })}
    </>
  );
}
