// Gravuras do site do Agrega, desenhadas por conta: uma por app. Linhas finas, sem repetir os símbolos do Conecta
// (compasso, esquadro, capacete, moeda, curvas do terreno e grua ficam só lá).
type Ponto = number[];
type Tres = [number, number, number];
const f = (v: number) => String(Math.round(v * 10) / 10);
const P = (pts: Ponto[], z = false) => 'M' + pts.map(([x, y]) => f(x) + ' ' + f(y)).join('L') + (z ? 'Z' : '');
const T = (d: string, w = .8, o = 1, c = 'l') => `<path class="${c} risca" pathLength="1" d="${d}" stroke-width="${w}"${o < 1 ? ` stroke-opacity="${o}"` : ''}/>`;
const C = (d: string, o = 1, c = 'cheio') => `<path class="${c} surge" d="${d}"${o < 1 ? ` fill-opacity="${o}"` : ''}/>`;
const R = (x: number, y: number, w: number, h: number) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
const faixa = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
const aro = '<circle class="l" r="99" stroke-width="1.5"/><circle class="l" r="94.5" stroke-width=".5"/>';
const medalha = (k: string, d: string) => `<circle class="fundo" r="99"/><clipPath id="${k}"><circle r="94"/></clipPath><g clip-path="url(#${k})">${d}</g>${aro}`;

export function onda(r0: number, amp: number, n: number, k: number, w: number, o: number) { // roseta de papel de segurança
  const N = n * 14, pts: Ponto[] = [];
  for (let i = 0; i < N; i++) { const t = 2 * Math.PI * i / N, r = r0 + amp * Math.cos(n * t); pts.push([r * Math.cos(t), r * Math.sin(t)]); }
  const d = P(pts, true);
  return faixa(0, 360 / n * (1 - 1 / k), k).map(a => `<path class="l" d="${d}" stroke-width="${w}" stroke-opacity="${o}" transform="rotate(${a.toFixed(2)})"/>`).join('');
}

