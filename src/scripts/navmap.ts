/**
 * Mappa radiale della navigazione: insiemi di categorie su orbite concentriche,
 * collegati da nodi e linee morbide. Al centro il nodo attivo; ogni livello si apre
 * a ventaglio intorno al suo genitore. Solo su schermi larghi con mouse: su telefono
 * resta il menù ad albero esistente.
 */
interface Node { id: string; label: string; href: string; note?: string; children?: Node[] }
interface Pos { node: Node; level: number; angle: number; x: number; y: number; parent?: Pos }

const NS = 'http://www.w3.org/2000/svg';
const ORBIT = [0, 150, 270, 390, 500];     // raggio di ogni livello
const MIN_DEG = [0, 0, 26, 21, 17];        // distanza minima (gradi) tra fratelli
const HOVER_IN = 130, HOVER_OUT = 500;
const VB = 690;

const rad = (d: number) => (d * Math.PI) / 180;
const at = (r: number, d: number) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))] as const;
const f = (n: number) => n.toFixed(1);
const svgEl = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  return e;
};
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Curva morbida dal genitore al figlio: parte e arriva in direzione radiale. */
function link(a: { x: number; y: number; angle: number; level: number }, b: Pos) {
  const r0 = ORBIT[a.level], r1 = ORBIT[b.level];
  const k = (r1 - r0) * 0.55;
  const [c1x, c1y] = a.level === 0 ? [b.x * 0.35, b.y * 0.35] : at(r0 + k, a.angle);
  const [c2x, c2y] = at(r1 - k, b.angle);
  return `M${f(a.x)},${f(a.y)} C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(b.x)},${f(b.y)}`;
}

/** Banda morbida lungo l'orbita che raccoglie i fratelli: l'«insieme». */
function band(level: number, a0: number, a1: number) {
  const r = ORBIT[level];
  const pad = 7;
  a0 -= pad; a1 += pad;
  const [x0, y0] = at(r, a0), [x1, y1] = at(r, a1);
  const big = a1 - a0 > 180 ? 1 : 0;
  return a1 - a0 >= 359 ? `M${-r},0 A${r},${r} 0 1 1 ${r},0 A${r},${r} 0 1 1 ${-r},0` : `M${f(x0)},${f(y0)} A${r},${r} 0 ${big} 1 ${f(x1)},${f(y1)}`;
}

