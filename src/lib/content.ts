import { getCollection } from 'astro:content';
import { ACTIVE_LOCALES } from '../i18n';

export const langPaths = () => ACTIVE_LOCALES.map((lang) => ({ params: { lang }, props: { lang } }));

const yearNum = (y: number | string) => (typeof y === 'number' ? y : parseInt(String(y).slice(-4)) || 0);

/** Opere ordinate: prima `order`, poi anno decrescente. */
export async function getWorks({ archive = false }: { archive?: boolean } = {}) {
  const all = await getCollection('works');
  return all
    .filter((w) => w.data.archive === archive)
    .sort((a, b) => a.data.order - b.data.order || yearNum(b.data.year) - yearNum(a.data.year) || b.id.localeCompare(a.id));
}
