/**
 * Menù concentrico ad anelli (sunburst) e menù a livelli (drill-down) dallo stesso albero.
 * Computer: SVG generato qui; al centro il nodo attivo, intorno un anello per livello.
 * Telefono / touch: un livello alla volta, con «indietro».
 */
interface Node { id: string; label: string; href: string; note?: string; children?: Node[] }
interface Arc { node: Node; level: number; a0: number; a1: number }

const NS = 'http://www.w3.org/2000/svg';
const R0 = 64;                       // raggio del cerchio centrale
const GAP = 4;                       // spazio tra gli anelli
const WIDTH = [104, 100, 100, 92];   // spessore di ogni anello, dall'interno
const MIN_SPAN = [0, 24, 19, 15];    // ampiezza minima (gradi) di una voce per anello
const FONT = 12.5;
const HOVER_IN = 140;                // hover intent: attesa prima di aprire
const HOVER_OUT = 450;               // tolleranza prima di richiudere uscendo
const OUTER = R0 + WIDTH.reduce((a, b) => a + b + GAP, 0);

const rIn = (l: number) => R0 + GAP + WIDTH.slice(0, l).reduce((a, b) => a + b + GAP, 0);
const rOut = (l: number) => rIn(l) + WIDTH[l];
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (r: number, d: number) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
const f = (n: number) => n.toFixed(2);

function sector(r0: number, r1: number, a0: number, a1: number) {
  const pad = Math.min(0.7, (a1 - a0) / 6);
  a0 += pad; a1 -= pad;
  const big = a1 - a0 > 180 ? 1 : 0;
  const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1), [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
  return `M${f(x0)},${f(y0)}A${r1},${r1} 0 ${big} 1 ${f(x1)},${f(y1)}L${f(x2)},${f(y2)}A${r0},${r0} 0 ${big} 0 ${f(x3)},${f(y3)}Z`;
}

/** Spezza un'etichetta in al massimo due righe di `max` caratteri. */
function lines(label: string, max: number, maxLines = 2): string[] {
  if (label.length <= max) return [label];
  const words = label.split(' ');
  const out = [''];
  for (const w of words) {
    const cur = out[out.length - 1];
    if (!cur) out[out.length - 1] = w;
    else if ((cur + ' ' + w).length <= max) out[out.length - 1] = cur + ' ' + w;
    else out.push(w);
  }
  if (out.length > maxLines) out.splice(maxLines - 1, out.length, out.slice(maxLines - 1).join(' '));
  return out.map((l) => (l.length > max ? l.slice(0, max - 1) + '…' : l));
}

