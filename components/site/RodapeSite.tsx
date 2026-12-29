import Link from "next/link";
import { empresa } from "@/lib/empresa";
import { apps, conecta, produtos } from "@/lib/produtos";
import { videosPublicados } from "@/lib/videos";
import MarcaSite, { Icone } from "./MarcaSite";

// Mesmos links e textos do Footer, que segue nas páginas do visual antigo.
const daEmpresa = [
  ["/erp-para-construtoras", "Agrega ERP"],
  ["/contratar", "Contratar"],
  ["/sobre", "Sobre"],
  ["/blog", "Blog"],
  ...(videosPublicados.length ? [["/videos", "Vídeos"]] : []),
  ["/contato", "Contato"],
];
const legal = [
  ["/termos", "Termos de Uso"],
  ["/privacidade", "Privacidade"],
  ["/cancelamento-e-reembolso", "Cancelamento e reembolso"],
  ["/suboperadores", "Empresas que tratam dados"],
  ["/cookies", "Cookies"],
  ["/denuncias", "Denúncias e direitos autorais"],
  ["/licencas", "Licenças de terceiros"],
];
const lista = (links: string[][]) =>
  links.map(([href, nome]) => (
    <Link key={href} href={href}>
      {nome}
    </Link>
  ));

export default function RodapeSite() {
  return (
    <footer className="cx-rod">
      <div className="cx-larg">
        <div className="ag-rod">
          <div>
            <MarcaSite />
            <p>Software de gestão para a construção civil.</p>
            <a href="mailto:contato@agregaerp.com.br">contato@agregaerp.com.br</a>
          </div>
          <div>
            <h3>Produtos</h3>
            {produtos.map((p) => (
              <Link key={p.id} href={`/produtos#${p.id}`}>
                <Icone src={p.icone} />
                {p.nome.replace("Agrega ", "")}
              </Link>
            ))}
            <Link href={conecta.href}>
              <Icone src={conecta.icone} />
              Conecta
            </Link>
          </div>
          <div>
            <h3>Empresa</h3>
            {lista(daEmpresa)}
            <h3>Legal</h3>
            {lista(legal)}
          </div>
          <div>
            <h3>Entrar</h3>
            {apps.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer">
                <Icone src={a.icone} />
                {a.label}
              </a>
            ))}
          </div>
        </div>
        <div className="ag-dir">
          <p>© {new Date().getFullYear()} Agrega. Todos os direitos reservados.</p>
          {empresa.cnpj && empresa.endereco && (
            <p>
              {empresa.razaoSocial}, CNPJ {empresa.cnpj}, {empresa.endereco}. Contato: {empresa.emailContato}. Privacidade: {empresa.emailPrivacidade}.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
