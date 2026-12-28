/**
 * Albero unico della navigazione: lo usano il menù concentrico ad anelli (computer)
 * e il menù a livelli (telefono). Ogni nodo: id, label, href, children.
 * Profondità: sezioni → gruppi → discipline → sottosezioni / archivio.
 */
import type { CollectionEntry } from 'astro:content';
import { PROJECT_DISCIPLINES as DISCIPLINES, GROUPS } from '../data/disciplines';
import { href, tr, ui, type Locale } from '../i18n';

export interface NavNode {
  id: string;
  label: string;
  href: string;
  /** numero o conteggio mostrato accanto all'etichetta (facoltativo) */
  note?: string;
  children?: NavNode[];
}

export function buildNav(lang: Locale, works: CollectionEntry<'works'>[], homeLabel: string): NavNode {
  const groups: NavNode[] = GROUPS.map((g) => ({
    id: `g-${g.id}`,
    label: tr(g.label, lang),
    href: href(lang, 'works'),
    children: DISCIPLINES.filter((d) => d.group === g.id).map((d) => {
      const list = works.filter((w) => w.data.discipline === d.id);
      const archived = list.filter((w) => w.data.archive).length;
      const subs = d.subsections
        .map((s) => ({ s, n: list.filter((w) => w.data.subsection === s.id && !w.data.archive).length }))
        .filter((x) => x.n > 0);
      const base = href(lang, `works/${d.id}`);
      const kids: NavNode[] = [];
      if (subs.length > 1) subs.forEach(({ s, n }) => kids.push({ id: `s-${d.id}-${s.id}`, label: tr(s.label, lang), href: `${base}#${s.id}`, note: String(n) }));
      if (archived > 0) kids.push({ id: `a-${d.id}`, label: ui('archive', lang), href: `${base}#archive`, note: String(archived) });
      return {
        id: `d-${d.id}`,
        label: tr(d.label, lang),
        href: base,
        note: String(DISCIPLINES.findIndex((x) => x.id === d.id) + 1).padStart(2, '0'),
        children: kids.length ? kids : undefined,
      };
    }),
  }));

  return {
    id: 'home',
    label: homeLabel,
    href: href(lang),
    children: [
      { id: 'works', label: ui('works', lang), href: href(lang, 'works'), children: groups },
      { id: 'radio', label: ui('radio', lang), href: href(lang, 'radio') },
      {
        id: 'research', label: ui('research', lang), href: href(lang, 'research'),
        children: [
          { id: 'research-index', label: lang === 'it' ? 'Panoramica' : 'Overview', href: href(lang, 'research') },
          { id: 'furniture', label: ui('furniture', lang), href: href(lang, 'research/furniture') },
          { id: 'japan', label: ui('japan', lang), href: href(lang, 'research/japan') },
        ],
      },
      { id: 'archive', label: ui('archive', lang), href: href(lang, 'archive') },
      {
        id: 'about', label: ui('about', lang), href: href(lang, 'about'),
        children: [
          { id: 'about-index', label: lang === 'it' ? 'Bio e poetica' : 'Bio and statement', href: href(lang, 'about') },
          { id: 'recognitions', label: ui('recognitions', lang), href: href(lang, 'recognitions') },
          { id: 'contact', label: ui('contact', lang), href: href(lang, 'contact') },
        ],
      },
    ],
  };
}

/** Percorso di id dalla radice al nodo della pagina corrente (per evidenziarlo all'apertura). */
export function currentPath(lang: Locale, p: { section?: string; discipline?: string; sub?: string; page?: string }): string[] {
  const { section, discipline, sub, page } = p;
  if (!section) return [];
  if (section === 'works') {
    if (!discipline) return ['works'];
    const d = DISCIPLINES.find((x) => x.id === discipline);
    if (!d) return ['works'];
    const path = ['works', `g-${d.group}`, `d-${d.id}`];
    if (sub) path.push(`s-${d.id}-${sub}`);
    return path;
  }
  if (section === 'research') return page === 'furniture' || page === 'japan' ? ['research', page] : ['research', 'research-index'];
  if (section === 'about') return page === 'recognitions' || page === 'contact' ? ['about', page] : ['about', 'about-index'];
  return [section];
}