const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  return e;
};

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────────── Anelli (computer) ───────────── */
function radial(host: HTMLElement, root: Node, current: string[], ui: Record<string, string>, onEscapeRoot: () => void) {
  const byId = new Map<string, Node>();
  const walk = (n: Node) => { byId.set(n.id, n); n.children?.forEach(walk); };
  walk(root);
  const currentSet = new Set(current);

  // path[i] = nodo scelto nell'anello i (0 = primo anello)
  let pinned: Node[] = current.map((id) => byId.get(id)!).filter(Boolean).filter((n, i, a) => i < a.length - 1 || n.children);
  let path: Node[] = [...pinned];
  let tIn = 0, tOut = 0;

  const svg = el('svg', { viewBox: `${-OUTER} ${-OUTER} ${OUTER * 2} ${OUTER * 2}`, class: 'rm-svg', role: 'presentation' });
  const rings = el('g', { class: 'rm-rings' });
  const center = el('a', { class: 'rm-center', href: root.href, role: 'menuitem' });
  center.append(el('circle', { r: R0 }));
  const cText = el('text', { class: 'rm-center-label', 'text-anchor': 'middle' });
  center.append(cText);
  svg.append(rings, center);
  host.append(svg);

  const layout = (): Arc[][] => {
    const out: Arc[][] = [];
    const first = root.children ?? [];
    const step = 360 / first.length;
    out.push(first.map((node, i) => ({ node, level: 0, a0: -90 - step / 2 + i * step, a1: -90 + step / 2 + i * step })));
    for (let l = 0; l < path.length && l < WIDTH.length - 1; l++) {
      const parent = out[l].find((a) => a.node === path[l]);
      const kids = path[l].children;
      if (!parent || !kids?.length) break;
      const mid = (parent.a0 + parent.a1) / 2;
      const span = Math.min(340, Math.max(parent.a1 - parent.a0, kids.length * MIN_SPAN[l + 1]));
      const s = span / kids.length;
      out.push(kids.map((node, i) => ({ node, level: l + 1, a0: mid - span / 2 + i * s, a1: mid - span / 2 + (i + 1) * s })));
    }
    return out;
  };

  const label = (g: SVGGElement, a: Arc) => {
    const r0 = rIn(a.level), r1 = rOut(a.level), rm = (r0 + r1) / 2;
    const mid = (a.a0 + a.a1) / 2;
    const t = el('text', { class: 'rm-label', 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': FONT });
    if (a.level === 0) {
      const [x, y] = pt(rm, mid);
      const ls = lines(a.node.label, 13);
      ls.forEach((l, i) => { const s = el('tspan', { x: f(x), y: f(y + (i - (ls.length - 1) / 2) * FONT * 1.2) }); s.textContent = l; t.append(s); });
    } else {
      // testo lungo il raggio, girato per restare leggibile anche a sinistra
      const flip = Math.cos(rad(mid)) < 0;
      const fs = a.level >= 2 ? FONT - 1.5 : FONT;
      t.setAttribute('font-size', String(fs));
      const ls = lines(a.node.label, Math.floor((r1 - r0 - 8) / (fs * 0.6)), 3);
      t.setAttribute('transform', `rotate(${f(mid + (flip ? 180 : 0))}) translate(${f(flip ? -rm : rm)},0)`);
      ls.forEach((l, i) => { const s = el('tspan', { x: 0, y: f((i - (ls.length - 1) / 2) * fs * 1.15) }); s.textContent = l; t.append(s); });
    }
    g.append(t);
  };

  const setCenter = () => {
    const n = path[path.length - 1] ?? root;
    center.setAttribute('href', n.href);
    center.setAttribute('aria-label', `${ui.open}: ${n.label}`);
    cText.replaceChildren();
    const ls = lines(n.label, 11);
    ls.forEach((l, i) => { const s = el('tspan', { x: 0, y: f((i - ls.length / 2) * FONT * 1.2 + FONT * 0.2) }); s.textContent = l; cText.append(s); });
    const go = el('tspan', { x: 0, y: f(ls.length / 2 * FONT * 1.2 + FONT * 0.9), class: 'rm-go' });
    go.textContent = path.length ? ui.go : ui.home;
    cText.append(go);
  };

  let shown: string[] = [];
  const render = (focusId?: string) => {
    const lay = layout();
    const sig = lay.map((r) => r.map((a) => a.node.id).join(','));
    // ricrea solo gli anelli che cambiano; gli altri restano e cambiano solo stato
    let keep = 0;
    while (keep < sig.length && keep < shown.length && sig[keep] === shown[keep]) keep++;
    [...rings.children].slice(keep).forEach((g) => {
      if (reduceMotion()) g.remove();
      else { g.classList.add('rm-leave'); setTimeout(() => g.remove(), 220); g.removeAttribute('data-level'); }
    });
    lay.slice(keep).forEach((ring, k) => {
      const l = keep + k;
      const g = el('g', { class: 'rm-ring rm-enter', 'data-level': l, role: l === 0 ? 'menubar' : 'menu', 'aria-label': l === 0 ? ui.menu : path[l - 1]?.label ?? '' });
      ring.forEach((a) => {
        const n = a.node;
        const link = el('a', { href: n.href, class: 'rm-item', role: 'menuitem', 'data-id': n.id, 'data-level': l });
        if (n.children) { link.setAttribute('aria-haspopup', 'true'); link.setAttribute('aria-expanded', 'false'); }
        const title = el('title'); title.textContent = n.label + (n.children ? ` (${n.children.length})` : '');
        link.append(title, el('path', { d: sector(rIn(l), rOut(l), a.a0, a.a1), class: 'rm-arc' }));
        label(link as unknown as SVGGElement, a);
        g.append(link);
      });
      rings.append(g);
      requestAnimationFrame(() => requestAnimationFrame(() => g.classList.remove('rm-enter')));
    });
    shown = sig;
    // stato: percorso attivo, rami attenuati, pagina corrente
    rings.querySelectorAll<SVGAElement>('.rm-item').forEach((a) => {
      const l = +a.dataset.level!, id = a.dataset.id!;
      const onPath = path[l]?.id === id;
      a.classList.toggle('on', onPath);
      a.classList.toggle('dim', !!path[l] && !onPath);
      a.classList.toggle('current', currentSet.has(id));
      if (a.hasAttribute('aria-expanded')) a.setAttribute('aria-expanded', String(onPath && !!byId.get(id)?.children));
      if (currentSet.has(id) && current[current.length - 1] === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    setCenter();
    if (focusId) (rings.querySelector(`.rm-item[data-id="${focusId}"]`) as SVGAElement | null)?.focus();
  };

  const choose = (l: number, n: Node, pin = false, focusChild = false) => {
    path = [...path.slice(0, l), n];
    if (!n.children) path = path.slice(0, l);
    if (pin) pinned = [...path];
    render(focusChild && n.children ? n.children[0].id : undefined);
  };

  const itemOf = (e: Event) => (e.target as Element).closest<SVGAElement>('.rm-item');

  rings.addEventListener('pointerover', (e) => {
    const a = itemOf(e); if (!a || (e as PointerEvent).pointerType === 'touch') return;
    clearTimeout(tOut); clearTimeout(tIn);
    const l = +a.dataset.level!, n = byId.get(a.dataset.id!)!;
    if (!n.children) return;
    tIn = window.setTimeout(() => { if (path[l] !== n) choose(l, n); }, HOVER_IN);
  });
  svg.addEventListener('pointerleave', () => {
    clearTimeout(tIn);
    tOut = window.setTimeout(() => { path = [...pinned]; render(); }, HOVER_OUT);
  });
  svg.addEventListener('pointerenter', () => clearTimeout(tOut));

  rings.addEventListener('click', (e) => {
    const a = itemOf(e); if (!a) return;
    const l = +a.dataset.level!, n = byId.get(a.dataset.id!)!;
    // primo clic su una voce con figli: apre il livello; secondo clic: va alla pagina
    if (n.children && pinned[l] !== n) { e.preventDefault(); choose(l, n, true); }
  });

  rings.addEventListener('keydown', (e) => {
    const a = itemOf(e); if (!a) return;
    const l = +a.dataset.level!, n = byId.get(a.dataset.id!)!;
    const sibs = [...rings.querySelectorAll<SVGAElement>(`.rm-ring[data-level="${l}"] .rm-item`)];
    const i = sibs.indexOf(a);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      sibs[(i + (e.key === 'ArrowRight' ? 1 : -1) + sibs.length) % sibs.length].focus();
    } else if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') && n.children && path[l] !== n) {
      e.preventDefault(); choose(l, n, true, true);
    } else if (e.key === 'ArrowDown' && n.children) {
      e.preventDefault(); (rings.querySelector(`.rm-item[data-id="${n.children[0].id}"]`) as SVGAElement | null)?.focus();
    } else if (e.key === 'Escape') {
      // Esc chiude sempre l'anello più esterno aperto
      e.preventDefault(); e.stopPropagation();
      if (path.length) { const was = path[path.length - 1]; path = path.slice(0, -1); pinned = [...path]; render(was.id); }
      else onEscapeRoot();
    } else if (e.key === 'ArrowUp') {
      // torna al nodo genitore e chiude gli anelli più esterni
      e.preventDefault();
      if (l > 0) { const parent = path[l - 1]; path = path.slice(0, l); pinned = [...path]; render(parent.id); }
    }
  });

  render();
  return {
    reset() { path = [...pinned]; render(); },
    focusFirst() { const on = [...rings.querySelectorAll<SVGAElement>('.rm-item.on')]; (on[on.length - 1] ?? rings.querySelector<SVGAElement>('.rm-item'))?.focus(); },
    /** Esc dal dialogo: chiude un livello; restituisce false se non c'era niente da chiudere */
    back() { if (!path.length) return false; const was = path[path.length - 1]; path = path.slice(0, -1); pinned = [...path]; render(was.id); return true; },
  };
}

/* ───────────── Livelli (telefono / touch) ───────────── */
function drill(host: HTMLElement, root: Node, current: string[], ui: Record<string, string>) {
  const byId = new Map<string, Node>(), parentOf = new Map<string, Node>();
  const walk = (n: Node) => { byId.set(n.id, n); n.children?.forEach((c) => { parentOf.set(c.id, n); walk(c); }); };
  walk(root);
  const cur = current[current.length - 1];
  // si apre sul livello che contiene la pagina corrente
  let at: Node = (cur && parentOf.get(cur)) || root;
  if (cur && byId.get(cur)?.children) at = byId.get(cur)!;

  const crumbs = (n: Node) => { const out: Node[] = []; let x: Node | undefined = n; while (x) { out.unshift(x); x = parentOf.get(x.id); } return out; };

  const render = (focus?: 'first' | string) => {
    const box = document.createElement('div');
    box.className = 'rd-panel' + (reduceMotion() ? '' : ' rd-enter');
    const head = document.createElement('div');
    head.className = 'rd-head';
    if (at !== root) {
      const back = document.createElement('button');
      back.type = 'button'; back.className = 'rd-back'; back.textContent = `‹ ${ui.back}`;
      back.addEventListener('click', () => { const was = at; at = parentOf.get(at.id) ?? root; render(was.id); });
      head.append(back);
    }
    const trail = document.createElement('p');
    trail.className = 'rd-trail meta';
    trail.textContent = crumbs(at).map((n) => n.label).join(' › ');
    head.append(trail);
    box.append(head);

    const title = document.createElement('a');
    title.className = 'rd-title'; title.href = at.href;
    title.textContent = at === root ? ui.home : `${at.label} →`;
    if (current[current.length - 1] === at.id || (at === root && !current.length)) title.setAttribute('aria-current', 'page');
    box.append(title);

    const ul = document.createElement('ul');
    ul.className = 'rd-list'; ul.setAttribute('role', 'menu'); ul.setAttribute('aria-label', at.label);
    (at.children ?? []).forEach((n) => {
      const li = document.createElement('li'); li.setAttribute('role', 'none');
      const a = document.createElement('a');
      a.href = n.href; a.setAttribute('role', 'menuitem'); a.dataset.id = n.id;
      a.innerHTML = `${n.note ? `<span class="meta">${n.note}</span> ` : ''}<span></span>`;
      (a.lastChild as HTMLElement).textContent = n.label;
      if (current.includes(n.id)) a.classList.add('on');
      if (current[current.length - 1] === n.id) a.setAttribute('aria-current', 'page');
      li.append(a);
      if (n.children) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'rd-open'; b.dataset.id = n.id;
        b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', `${ui.open}: ${n.label}`);
        b.textContent = '›';
        b.addEventListener('click', () => { at = n; render('first'); });
        li.append(b);
      }
      ul.append(li);
    });
    box.append(ul);
    host.replaceChildren(box);
    requestAnimationFrame(() => box.classList.remove('rd-enter'));
    if (focus === 'first') (box.querySelector('.rd-list a') as HTMLElement | null)?.focus();
    else if (focus) (box.querySelector(`.rd-open[data-id="${focus}"]`) as HTMLElement | null)?.focus();
  };

  host.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && at !== root) { e.preventDefault(); e.stopPropagation(); const was = at; at = parentOf.get(at.id) ?? root; render(was.id); }
  });
  render();
  return { back() { if (at === root) return false; const was = at; at = parentOf.get(at.id) ?? root; render(was.id); return true; }, focusFirst() { (host.querySelector('.rd-list a') as HTMLElement | null)?.focus(); } };
}

