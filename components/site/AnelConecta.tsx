import { conecta, produtos, type Produto } from "@/lib/produtos";
import { linkDoProduto } from "@/lib/pacotes";
import LegendaAnel from "./LegendaAnel";
import { gravuras, onda, pinta } from "./gravuras";

// Topo da página inicial. O Conecta é o anel de fora: por ele entram o investidor e o terrenista,
// e dele descem as linhas que acendem os cinco apps e o ERP, no centro.

const RA = 226; // raio em que ficam os apps
const RS = 62; // tamanho de cada app
const RE = 112; // tamanho do ERP
const RF = 312; // raio por onde correm as linhas, por dentro do anel

const erp = produtos.find((p) => p.id === "construtoras")!;

// ângulo do app, largura da plaqueta do nome, desvio dela para o lado e segundo em que ele acende
const ordem: [string, number, number, number, number][] = [
  ["crm", -54, 88, 6, 1.5],
  ["concreteiras", 18, 174, -36, 2.1],
  ["hub", 90, 80, 0, 2.7],
  ["vista", 162, 86, 0, 2.1],
  ["incorporadoras", 234, 204, -32, 1.5],
];

const n1 = (v: number) => +v.toFixed(1);
const no = (r: number, graus: number) => {
  const t = (graus * Math.PI) / 180;
  return [n1(r * Math.cos(t)), n1(r * Math.sin(t))];
};
const e = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const curto = (nome: string) => nome.replace("Agrega ERP - ", "").replace("Agrega ", "");

const placa = (x: number, y: number, w: number, t: string) =>
  `<rect x="${n1(x - w / 2)}" y="${n1(y - 18)}" width="${w}" height="36" rx="18" fill="#0a2542" stroke="var(--ouro)" stroke-width="1.6"/><text x="${x}" y="${n1(y + 8)}">${e(t)}</text>`;

const link = (id: string, nome: string, resumo: string, href: string, dentro: string, acende?: number) =>
  `<a href="${href}" ${acende === undefined ? "" : `class="acende" style="--d:${acende}s" `}data-app="${id}" data-nome="${e(nome)}" data-resumo="${e(resumo)}" aria-label="${e(nome)}: ${e(resumo)}">${dentro}</a>`;

const app = (p: Produto, x: number, y: number, r: number, w: number, dx: number, acende: number, resumo = p.resumo) =>
  link(
    p.id,
    p.nome,
    resumo,
    linkDoProduto(p.id),
    `<g transform="translate(${x} ${y}) scale(${r / 100})">${gravuras[p.id](`g-anel-${p.id}`)}</g><circle class="ag-halo" cx="${x}" cy="${y}" r="${r + 4}"/>${placa(x + dx, y + r, w, curto(p.nome))}`,
    acende,
  );

const volta = (r: number, s: number) => `M${r} 0A${r} ${r} 0 1 ${s} ${-r} 0A${r} ${r} 0 1 ${s} ${r} 0Z`;
const linha = (d: string, atraso: number, dura: number) =>
  `<path class="flui" style="--d:${n1(atraso)}s;--t:${dura}s" pathLength="1" d="${d}" fill="none" stroke="var(--ouro-claro)" stroke-width="3" stroke-linecap="round"/>`;
const ponta = (x: number, y: number, giro: number, acende: number) =>
  `<path class="acende" style="--d:${acende}s" d="M0 0L-13 -7V7Z" fill="var(--ouro-claro)" transform="translate(${x} ${y}) rotate(${giro})"/>`;
const quem = (x: number, nome: string, simbolo: string) =>
  `<g><circle cx="${x}" cy="-343" r="37" fill="#0a2542" stroke="var(--ouro)" stroke-width="2"/><g transform="translate(${x} -343)" fill="none" stroke="var(--ouro-claro)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${simbolo}</g><text x="${x}" y="-280">${nome}</text></g>`;