function erp(k: string) { // prédio em corte, com cota e a curva de avanço da obra
  const x0 = -42, x1 = 34, topo = -58, chao = 48, n = 8, ph = (chao - topo) / n; let s = '';
  s += T(faixa(-90, chao - 6, 24).map(y => `M-99 ${f(y)}H99`).join(''), .4, .28);
  s += C(R(x0, topo, x1 - x0, chao - topo), 1, 'base');
  for (let i = 0; i <= n; i++) s += T(R(x0 - 2, topo + i * ph, x1 - x0 + 4, 2), .7);
  s += T([x0, -18, 8, x1].map(x => `M${x - 1} ${topo}V${chao}M${x + 1} ${topo}V${chao}`).join(''), .8);
  s += T(Array.from({ length: n }, (_, i) => { const y = topo + i * ph; return P(Array.from({ length: 13 }, (_, j) => [-17 + Math.ceil(j / 2) * 4, y + ph - Math.floor(j / 2) * ph / 6])); }).join(''), .7, .9);
  s += T(Array.from({ length: n - 3 }, (_, i) => faixa(13, 29, 6).map(x => `M${f(x)} ${f(topo + (i + 3) * ph + 4)}V${f(topo + (i + 4) * ph - 1)}`).join('')).join(''), .5, .8);
  s += T(`M-99 ${chao}H99`, 1.3) + T(faixa(-96, 96, 33).map(x => `M${f(x)} ${chao}l-6 7`).join(''), .5, .6);
  s += T([-40, -18, 8, 32].map(x => R(x - 3, chao, 6, 30) + R(x - 8, chao + 2, 16, 6)).join(''), .7, .9);
  s += T(`M-58 ${topo}V${chao}` + Array.from({ length: n + 1 }, (_, i) => `M-61 ${f(topo + i * ph + 3)}l6 -6`).join(''), .7);
  const S = faixa(0, 1, 40).map(u => [-78 + 156 * u, 34 - 96 / (1 + Math.exp(-9 * (u - .52)))]);
  s += T(P(S), 2, 1, 'c') + [4, 13, 20, 27, 35].map(i => `<circle class="pt surge" cx="${f(S[i][0])}" cy="${f(S[i][1])}" r="2.8"/>`).join('');
  return medalha(k, s);
}
function incorporadoras(k: string) { // quadras vistas de cima, com um lote escolhido e o recuo
  let s = '';
  const q: string[] = [];
  for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) {
    const x = i * 58 + 5, y = j * 44 + 5, w = 48, h = 34; q.push(T(R(x, y, w, h), 1));
    q.push(T(faixa(x + 12, x + 36, 3).map(a => `M${f(a)} ${y}v${h}`).join('') + `M${x} ${y + 17}h${w}`, .5, .75));
    if (!(i === 0 && j === -1)) q.push(T([0, 1, 2, 3].map(a => R(x + a * 12 + 2.5, y + (a + i + j & 1 ? 3 : 20), 7, 10)).join(''), .45, .6));
  }
  s = q.join('') + C(R(5, -39, 48, 34), 1, 'base') + C(R(5, -39, 48, 34), .2) + T(R(5, -39, 48, 34), 1.8, 1, 'c');
  s += `<path class="c" stroke-dasharray="3 2" stroke-width=".9" d="${R(10, -34, 38, 24)}"/>` + C(R(16, -30, 26, 16), .95) ;
  return medalha(k, `<g transform="rotate(-18) translate(-24 20) scale(1.08)">${s}</g>`);
}
function crm(k: string) { // espelho de vendas: unidades livres, reservadas e vendidas
  let s = T(faixa(-90, 90, 40).map(y => `M-99 ${f(y)}H99`).join(''), .35, .25) + C(R(-48, -62, 96, 122), 1, 'base') + T(R(-48, -62, 96, 122), 1.4, 1, 'c');
  const m = ['02010', '20012', '01202', '22120', '12022', '22212'];
  m.forEach((l, i) => l.split('').forEach((v, j) => {
    const x = -43 + j * 17.6, y = -56 + i * 18.6, w = 15, h = 15;
    if (v === '2') s += C(R(x, y, w, h), .92);
    if (v === '1') s += T([3, 6, 9, 12, 15].map(a => `M${f(x)} ${f(y + a)}L${f(x + a)} ${f(y)}`).join('') + [3, 6, 9, 12].map(a => `M${f(x + a)} ${f(y + h)}L${f(x + w)} ${f(y + a)}`).join(''), .6, .9);
    s += T(R(x, y, w, h), .8);
  }));
  s += T(R(-8, 56, 16, 4) + 'M-99 60H99', 1.2) + T(faixa(64, 92, 7).map(y => `M-99 ${f(y)}H99`).join(''), .5, .5);
  return medalha(k, s);
}
function concreteiras(k: string) { // caminhão betoneira de lado, com as lâminas do balão
  let s = T(faixa(-90, 40, 30).map(y => `M-99 ${f(y)}H99`).join(''), .35, .25);
  const perfil = (u: number) => 9 + 25 * Math.pow(Math.sin(Math.PI * Math.min(1, u * .86 + .12)), .8), eixo = 104;
  const pt = (u: number, k: number) => [-52 + eixo * u, perfil(u) * k];
  const U = faixa(0, 1, 30), casco = [...U.map(u => pt(u, -1)), ...U.slice().reverse().map(u => pt(u, 1))];
  let b = C(P(casco, true), 1, 'base') + T(P(casco, true), 1.6, 1, 'c');
  for (let i = -3; i < 13; i++) { const l: Ponto[] = []; for (const v of faixa(-1, 1, 22)) { const u = i / 11 + .16 * (v + 1) + .05 * Math.cos(v * 1.57); if (u >= 0 && u <= 1) l.push(pt(u, v)); } if (l.length > 2) b += T(P(l), i % 2 ? .6 : 1.3, i % 2 ? .8 : 1); }
  s += `<g transform="translate(-10 -14) rotate(-12) scale(-1 1)">${b}</g>`;
  s += C('M42 34V-8H62L76 12V34Z', 1, 'base') + T('M42 34V-8H62L76 12V34ZM48 -2H60L70 13H48Z', 1.4, 1, 'c');
  s += C(R(-76, 26, 152, 9), 1, 'base') + T(R(-76, 26, 152, 9), 1.2, 1, 'c') + T('M-66 26L-58 8M-50 26L-58 8M20 26V6M30 26V6M-77 2L-93 28M-71 5L-87 31M-93 28L-87 31', 1);
  for (const x of [-56, -30, 58]) s += `<circle class="base" cx="${x}" cy="41" r="13"/><circle class="c" cx="${x}" cy="41" r="13" stroke-width="1.6"/><circle class="l" cx="${x}" cy="41" r="8.5" stroke-width=".7"/><circle class="pt" cx="${x}" cy="41" r="3"/>`;
  s += T('M-99 54H99', 1.3) + T(faixa(59, 92, 8).map(y => `M-99 ${f(y)}H99`).join(''), .5, .5);
  return medalha(k, s);
}
function hub(k: string) { // as disciplinas empilhadas, folha sobre folha, alinhadas nos mesmos pilares
  const iso = (x: number, y: number, z: number) => [(x - y) * .87, (x + y) * .44 - z], q = (p: Tres[]) => P(p.map((a) => iso(...a)), true), l = (p: Tres[]) => P(p.map((a) => iso(...a)));
  let s = T(faixa(-92, 92, 44).map(y => `M-99 ${f(y)}H99`).join(''), .35, .22); const a = 44;
  const des = [
    (z: number) => l([[-a, -14, z], [10, -14, z], [10, -a, z]]) + l([[-10, a, z], [-10, 10, z], [a, 10, z]]) + l([[10, -14, z], [10, 10, z]]),
    (z: number) => faixa(-a, a, 5).map(v => l([[v, -a, z], [v, a, z]]) + l([[-a, v, z], [a, v, z]])).join(''),
    (z: number) => l([[-30, a, z], [-30, -20, z], [26, -20, z], [26, 24, z]]) + l([[-8, -20, z], [-8, 26, z], [8, 26, z]]),
    (z: number) => [[-24, -24], [24, -24], [24, 24], [-24, 24]].map(([x, y]) => q([[x - 7, y - 7, z], [x + 7, y - 7, z], [x + 7, y + 7, z], [x - 7, y + 7, z]])).join('') + l([[-24, -24, z], [24, -24, z], [24, 24, z], [-24, 24, z]]),
  ];
  [-48, -18, 12, 42].forEach((z, i) => { const c = q([[-a, -a, z], [a, -a, z], [a, a, z], [-a, a, z]]); s += C(c, .93, 'base') + T(c, 1.4, 1, i === 3 ? 'c' : 'l') + T(des[i](z), .8, .95); });
  for (const [x, y] of [[-a, a], [a, a], [a, -a]]) { const [X, Y] = iso(x, y, 0); s += `<path class="c" stroke-width=".8" stroke-dasharray="2.5 3" d="M${f(X)} ${f(Y - 42)}V${f(Y + 48)}"/>`; }
  return medalha(k, s);
}
function vista(k: string) { // o celular mostra o pilar e a viga em tamanho real, no lugar deles
  const fuga = [0, -6]; let s = '';
  s += T(faixa(-260, 260, 23).map(x => P([[x, 99], [fuga[0] + (x - fuga[0]) * .1, 6]])).join(''), .5, .5) + T([8, 13, 20, 29, 41, 57, 78].map(y => `M-99 ${y}H99`).join(''), .5, .5);
  s += `<g class="l" stroke-width=".8" stroke-dasharray="3 3"><path d="M-99 -52H99M-99 -34H99M-14 -34V62M14 -34V62"/></g>`;
  const x = -31, y = -66, w = 62, h = 126;
  s += `<rect class="base" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  s += T(R(-26, -52, 52, 18), 1) + C(R(-26, -52, 52, 18), .28) + C(R(-14, -34, 21, 82), .92) + C('M7 -34h7V44L7 48Z', .5) + T(R(-14, -34, 21, 82) + 'M7 -34h7V44L7 48', 1, 1, 'c');
  s += T('M-26 30L-14 24M14 24L26 30M-26 44H-14M14 40H26M-26 20H-14M14 20H26', .6, .8);
  s += `<rect class="c" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" stroke-width="1.8"/><rect class="l" x="${x + 4}" y="${y + 9}" width="${w - 8}" height="${h - 20}" stroke-width=".7"/><path class="c" stroke-width="1.4" d="M-6 -61.500H6"/>`;
  s += T('M-48 -66V-80H-34M34 -80H48V-66M48 60V74H34M-34 74H-48V60', 1.6, 1, 'c');
  return medalha(k, s);
}

