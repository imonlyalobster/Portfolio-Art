/**
 * Ordine e struttura delle discipline.
 * L'ordine dell'array è l'ordine nel sito: dallo spazio e dal vivo verso la carta e l'archivio.
 * Furniture & Interior Design NON è qui: vive in Ricerca finché non ci sono opere realizzate.
 */
type L = { it: string; en: string; es?: string; pt?: string };

export interface Discipline {
  id: string;
  label: L;
  intro: L;
  subsections: { id: string; label: L }[];
}

export const DISCIPLINES = [
  {
    id: 'arts',
    label: { it: 'Arts', en: 'Arts' },
    intro: {
      it: 'Performance, installazioni, sculture e oggetti: lavori nello spazio, da solo e con rumore b.',
      en: 'Performances, installations, sculptures and objects: work in space, solo and with rumore b.',
    },
    subsections: [
      { id: 'performances', label: { it: 'Performances', en: 'Performances' } },
      { id: 'street-parade', label: { it: 'Street Parade', en: 'Street Parade' } },
      { id: 'installations', label: { it: 'Installations', en: 'Installations' } },
      { id: 'sculptures-objects', label: { it: 'Sculptures & Objects', en: 'Sculptures & Objects' } },
      { id: 'residencies', label: { it: 'Residencies', en: 'Residencies' } },
    ],
  },
  {
    id: 'digital',
    label: { it: 'Digital Works', en: 'Digital Works' },
    intro: {
      it: 'Codice, luce e suono: sistemi generativi, light design e progetti sandbox.',
      en: 'Code, light and sound: generative systems, light design and sandbox projects.',
    },
    subsections: [
      { id: 'coding-light', label: { it: 'Coding & Light Design', en: 'Coding & Light Design' } },
      { id: 'sandbox', label: { it: 'Sandbox projects', en: 'Sandbox projects' } },
    ],
  },
  {
    id: 'contests',
    label: { it: 'Contests', en: 'Contests' },
    intro: {
      it: 'Concorsi di design e fabbricazione.',
      en: 'Design and fabrication competitions.',
    },
    subsections: [],
  },
  {
    id: 'workshops',
    label: { it: 'Workshops', en: 'Workshops' },
    intro: {
      it: 'Condividere il sapere e costruire insieme.',
      en: 'Sharing knowledge and building together.',
    },
    subsections: [
      { id: 'knowledge-sharing', label: { it: 'Knowledge sharing', en: 'Knowledge sharing' } },
      { id: 'build-up', label: { it: 'Build-up', en: 'Build-up' } },
    ],
  },
  {
    id: 'paintings',
    label: { it: 'Paintings', en: 'Paintings' },
    intro: { it: 'Pittura e disegno.', en: 'Painting and drawing.' },
    subsections: [],
  },
  {
    id: 'editorials',
    label: { it: 'Editorials & Zines', en: 'Editorials & Zines' },
    intro: { it: 'Fanzine, pubblicazioni e progetti editoriali.', en: 'Zines, publications and editorial projects.' },
    subsections: [],
  },
  {
    id: 'photography',
    label: { it: 'Photography', en: 'Photography' },
    intro: {
      it: 'Viaggi e ricerche: ogni serie nasce da un luogo. Da ognuna una sola fotografia diventa stampa, pensata con il suo supporto.',
      en: 'Journeys and research: each series starts from a place. From each, a single photograph becomes a print, designed with its own mount.',
    },
    subsections: [
      { id: 'journeys', label: { it: 'Viaggi e ricerche', en: 'Journeys & research' } },
      { id: 'prints', label: { it: 'Prints', en: 'Prints' } },
    ],
  },
] as const satisfies readonly Discipline[];

export const DISCIPLINE_IDS = DISCIPLINES.map((d) => d.id) as [
  (typeof DISCIPLINES)[number]['id'],
  ...(typeof DISCIPLINES)[number]['id'][],
];

export const getDiscipline = (id: string) => DISCIPLINES.find((d) => d.id === id) as Discipline | undefined;