const moedas =
  '<path d="M-17 -8V12C-17 16 -10 19 -1 19S15 16 15 12V-8"/><path d="M-17 -1C-17 3 -10 6 -1 6S15 3 15 -1M-17 6C-17 10 -10 13 -1 13S15 10 15 6"/><ellipse cx="-1" cy="-9" rx="16" ry="6.500" fill="var(--ouro)" fill-opacity=".45"/>';
const lote =
  '<path d="M-21 8L0 -2L21 8L0 19Z" fill="var(--ouro)" fill-opacity=".3"/><path d="M-10.500 3L10.500 13.500M10.500 3L-10.500 13.500" stroke-width="1"/><path d="M0 7C-7 -2 -9 -6 -9 -11A9 9 0 0 1 9 -11C9 -6 7 -2 0 7Z" fill="#0a2542"/><circle cy="-11" r="3" fill="var(--ouro-claro)" stroke="none"/>';

const anel = link(
  "conecta",
  "Agrega Conecta",
  conecta.titulo,
  conecta.href,
  `<path class="ag-anel" d="${volta(356, 1)}${volta(328, 0)}" fill="var(--ouro)"/>${onda(342, 9, 60, 5, 0.9, 1).replaceAll('class="l"', 'fill="none" stroke="#0a2542"')}
<circle r="351" fill="none" stroke="#0a2542" stroke-width="1"/><circle r="333" fill="none" stroke="#0a2542" stroke-width="1"/><circle class="ag-halo" r="362"/>
<rect x="-166" y="-374" width="332" height="62" rx="31" fill="#0a2542" stroke="var(--ouro)" stroke-width="3"/><image href="${conecta.icone}" x="-149" y="-364" width="42" height="42"/><text class="ag-nome-anel" x="24" y="-333">Agrega Conecta</text>`,
);

const [ex, ey] = no(RF, 89.9);
const desenho = pinta(`${onda(158, 14, 24, 8, 0.6, 0.4)}
${ordem.map(([, g]) => `<path class="l" stroke-width=".9" stroke-opacity=".7" d="M0 0L${no(RA, g).join(" ")}"/>`).join("")}${anel}
${linha("M-266 -343H-184", 0, 0.7)}${linha("M266 -343H184", 0, 0.7)}${ponta(-171, -343, 0, 0.5)}${ponta(171, -343, 180, 0.5)}
${quem(-305, "Investidor", moedas)}${quem(305, "Terrenista", lote)}
${linha(`M0 -${RF}A${RF} ${RF} 0 0 1 ${ex} ${ey}`, 0.8, 2)}${linha(`M0 -${RF}A${RF} ${RF} 0 0 0 ${-ex} ${ey}`, 0.8, 2)}
${linha(`M0 -${RF}V-${RE + 14}`, 0.8, 0.9)}${ponta(0, -(RE + 2), 90, 1.6)}
${ordem
  .map(([, g, , , acende]) => {
    const ate = g === 90 ? RA + RS + 18 : RA + RS + 2;
    const [x, y] = no(RF, g);
    return `${linha(`M${x} ${y}L${no(ate, g).join(" ")}`, acende - 0.2, 0.3)}<circle class="acende" style="--d:${acende}s" cx="${x}" cy="${y}" r="6" fill="var(--ouro-claro)"/>`;
  })
  .join("")}
${app(erp, 0, 0, RE, 92, 0, 1.7, "conecta os apps de gestão")}
${ordem
  .map(([id, g, w, dx, acende]) => {
    const [x, y] = no(RA, g);
    return app(produtos.find((p) => p.id === id)!, x, y, RS, w, dx, acende);
  })
  .join("")}`);

export default function AnelConecta() {
  return (
    <LegendaAnel nome="Agrega Conecta" resumo={conecta.titulo}>
      <svg
        className="gravura"
        viewBox="-374 -388 748 752"
        role="group"
        aria-label="O Agrega Conecta é o anel que abraça o Agrega ERP e os outros cinco apps. O investidor e o terrenista entram pelo Conecta, e dele saem as linhas até cada app"
        dangerouslySetInnerHTML={{ __html: desenho }}
      />
    </LegendaAnel>
  );
}