/** A gravura de cada app, pelo id dele em lib/produtos.ts. `k` é o nome do recorte, que não pode repetir na página. */
export const gravuras: Record<string, (k: string) => string> = { construtoras: erp, incorporadoras, crm, concreteiras, hub, vista };

export const roseta = () =>
  pinta(`${onda(178, 14, 32, 8, .7, .6)}${onda(136, 26, 18, 12, .6, .5)}${onda(82, 30, 10, 14, .6, .5)}${onda(34, 16, 6, 10, .6, .6)}<circle class="l" r="196" stroke-width=".7"/>`);

// No desenho, a classe diz a tinta (traço, traço claro, cheio, fundo). Aqui ela vira a cor de verdade.
const TINTA: Record<string, string> = {
  l: 'fill="none" stroke="var(--ouro)"',
  c: 'fill="none" stroke="var(--ouro-claro)"',
  cheio: 'fill="var(--ouro)"',
  base: 'fill="var(--g-base)"',
  fundo: 'fill="var(--g-base)"',
  pt: 'fill="var(--ouro-claro)"',
};
export const pinta = (s: string) =>
  s.replace(/class="(l|c|cheio|base|fundo|pt)( [a-z]+)?"/g, (_, k: string, a?: string) => (a ? `class="${a.trim()}" ` : "") + TINTA[k]);
