import Link from "next/link";
import Logo from "@/components/Logo";
import { apps, conecta, produtos } from "@/lib/produtos";
import { empresa } from "@/lib/empresa";
import { videosPublicados } from "@/lib/videos";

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
          <Link href={conecta.href} className="flex items-center gap-2 hover:text-agrega-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={conecta.icone} alt="" aria-hidden="true" className="h-5 w-5 rounded-md" />
            Conecta
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <p className="mb-1 font-semibold text-agrega-ink">Empresa</p>
          <Link href="/erp-para-construtoras" className="hover:text-agrega-ink">Agrega ERP</Link>
          <Link href="/contratar" className="hover:text-agrega-ink">Contratar</Link>
          <Link href="/sobre" className="hover:text-agrega-ink">Sobre</Link>
          <Link href="/blog" className="hover:text-agrega-ink">Blog</Link>
          {videosPublicados.length > 0 && (
            <Link href="/videos" className="hover:text-agrega-ink">Vídeos</Link>
          )}
          <Link href="/contato" className="hover:text-agrega-ink">Contato</Link>
          <p className="mb-1 mt-3 font-semibold text-agrega-ink">Legal</p>
          <Link href="/termos" className="hover:text-agrega-ink">Termos de Uso</Link>
          <Link href="/privacidade" className="hover:text-agrega-ink">Privacidade</Link>
          <Link href="/cancelamento-e-reembolso" className="hover:text-agrega-ink">Cancelamento e reembolso</Link>
          <Link href="/suboperadores" className="hover:text-agrega-ink">Empresas que tratam dados</Link>
          <Link href="/cookies" className="hover:text-agrega-ink">Cookies</Link>
          <Link href="/denuncias" className="hover:text-agrega-ink">Denúncias e direitos autorais</Link>
          <Link href="/licencas" className="hover:text-agrega-ink">Licenças de terceiros</Link>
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
        <p>© {new Date().getFullYear()} Agrega. Todos os direitos reservados.</p>
        {empresa.cnpj && empresa.endereco && (
          <p className="mt-1">
            {empresa.razaoSocial}, CNPJ {empresa.cnpj}, {empresa.endereco}. Contato: {empresa.emailContato}. Privacidade: {empresa.emailPrivacidade}.
          </p>
        )}
      </div>
    </footer>
  );
}
