import type { Metadata } from "next";
import { Marcellus } from "next/font/google";
import CabecalhoConecta from "@/components/conecta/CabecalhoConecta";
import GravuraAnimada from "@/components/conecta/GravuraAnimada";
import InteresseConecta from "@/components/conecta/InteresseConecta";
import { empresa } from "@/lib/empresa";
import "./conecta.css";

// Página do Agrega Conecta, com topo, rodapé, título e ícone próprios (ver ForaDoConecta).
// As ofertas ainda não estão abertas: o texto não anuncia oferta, rentabilidade, prazo, valor mínimo nem projeto real.
// As gravuras são desenho próprio, nas proporções dos quatro círculos da logo.

const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Agrega Conecta | Investidores, terrenos e obras" },
  applicationName: "Agrega Conecta",
  description:
    "O Agrega Conecta reúne investidores, terrenistas, construtoras e uma equipe técnica. As ofertas ainda não estão abertas: deixe seu contato para saber quando abrirem.",
  alternates: { canonical: "/conecta" },
  openGraph: {
    type: "website",
    siteName: "Agrega Conecta",
    locale: "pt_BR",
    title: "Agrega Conecta",
    description: "Do terreno à obra, com o investidor por perto.",
    url: "/conecta",
  },
};

const perfis = [
  {
    img: "terrenistas",
    nome: "Terrenistas",
    texto: "Você apresenta o terreno para permuta, física ou em percentual do VGV. O endereço e o seu contato ficam guardados até a equipe liberar.",
  },
  {
    img: "construtoras",
    nome: "Construtoras",
    texto: "Você conhece terrenos já visitados, monta o estudo do projeto e presta contas de cada etapa da obra.",
  },
  {
    img: "equipe",
    nome: "Equipe técnica",
    texto: "Visita o terreno, confere o estudo, aproxima as partes e dá o parecer sobre a obra.",
  },
];

const caminho = [
  ["Terreno", "O dono apresenta o terreno e diz qual permuta aceita."],
  ["Visita", "A equipe confere o local e mostra a região às construtoras, sem o contato do dono."],
  ["Estudo", "A construtora monta o projeto e define a permuta."],
  ["Análise", "A equipe refaz as contas e confere os documentos."],
  ["Oferta", "O projeto analisado é apresentado aos investidores.", "Ainda não aberta"],
  ["Obra", "A construtora informa cada etapa, a equipe dá o parecer e o investidor acompanha."],
];

const pontos = [
  "Terreno e matrícula",
  "Permuta definida e assinada",
  "Custo e prazo da obra",
  "Preço e ritmo de venda comparados com a região",
  "Contas do estudo refeitas pela equipe",
  "Plano de negócios, estudos e material de divulgação",
];

// Escopo da equipe técnica, na ordem definida pela direção. O marketing é o da venda das unidades, nunca o de investimento.
const servicos: [string, string[][]][] = [
  ["Antes da obra", [
    ["Criação da SPE", "A empresa aberta só para o empreendimento."],
    ["Definição do produto", "O que construir ali e para quem."],
    ["Precificação", "O preço de cada unidade e a tabela de vendas."],
    ["Análise da viabilidade do empreendimento", "As contas do empreendimento antes de começar."],
    ["Marketing e publicidade", "As campanhas para vender as unidades."],
  ]],
  ["Durante a obra", [
    ["Gestão da SPE", "A rotina da empresa do empreendimento, com contas e documentos em ordem."],
    ["Gestão da obra", "A equipe pode atuar de três formas, conforme o que a obra pede."],
  ]],
  ["Da entrega em diante", [
    ["Entrega das unidades", "Vistoria e entrega das chaves a cada comprador."],
    ["Gestão condominial", "A organização do condomínio e a entrega das unidades e áreas comuns a ele."],
    ["Manuais", "Uso e manutenção das unidades e das áreas comuns."],
    ["Gestão do pós-obra", "Chamados, reparos e garantias depois da entrega."],
  ]],
];

const formasNaObra = [
  ["Acompanhamento técnico", "Visitas à obra e pareceres sobre o andamento."],
  ["Gestão técnica", "Projetos, qualidade, medições e cronograma nas mãos da equipe."],
  ["Gestão integral", "A gestão técnica e também compras, contratos, custos e pessoal."],
];

const etapas = [
  ["Fundação", "Parecer favorável", "feita"],
  ["Estrutura, primeira parte", "Parecer favorável", "feita"],
  ["Estrutura, segunda parte", "Em análise pela equipe", "agora"],
  ["Paredes e cobertura", "A fazer", ""],
  ["Acabamento", "A fazer", ""],
];

const avisos = [
  ["As ofertas ainda não estão abertas", "Elas só abrem quando as regras da CVM para esse tipo de investimento estiverem atendidas. Hoje não há reserva nem aporte por aqui."],
  ["O dinheiro não passa pelo Conecta", "O investimento foi pensado para seguir direto para a empresa do projeto, sem entrar em conta nossa."],
  ["Investir em obra tem risco", "Obra atrasa, custo sobe e venda demora. O investimento pode dar prejuízo, inclusive perda de todo o valor."],
  ["A análise ajuda, mas não decide", "O trabalho da equipe não é recomendação de investimento nem garantia de resultado. A decisão é sempre de quem investe."],
];

