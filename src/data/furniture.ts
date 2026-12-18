/**
 * Furniture & Interior Design — due assi incrociati (dalla bacheca Figma "Furniture (ref.)").
 * Tipologia = cosa è l'oggetto/spazio. Materiale = di cosa è fatto.
 */
export const TYPOLOGIES = ['cheapest', 'lights', 'hooks', 'spaces', 'upcycle'] as const;
export const MATERIALS = ['liquid-metal', 'milled-metal', 'stones', 'concrete', 'glass-block', 'wood'] as const;

export const TYPOLOGY_LABELS: Record<(typeof TYPOLOGIES)[number], { it: string; en: string }> = {
  cheapest: { it: 'Soluzioni economiche (mattoni ecc.)', en: 'Cheapest solutions (bricks etc.)' },
  lights: { it: 'Luci', en: 'Lights' },
  hooks: { it: 'Ganci', en: 'Hooks' },
  spaces: { it: 'Spazi', en: 'Spaces' },
  upcycle: { it: 'Recupero di mobili d\'epoca', en: 'Upcycled vintage furniture' },
};

export const MATERIAL_LABELS: Record<(typeof MATERIALS)[number], { it: string; en: string }> = {
  'liquid-metal': { it: 'Metallo fuso', en: 'Liquid metal (molten)' },
  'milled-metal': { it: 'Metallo lavorato (lamiere e profili)', en: 'Milled metal (sheets and strips)' },
  stones: { it: 'Pietre e rocce', en: 'Stones and rocks' },
  concrete: { it: 'Cemento', en: 'Concrete' },
  'glass-block': { it: 'Vetrocemento', en: 'Glass block' },
  wood: { it: 'Legno', en: 'Wood' },
};

/** Materiali del focus Giappone */
export const JAPAN_FOCUS = ['liquid-metal', 'milled-metal', 'concrete'] as const;