function mapMenu(host: HTMLElement, root: Node, current: string[], ui: Record<string, string>, onEscapeRoot: () => void) {
  const byId = new Map<string, Node>();
  const walk = (n: Node) => { byId.set(n.id, n); n.children?.forEach(walk); };
  walk(root);
  const here = new Set(current);
  let pinned: Node[] = current.map((id) => byId.get(id)!).filter((n) => n && n.children);
  let path: Node[] = [...pinned];
  let tIn = 0, tOut = 0;

  const svg = svgEl('svg', { viewBox: `${-VB} ${-VB / 2} ${VB * 2} ${VB}`, class: 'nm-svg', role: 'presentation', preserveAspectRatio: 'xMidYMid meet' });
  // inquadratura che segue i nodi visibili, con una transizione morbida
  let vb = [-VB, -VB / 2, VB * 2, VB];
  let lastAll: Pos[] = [];
  new ResizeObserver(() => lastAll.length && fit(lastAll)).observe(svg);
  let raf = 0;
  const fit = (all: Pos[]) => {
    const box = svg.getBoundingClientRect();
    const aspect = box.width && box.height ? box.width / box.height : 2;
    let x0 = -70, x1 = 70, y0 = -70, y1 = 70;
    all.forEach((p) => {
      const w = (p.node.label.length + 3) * (p.level === 1 ? 10.5 : 8) + 24;
      const c = Math.cos(rad(p.angle));
      const lx0 = c > 0.15 ? p.x - 16 : c < -0.15 ? p.x - w : p.x - w / 2;
      const lx1 = c > 0.15 ? p.x + w : c < -0.15 ? p.x + 16 : p.x + w / 2;
      x0 = Math.min(x0, lx0); x1 = Math.max(x1, lx1); y0 = Math.min(y0, p.y - 34); y1 = Math.max(y1, p.y + 34);
    });
    let w = Math.max(x1 - x0, 900), h = Math.max(y1 - y0, 420);
    if (w / h < aspect) w = h * aspect; else h = w / aspect;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const target = [cx - w / 2, cy - h / 2, w, h];
    cancelAnimationFrame(raf);
    if (still()) { vb = target; svg.setAttribute('viewBox', vb.map(f).join(' ')); return; }
    const from = [...vb], t0 = performance.now(), dur = 520;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      vb = from.map((v, i) => v + (target[i] - v) * e);
      svg.setAttribute('viewBox', vb.map(f).join(' '));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const gBands = svgEl('g', { class: 'nm-bands' });
  const gLinks = svgEl('g', { class: 'nm-links' });
  const gNodes = svgEl('g', { class: 'nm-nodes' });
  const center = svgEl('a', { class: 'nm-center', href: root.href, role: 'menuitem' });
  center.append(svgEl('circle', { r: 46, class: 'nm-core' }));
  const cText = svgEl('text', { 'text-anchor': 'middle', class: 'nm-core-label' });
  center.append(cText);
  ORBIT.slice(1).forEach((r) => gBands.append(svgEl('circle', { r, class: 'nm-orbit' })));
  svg.append(gBands, gLinks, gNodes, center);
  host.append(svg);

  const layout = (): Pos[][] => {
    const rootPos: Pos = { node: root, level: 0, angle: -90, x: 0, y: 0 };
    const first = root.children ?? [];
    const out: Pos[][] = [first.map((node, i) => {
      const angle = -90 + (i * 360) / first.length;
      const [x, y] = at(ORBIT[1], angle);
      return { node, level: 1, angle, x, y, parent: rootPos };
    })];
    for (let l = 0; l < path.length && l + 2 < ORBIT.length; l++) {
      const parent = out[l].find((p) => p.node === path[l]);
      const kids = parent?.node.children;
      if (!parent || !kids?.length) break;
      const step = MIN_DEG[l + 2];
      const span = Math.min(300, step * (kids.length - 1));
      out.push(kids.map((node, i) => {
        const angle = parent.angle - span / 2 + (kids.length > 1 ? (i * span) / (kids.length - 1) : 0);
        const [x, y] = at(ORBIT[l + 2], angle);
        return { node, level: l + 2, angle, x, y, parent };
      }));
    }
    return out;
  };

  const labelOf = (p: Pos) => {
    const t = svgEl('text', { class: 'nm-label' });
    const cos = Math.cos(rad(p.angle)), sin = Math.sin(rad(p.angle));
    const right = cos > 0.15, left = cos < -0.15;
    const gap = p.level === 1 ? 20 : 14;
    t.setAttribute('x', f(p.x + cos * gap + (right ? 2 : left ? -2 : 0)));
    t.setAttribute('y', f(p.y + sin * gap + (Math.abs(cos) <= 0.15 ? (sin > 0 ? 12 : -4) : 4)));
    t.setAttribute('text-anchor', right ? 'start' : left ? 'end' : 'middle');
    t.textContent = p.node.label + (p.node.children && p.level > 1 ? ' ·' + p.node.children.length : '');
    return t;
  };

  const setCenter = () => {
    const n = path[path.length - 1] ?? root;
    center.setAttribute('href', n.href);
    center.setAttribute('aria-label', `${ui.open}: ${n.label}`);
    cText.replaceChildren();
    const words = n.label.split(' ');
    const lines: string[] = [];
    words.forEach((w) => { const l = lines[lines.length - 1]; if (l && (l + ' ' + w).length <= 11) lines[lines.length - 1] = l + ' ' + w; else lines.push(w); });
    lines.slice(0, 3).forEach((l, i, a) => { const s = svgEl('tspan', { x: 0, y: f((i - (a.length - 1) / 2) * 13 - 4) }); s.textContent = l; cText.append(s); });
    const go = svgEl('tspan', { x: 0, y: f(lines.slice(0, 3).length * 6.5 + 10), class: 'nm-go' });
    go.textContent = path.length ? ui.go : ui.home;
    cText.append(go);
  };

  const render = (focusId?: string) => {
    const lay = layout();
    const all = lay.flat();
    const ids = new Set(all.map((p) => p.node.id));
    // nodi: riusa quelli esistenti (si spostano con una transizione), aggiunge i nuovi dal genitore
    const old = new Map([...gNodes.querySelectorAll<SVGAElement>('.nm-node')].map((g) => [g.dataset.id!, g]));
    old.forEach((g, id) => {
      if (ids.has(id)) return;
      g.classList.add('nm-out');
      setTimeout(() => g.remove(), still() ? 0 : 260);
      old.delete(id);
    });
    all.forEach((p) => {
      let g = old.get(p.node.id);
      const isNew = !g;
      if (!g) {
        g = svgEl('a', { href: p.node.href, class: 'nm-node', role: 'menuitem', 'data-id': p.node.id });
        if (p.node.children) { g.setAttribute('aria-haspopup', 'true'); g.setAttribute('aria-expanded', 'false'); }
        g.append(svgEl('circle', { r: 26, class: 'nm-hit' }), svgEl('circle', { r: p.level === 1 ? 9 : 6.5, class: 'nm-dot' }));
        gNodes.append(g);
        const from = p.parent ?? p;
        g.style.transform = `translate(${f(from.x)}px, ${f(from.y)}px)`;
        g.classList.add('nm-in');
      }
      g.dataset.level = String(p.level);
      g.querySelector('.nm-label')?.remove();
      g.append(labelOf({ ...p, x: 0, y: 0 } as Pos));
      const target = `translate(${f(p.x)}px, ${f(p.y)}px)`;
      if (isNew && !still()) requestAnimationFrame(() => requestAnimationFrame(() => { g!.style.transform = target; g!.classList.remove('nm-in'); }));
      else { g.style.transform = target; g.classList.remove('nm-in'); }
    });

    // linee e insiemi: ridisegnati a ogni cambio
    gLinks.replaceChildren();
    gBands.querySelectorAll('.nm-band').forEach((b) => b.remove());
    lay.forEach((ring, i) => {
      if (i > 0) {
        const a0 = Math.min(...ring.map((p) => p.angle)), a1 = Math.max(...ring.map((p) => p.angle));
        gBands.append(svgEl('path', { d: band(ring[0].level, a0, a1), class: 'nm-band on' }));
      }
      ring.forEach((p) => {
        const onPath = path[p.level - 1] === p.node;
        const parentOn = p.level === 1 || path[p.level - 2] === p.parent!.node;
        const l = svgEl('path', { d: link(p.parent!, p), class: 'nm-link' + (onPath ? ' on' : '') + (parentOn ? '' : ' dim') });
        if (!still()) { l.style.strokeDasharray = '600'; l.style.strokeDashoffset = '600'; requestAnimationFrame(() => requestAnimationFrame(() => (l.style.strokeDashoffset = '0'))); }
        gLinks.append(l);
      });
    });

    gNodes.querySelectorAll<SVGAElement>('.nm-node').forEach((g) => {
      const id = g.dataset.id!, l = +(g.dataset.level ?? 1);
      if (!ids.has(id)) return;
      const onPath = path[l - 1]?.id === id;
      g.classList.toggle('on', onPath);
      g.classList.toggle('dim', !!path[l - 1] && !onPath);
      g.classList.toggle('here', here.has(id));
      if (g.hasAttribute('aria-expanded')) g.setAttribute('aria-expanded', String(onPath));
      if (current[current.length - 1] === id) g.setAttribute('aria-current', 'page'); else g.removeAttribute('aria-current');
    });
    setCenter();
    lastAll = all; fit(all);
    if (focusId) gNodes.querySelector<SVGAElement>(`.nm-node[data-id="${focusId}"]`)?.focus();
  };

  const choose = (level: number, n: Node, pin = false, focusChild = false) => {
    path = n.children ? [...path.slice(0, level - 1), n] : path.slice(0, level - 1);
    if (pin) pinned = [...path];
    render(focusChild && n.children ? n.children[0].id : undefined);
  };
  const nodeOf = (e: Event) => (e.target as Element).closest<SVGAElement>('.nm-node');

  gNodes.addEventListener('pointerover', (e) => {
    const g = nodeOf(e); if (!g || (e as PointerEvent).pointerType === 'touch') return;
    clearTimeout(tOut); clearTimeout(tIn);
    const n = byId.get(g.dataset.id!)!, l = +g.dataset.level!;
    if (!n.children) return;
    tIn = window.setTimeout(() => { if (path[l - 1] !== n) choose(l, n); }, HOVER_IN);
  });
  svg.addEventListener('pointerleave', () => { clearTimeout(tIn); tOut = window.setTimeout(() => { path = [...pinned]; render(); }, HOVER_OUT); });
  svg.addEventListener('pointerenter', () => clearTimeout(tOut));
  gNodes.addEventListener('click', (e) => {
    const g = nodeOf(e); if (!g) return;
    const n = byId.get(g.dataset.id!)!, l = +g.dataset.level!;
    // primo clic su un nodo con figli: lo apre; secondo clic: va alla pagina
    if (n.children && pinned[l - 1] !== n) { e.preventDefault(); choose(l, n, true); }
  });
  gNodes.addEventListener('keydown', (e) => {
    const g = nodeOf(e); if (!g) return;
    const n = byId.get(g.dataset.id!)!, l = +g.dataset.level!;
    const sibs = [...gNodes.querySelectorAll<SVGAElement>(`.nm-node[data-level="${l}"]:not(.nm-out)`)];
    const i = sibs.indexOf(g);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); sibs[(i + (e.key === 'ArrowRight' ? 1 : -1) + sibs.length) % sibs.length]?.focus();
    } else if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') && n.children && path[l - 1] !== n) {
      e.preventDefault(); choose(l, n, true, true);
    } else if (e.key === 'ArrowDown' && n.children) {
      e.preventDefault(); gNodes.querySelector<SVGAElement>(`.nm-node[data-id="${n.children[0].id}"]`)?.focus();
    } else if (e.key === 'ArrowUp' && l > 1) {
      e.preventDefault(); const parent = path[l - 2]; path = path.slice(0, l - 1); pinned = [...path]; render(parent.id);
    } else if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation();
      if (path.length) { const was = path[path.length - 1]; path = path.slice(0, -1); pinned = [...path]; render(was.id); }
      else onEscapeRoot();
    }
  });

  render();
  return {
    focus() { const on = [...gNodes.querySelectorAll<SVGAElement>('.nm-node.on')]; (on[on.length - 1] ?? gNodes.querySelector<SVGAElement>('.nm-node'))?.focus(); },
    back() { if (!path.length) return false; const was = path[path.length - 1]; path = path.slice(0, -1); pinned = [...path]; render(was.id); return true; },
  };
}