const perguntas = [
  ["Já posso investir?", "Ainda não. As ofertas estão fechadas. Se você deixar seu contato, a gente avisa quando abrirem."],
  ["Quem escolhe os projetos?", "A equipe técnica do Conecta. Um projeto só aparece aqui depois que ela analisa o estudo e aprova."],
  ["Tenho um terreno. Posso colocar à venda?", "O Conecta trabalha só com permuta: você recebe unidades prontas ou um percentual do VGV, que é o valor total das vendas do empreendimento."],
  ["Sou de uma incorporadora ou construtora. Preciso ter algum programa?", "Não é obrigatório. Depende de como está o empreendimento. Se a nossa equipe técnica for cuidar de tudo, você não precisa de programa nenhum. Se o projeto já vier pronto, vale a pena passá-lo para o Agrega Incorporadoras, porque é ele que faz a comunicação com o Conecta. Nos dois casos, o projeto passa pela análise da equipe."],
  ["Deixar meu contato me compromete com alguma coisa?", "Não. Você só entra na lista de quem quer saber mais. Não há reserva, taxa nem prioridade."],
];

/* eslint-disable @next/next/no-img-element */
export default function PaginaConecta() {
  return (
    <div className={`cx ${marcellus.variable}`} id="inicio">
      <CabecalhoConecta />
      <section className="cx-topo">
        <div className="cx-larg cx-topo-grade">
          <div className="cx-topo-texto">
            <h1>Do terreno à obra, com o investidor por perto</h1>
            <p className="cx-chamada">
              O Agrega Conecta reúne investidores, terrenistas, construtoras e uma equipe técnica. Todo projeto passa pela análise da equipe antes de ser apresentado.
            </p>
            <div className="cx-acoes">
              <a className="cx-btn cx-ouro" href="#interesse">Quero saber quando abrir</a>
              <a className="cx-btn cx-linha" href="#caminho">Ver como funciona</a>
            </div>
            <p className="cx-nota">As ofertas ainda não estão abertas. Por enquanto, você só deixa seu contato.</p>
          </div>
          <GravuraAnimada className="cx-gravura" src="/conecta/gravura.svg" width={642} height={552} alt="Gravura em linhas douradas com quatro círculos: um terreno visto de cima, prédios em obra, um compasso com esquadro que vira um capacete de obra e um desenho de papel-moeda" />
        </div>
      </section>

      <section className="cx-sec" id="perfis" aria-labelledby="cx-perfis">
        <div className="cx-larg">
          <h2 id="cx-perfis">Quatro lados do mesmo empreendimento</h2>
          <div className="cx-perfis" data-gravuras>
            <article className="cx-investidor">
              <GravuraAnimada src="/conecta/investidores.svg" alt="" width={304} height={304} />
              <div>
                <h3>Investidores</h3>
                <p>Você lê o plano de negócios, os estudos, a análise da equipe e os riscos antes de decidir. Depois, acompanha a obra etapa por etapa.</p>
                <a className="cx-seta" href="#interesse">Tenho interesse em investir</a>
              </div>
            </article>
            <div className="cx-outros" data-gravuras>
              {perfis.map((p) => (
                <article key={p.img}>
                  <GravuraAnimada src={`/conecta/${p.img}.svg`} alt="" width={104} height={104} />
                  <div>
                    <h3>{p.nome}</h3>
                    <p>{p.texto}</p>
                    {p.img === "equipe" && <a className="cx-seta" href="#equipe">Ver tudo o que a equipe faz</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cx-sec cx-nevoa" id="caminho" aria-labelledby="cx-caminho">
        <div className="cx-larg">
          <div className="cx-abre">
            <h2 id="cx-caminho">O caminho de um projeto</h2>
            <p>Nenhum projeto chega direto ao investidor. Antes, ele passa pela visita ao terreno, pelo estudo e pela análise.</p>
          </div>
          <ol className="cx-trilha">
            {caminho.map(([nome, texto, selo]) => (
              <li key={nome}>
                <h3>{nome}</h3>
                <p>{texto}</p>
                {selo && <span className="cx-selo">{selo}</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cx-sec" id="analise" aria-labelledby="cx-analise">
        <div className="cx-larg cx-duas">
          <div>
            <h2 id="cx-analise">O que a equipe confere antes</h2>
            <p>O projeto só segue quando os seis pontos estão conferidos. Falta um, ele volta para a construtora.</p>
            <p className="cx-miudo">Essa análise não é recomendação de investimento nem garantia de resultado.</p>
          </div>
          <ul className="cx-pontos">
            {pontos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cx-sec cx-nevoa" id="equipe" aria-labelledby="cx-equipe">
        <div className="cx-larg">
          <div className="cx-abre">
            <h2 id="cx-equipe">Da criação da SPE ao pós-obra, com a mesma equipe</h2>
            <p>A equipe técnica pode cuidar do ciclo inteiro do empreendimento ou só das etapas em que ela for necessária.</p>
          </div>
          <div className="cx-escopo">
            {servicos.map(([fase, itens]) => (
              <div className="cx-fase" key={fase}>
                <h3>{fase}</h3>
                <div>
                  <ul>
                    {itens.map(([nome, texto]) => (
                      <li key={nome}>
                        <h4>{nome}</h4>
                        <p>{texto}</p>
                      </li>
                    ))}
                  </ul>
                  {fase === "Durante a obra" && (
                    <ol className="cx-formas" aria-label="Formas de atuar na gestão da obra">
                      {formasNaObra.map(([nome, texto]) => (
                        <li key={nome}>
                          <h5>{nome}</h5>
                          <p>{texto}</p>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="cx-proposta">
            <div>
              <h3>Uma proposta para cada empreendimento</h3>
              <p>
                Este é um serviço pago, contratado pela incorporadora ou pelo dono do projeto. O valor vem na proposta, preparada de acordo com as
                etapas escolhidas. Não é aporte de investidor.
              </p>
            </div>
            <a className="cx-btn cx-ouro" href="#proposta">Solicitar proposta</a>
          </div>
        </div>
      </section>

      <section className="cx-sec cx-noite" aria-labelledby="cx-obra">
        <div className="cx-larg cx-duas cx-meio">
          <div>
            <h2 id="cx-obra">A obra continua à vista depois da oferta</h2>
            <p>A cada etapa, a construtora envia fotos e notas. A equipe confere no local e escreve um parecer, que o investidor lê no aplicativo.</p>
            <p>Documentos e prestação de contas ficam guardados no mesmo lugar, do começo ao fim.</p>
          </div>
          <figure className="cx-tela">
            <div className="cx-papel">
              <div className="cx-papel-topo">
                <div>
                  <h3>Residencial Exemplo</h3>
                  <p>Etapas da obra</p>
                </div>
                <span>Dados fictícios</span>
              </div>
              <ol>
                {etapas.map(([nome, situacao, tipo]) => (
                  <li key={nome} className={tipo ? `cx-${tipo}` : undefined}>
                    <b>{nome}</b>
                    <span>{situacao}</span>
                  </li>
                ))}
              </ol>
              <blockquote>
                <p>“Visita feita. Serviços e notas conferem com o cronograma.”</p>
                <footer>Parecer da equipe na primeira parte da estrutura</footer>
              </blockquote>
            </div>
            <figcaption>Tela ilustrativa. O projeto e o parecer são inventados.</figcaption>
          </figure>
        </div>
      </section>

      <section className="cx-sec" id="riscos" aria-labelledby="cx-antes">
        <div className="cx-larg">
          <h2 id="cx-antes">O que você precisa saber antes</h2>
          <div className="cx-avisos">
            {avisos.map(([titulo, texto]) => (
              <div key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-sec cx-nevoa" id="perguntas" aria-labelledby="cx-perguntas">
        <div className="cx-larg cx-duas cx-faq">
          <h2 id="cx-perguntas">Perguntas</h2>
          <div>
            {perguntas.map(([p, r]) => (
              <details key={p}>
                <summary>{p}</summary>
                <p>{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-sec cx-noite cx-final" id="interesse" aria-labelledby="cx-interesse">
        <div className="cx-larg cx-duas">
          <div>
            <h2 id="cx-interesse">Saiba quando o Conecta abrir</h2>
            <p>Deixe seu contato e diga de que lado você está. O pedido de proposta da equipe técnica também é por aqui. Uma pessoa da equipe responde pelo WhatsApp ou pelo <span className="whitespace-nowrap">e-mail</span>.</p>
            <p>
              Se preferir, escreva para <a href="mailto:contato@agregaerp.com.br">contato@agregaerp.com.br</a>.
            </p>
          </div>
          <InteresseConecta />
        </div>
      </section>

      <footer className="cx-rod">
        <div className="cx-larg">
          <div className="cx-rod-linha">
            <img src="/conecta/logo-escuro.svg" alt="Agrega Conecta" width={217} height={30} />
            <nav aria-label="Rodapé">
              <a href="/privacidade">Privacidade</a>
              <a href="/termos">Termos de Uso</a>
              <a href="/cookies">Cookies</a>
              <a href={`mailto:${empresa.emailContato}`}>{empresa.emailContato}</a>
            </nav>
          </div>
          <p>As ofertas ainda não estão abertas. Nada nesta página é oferta nem recomendação de investimento.</p>
          <p>
            © {new Date().getFullYear()} Agrega Conecta. Responsável pela página: {empresa.razaoSocial}, CNPJ {empresa.cnpj}, {empresa.endereco}.
          </p>
        </div>
      </footer>
    </div>
  );
}
