/** Anni coperti da un progetto: 2024 → [2024]; "2023–2025" → [2023, 2024, 2025]. */
export function yearsOf(y: number | string | undefined): number[] {
  if (y === undefined || y === null) return [];
  if (typeof y === 'number') return [y];
  const n = (String(y).match(/\d{4}/g) ?? []).map(Number);
  if (n.length === 0) return [];
  if (n.length === 1) return n;
  const out: number[] = [];
  for (let k = Math.min(...n); k <= Math.max(...n); k++) out.push(k);
  return out;
}
export const yearsAttr = (y: number | string | undefined) => yearsOf(y).join(' ');