export function initNavMaps() {
  const wide = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  document.querySelectorAll<HTMLElement>('[data-navmap]').forEach((box) => {
    const { tree, current, ui } = JSON.parse(box.querySelector('script[type="application/json"]')!.textContent || '{}');
    const dialog = box.closest('dialog');
    const host = box.querySelector<HTMLElement>('.nm-host')!;
    let api: { focus(): void; back(): boolean } | null = null;
    const mount = () => {
      host.replaceChildren(); api = null;
      box.hidden = !wide.matches && !dialog;
      if (wide.matches) api = mapMenu(host, tree, current, ui, () => dialog?.close());
    };
    mount();
    wide.addEventListener('change', mount);
    if (dialog) {
      dialog.addEventListener('cancel', (e) => { if (api?.back()) e.preventDefault(); });
      dialog.addEventListener('close', () => { document.querySelectorAll('[data-navmap-open]').forEach((b) => b.setAttribute('aria-expanded', 'false')); mount(); });
      document.querySelectorAll<HTMLButtonElement>('[data-navmap-open]').forEach((b) => b.addEventListener('click', () => {
        dialog.showModal(); b.setAttribute('aria-expanded', 'true'); requestAnimationFrame(() => api?.focus());
      }));
      dialog.querySelector('[data-navmap-close]')?.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    }
  });
}
