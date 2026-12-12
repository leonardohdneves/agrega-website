import Link from "next/link";
import Logo from "@/components/Logo";
import { apps, produtos } from "@/lib/produtos";

export default function Footer() {
  return (
    <footer className="border-t border-agrega-line text-sm text-agrega-muted">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-8 pt-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Logo tamanho={36} />
          <p className="mt-3.5 leading-relaxed">Software de gestão para a construção civil.</p>
          <a href="mailto:contato@agregaerp.com.br" className="mt-1.5 inline-block hover:text-agrega-ink">
            contato@agregaerp.com.br
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <p className="mb-1 font-semibold text-agrega-ink">Produtos</p>
          {produtos.map((p) => (
            <Link key={p.id} href={`/produtos#${p.id}`} className="flex items-center gap-2 hover:text-agrega-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.icone} alt="" aria-hidden="true" className="h-5 w-5 rounded-md" />
              {p.nome.replace("Agrega ", "")}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <p className="mb-1 font-semibold text-agrega-ink">Empresa</p>
          <Link href="/planos" className="hover:text-agrega-ink">Planos</Link>
          <Link href="/sobre" className="hover:text-agrega-ink">Sobre</Link>
          <Link href="/blog" className="hover:text-agrega-ink">Blog</Link>
          <Link href="/contato" className="hover:text-agrega-ink">Contato</Link>
        </div>

        <div className="flex flex-col gap-2">
          <p className="mb-1 font-semibold text-agrega-ink">Entrar</p>
          {apps.map((a) => (
            <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-agrega-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.icone} alt="" aria-hidden="true" className="h-5 w-5 rounded-md" />
              {a.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-agrega-line px-6 py-6 text-[13px] text-agrega-subtle">
        © {new Date().getFullYear()} Agrega. Todos os direitos reservados.
      </div>
    </footer>
  );
}
