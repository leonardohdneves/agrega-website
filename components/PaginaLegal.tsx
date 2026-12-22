import fs from "node:fs";
import path from "node:path";
import CabecalhoPagina from "@/components/CabecalhoPagina";
import Markdown from "@/components/Markdown";
import { empresa } from "@/lib/empresa";

export function metadadosLegais(titulo: string, descricao: string) {
  return { title: titulo, description: descricao };
}

/** Página de texto legal: lê content/legal/<arquivo>.md. */
export default function PaginaLegal({ arquivo, rotulo, titulo, semAvisoMinuta = false }: { arquivo: string; rotulo: string; titulo: string; /** Tira o aviso de minuta só desta página. */ semAvisoMinuta?: boolean }) {
  const texto = fs.readFileSync(path.join(process.cwd(), "content", "legal", `${arquivo}.md`), "utf8").replaceAll("{{CONTA_URL}}", empresa.contaUrl);
  return (
    <>
      <CabecalhoPagina rotulo={rotulo} titulo={titulo} />
      <div className="mx-auto max-w-[760px] px-6 pb-24 text-[17px] leading-relaxed text-agrega-muted">
        {empresa.minuta && !semAvisoMinuta && (
          <p className="rounded-2xl border border-agrega-line-strong bg-agrega-surface px-5 py-4 text-sm">
            <strong className="text-agrega-ink">Minuta em revisão jurídica.</strong> Este texto ainda será revisado por advogado e pode mudar. Versão {empresa.versaoLegal}.
          </p>
        )}
        <Markdown texto={texto} />
        <p className="mt-12 text-sm">
          {empresa.razaoSocial}
          {empresa.cnpj ? `, CNPJ ${empresa.cnpj}` : ""}
          {empresa.endereco ? `, ${empresa.endereco}` : ""}. Contato: {empresa.emailContato}. Privacidade: {empresa.emailPrivacidade}.
        </p>
      </div>
    </>
  );
}
