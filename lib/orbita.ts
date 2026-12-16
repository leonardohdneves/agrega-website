/**
 * Movimento da órbita da home: os apps giram numa elipse em volta da tela do ERP.
 * Trabalha direto no DOM (sem re-render a cada quadro) a partir dos atributos data-*
 * que o componente OrbitaApps desenha.
 */

/** Largura em que a tela do ERP é desenhada antes de ser reduzida para caber no centro. */
export const LARGURA_TELA = 1040;
/** Tempo de uma volta completa, em milissegundos. */
const PERIODO = 64000;

/** Raios da elipse, em % da largura e da altura da órbita. */
export function raiosOrbita(largura: number) {
  return largura < 640 ? { rx: 41, ry: 44 } : { rx: 45, ry: 42 };
}

/** Posição inicial de cada app, distribuídos por igual a partir do topo. */
export function posicaoInicial(i: number, total: number, largura = 1100) {
  const { rx, ry } = raiosOrbita(largura);
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / total;
  return { x: 50 + rx * Math.cos(a), y: 50 + ry * Math.sin(a) };
}

export function iniciarOrbita(raiz: HTMLElement): () => void {
  const planetas = Array.from(raiz.querySelectorAll<HTMLElement>("[data-planeta]"));
  const linhas = Array.from(raiz.querySelectorAll<SVGLineElement>("[data-linha]"));
  const tela = raiz.querySelector<HTMLElement>("[data-tela]");
  const telaInterna = raiz.querySelector<HTMLElement>("[data-tela-interna]");
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ativo: HTMLElement | null = null;
  let t = 0;
  let ultimo = performance.now();
  let quadro = 0;

  function posicionar() {
    const { rx, ry } = raiosOrbita(raiz.clientWidth);
    const n = planetas.length;
    planetas.forEach((p, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (t / PERIODO) * 2 * Math.PI;
      const x = 50 + rx * Math.cos(a);
      const y = 50 + ry * Math.sin(a);
      // Profundidade: embaixo fica "na frente" (maior), em cima fica "atrás" (menor).
      const d = (Math.sin(a) + 1) / 2;
      p.style.left = `${x.toFixed(3)}%`;
      p.style.top = `${y.toFixed(3)}%`;
      p.style.transform = `translate(-50%, -50%) scale(${(0.84 + 0.2 * d).toFixed(3)})`;
      p.style.zIndex = p === ativo ? "40" : String(d > 0.5 ? 30 : 20);
      p.dataset.lado = x > 64 ? "direita" : x < 36 ? "esquerda" : "centro";
      p.dataset.vertical = y < 50 ? "baixo" : "cima";
      const l = linhas[i];
      if (l) {
        l.setAttribute("x2", x.toFixed(3));
        l.setAttribute("y2", y.toFixed(3));
      }
    });
  }

  function passo(agora: number) {
    const dt = Math.min(agora - ultimo, 100);
    ultimo = agora;
    if (!ativo && !reduzir.matches) t += dt;
    posicionar();
    quadro = requestAnimationFrame(passo);
  }

  function ativar(p: HTMLElement | null) {
    if (ativo === p) return;
    if (ativo) delete ativo.dataset.ativo;
    linhas.forEach((l) => delete l.dataset.ativo);
    ativo = p;
    if (p) {
      p.dataset.ativo = "1";
      const l = linhas[planetas.indexOf(p)];
      if (l) l.dataset.ativo = "1";
      raiz.dataset.ativo = p.dataset.planeta;
    } else {
      delete raiz.dataset.ativo;
    }
    posicionar();
  }

  const limpar: Array<() => void> = [];
  function ouvir<K extends keyof HTMLElementEventMap>(el: HTMLElement, tipo: K, fn: (e: HTMLElementEventMap[K]) => void) {
    el.addEventListener(tipo, fn as EventListener);
    limpar.push(() => el.removeEventListener(tipo, fn as EventListener));
  }

  planetas.forEach((p) => {
    ouvir(p, "pointerenter", (e) => {
      if (e.pointerType === "mouse") ativar(p);
    });
    ouvir(p, "pointerleave", (e) => {
      if (e.pointerType === "mouse") ativar(null);
    });
    ouvir(p, "focus", () => ativar(p));
    ouvir(p, "blur", () => ativar(null));
    // No toque, o primeiro toque mostra o cartão e o segundo abre o produto.
    ouvir(p, "click", (e) => {
      if (ativo !== p) {
        e.preventDefault();
        ativar(p);
      }
    });
  });
  ouvir(raiz, "click", (e) => {
    if (!(e.target as HTMLElement).closest("[data-planeta]")) ativar(null);
  });
  if (tela) {
    ouvir(tela, "pointerenter", () => (raiz.dataset.centro = "1"));
    ouvir(tela, "pointerleave", () => delete raiz.dataset.centro);
  }

  // A tela do ERP é desenhada em tamanho real e reduzida para caber no centro.
  let observador: ResizeObserver | null = null;
  if (tela && telaInterna) {
    const ajustar = () => {
      const escala = tela.clientWidth / LARGURA_TELA;
      telaInterna.style.transform = `scale(${escala})`;
      tela.style.height = `${telaInterna.offsetHeight * escala}px`;
      tela.dataset.pronta = "1";
    };
    observador = new ResizeObserver(ajustar);
    observador.observe(tela);
    observador.observe(telaInterna);
    ajustar();
  }

  posicionar();
  quadro = requestAnimationFrame(passo);

  return () => {
    cancelAnimationFrame(quadro);
    observador?.disconnect();
    limpar.forEach((fn) => fn());
  };
}