/* ───────────── Avvio ───────────── */
export function initRadialMenus() {
  const wide = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  document.querySelectorAll<HTMLElement>('[data-rmenu]').forEach((box) => {
    const data = JSON.parse(box.querySelector('script[type="application/json"]')!.textContent || '{}');
    const { tree, current, ui } = data as { tree: Node; current: string[]; ui: Record<string, string> };
    const dialog = box.closest('dialog');
    const radHost = box.querySelector<HTMLElement>('.rm-radial')!;
    const drillHost = box.querySelector<HTMLElement>('.rm-drill')!;
    box.querySelector('.rm-fallback')?.remove();
    let api: { back(): boolean; focusFirst(): void } | null = null;
    const mount = () => {
      radHost.replaceChildren(); drillHost.replaceChildren();
      box.dataset.view = wide.matches ? 'radial' : 'drill';
      api = wide.matches
        ? radial(radHost, tree, current, ui, () => dialog?.close())
        : drill(drillHost, tree, current, ui);
    };
    mount();
    wide.addEventListener('change', mount);
    if (dialog) {
      // Esc nel dialogo: prima chiude un livello, poi il menù
      dialog.addEventListener('cancel', (e) => { if (api?.back()) e.preventDefault(); });
      dialog.addEventListener('close', () => { document.body.classList.remove('menu-open'); document.querySelectorAll('[data-rmenu-open]').forEach((b) => b.setAttribute('aria-expanded', 'false')); mount(); });
      document.querySelectorAll<HTMLButtonElement>('[data-rmenu-open]').forEach((b) => b.addEventListener('click', () => {
        dialog.showModal(); b.setAttribute('aria-expanded', 'true'); document.body.classList.add('menu-open');
        requestAnimationFrame(() => api?.focusFirst());
      }));
      dialog.querySelector('[data-rmenu-close]')?.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    }
  });
}
