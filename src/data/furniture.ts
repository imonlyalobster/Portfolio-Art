/**
 * Furniture & Interior Design — due assi incrociati (dalla bacheca Figma "Furniture (ref.)").
 * Tipologia = cosa è l'oggetto/spazio. Materiale = di cosa è fatto.
 */
export const TYPOLOGIES = ['cheapest', 'lights', 'hooks', 'spaces', 'upcycle'] as const;
export const MATERIALS = ['liquid-metal', 'milled-metal', 'stones', 'concrete', 'glass-block', 'wood'] as const;

export const TYPOLOGY_LABELS: Record<(typeof TYPOLOGIES)[number], { it: string; en: string }> = {
  cheapest: { it: 'Cheapest Solutions (mattoni ecc.)', en: 'Cheapest Solutions (bricks etc.)' },
  lights: { it: 'Lights', en: 'Lights' },
  hooks: { it: 'Hooks', en: 'Hooks' },
  spaces: { it: 'Spaces', en: 'Spaces' },
  upcycle: { it: 'Upcycle Vintage Furniture', en: 'Upcycle Vintage Furniture' },
};

export const MATERIAL_LABELS: Record<(typeof MATERIALS)[number], { it: string; en: string }> = {
  'liquid-metal': { it: 'Liquid Metal (fuso)', en: 'Liquid Metal (molten)' },
  'milled-metal': { it: 'Milled Metal (lamiere e profili)', en: 'Milled Metal (sheets & strips)' },
  stones: { it: 'Stones / Rocks', en: 'Stones / Rocks' },
  concrete: { it: 'Concrete', en: 'Concrete' },
  'glass-block': { it: 'Glass-block (vetrocemento)', en: 'Glass-block' },
  wood: { it: 'Wood', en: 'Wood' },
};

/** Materiali del focus Giappone */
export const JAPAN_FOCUS = ['liquid-metal', 'milled-metal', 'concrete'] as const;
