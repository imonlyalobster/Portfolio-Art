/**
 * Ordine e struttura delle discipline dei Progetti.
 * L'ordine dell'array è l'ordine nel sito. Ogni etichetta ha la sua versione per lingua:
 * in italiano solo parole italiane, in inglese solo inglesi.
 * - Arredo e interni NON è qui: vive in Ricerca finché non ci sono opere realizzate.
 * - Fotografia ha inProjects: false → non compare nei Progetti, vive nell'Archivio (con la mappa dei viaggi).
 */
type L = { it: string; en: string; es?: string; pt?: string };

export interface Discipline {
  id: string;
  label: L;
  intro: L;
  subsections: { id: string; label: L }[];
  inProjects?: boolean;
  group: string;
  /** Progetto la cui copertina rappresenta la sezione nella pagina Progetti. */
  coverWork?: string;
  /** Immagine fissa per la tessera della sezione (es. il logo di un collettivo). */
  coverImage?: { src: string; alt?: L };
}

export const DISCIPLINES = [
  {
    id: 'installations',
    group: 'space',
    label: { it: 'Installazioni', en: 'Installations' },
    intro: {
      it: 'Lavori nello spazio: impianti sonori costruiti con rumore b, installazioni ambientali, sculture e oggetti.',
      en: 'Work in space: sound systems built with rumore b, environmental installations, sculptures and objects.',
    },
    subsections: [
      { id: 'sound-system', label: { it: 'Impianti sonori', en: 'Sound systems' } },
      { id: 'environmental', label: { it: 'Installazioni ambientali', en: 'Environmental installations' } },
      { id: 'sculptures-objects', label: { it: 'Sculture e oggetti', en: 'Sculptures and objects' } },
      { id: 'residencies', label: { it: 'Residenze', en: 'Residencies' } },
    ],
  },
  {
    id: 'performances',
    group: 'space',
    label: { it: 'Performance', en: 'Performances' },
    intro: {
      it: 'Azioni dal vivo in cui suono, luce, parola e immagine si intrecciano. Il primo esperimento è Cronotropismo, nato per il Festival delle Caose.',
      en: 'Live actions where sound, light, words and images interweave. The first experiment is Cronotropismo, made for the Festival delle Caose.',
    },
    subsections: [],
  },
  {
    id: 'contests',
    group: 'space',
    label: { it: 'Concorsi', en: 'Contests' },
    intro: { it: 'Concorsi di progettazione e fabbricazione.', en: 'Design and fabrication competitions.' },
    subsections: [],
  },
  {
    id: 'digital',
    group: 'code',
    label: { it: 'Opere digitali', en: 'Digital works' },
    intro: {
      it: 'Codice, luce e suono: sistemi generativi, disegno digitale e sperimentazioni.',
      en: 'Code, light and sound: generative systems, digital drawing and experiments.',
    },
    subsections: [
      { id: 'coding-light', label: { it: 'Codice e luce', en: 'Coding and light design' } },
      { id: 'sandbox', label: { it: 'Sperimentazioni', en: 'Sandbox' } },
    ],
  },
  {
    id: 'github-sites',
    group: 'code',
    label: { it: 'GitHub Sites', en: 'GitHub Sites' },
    intro: {
      it: 'Siti costruiti e pubblicati su GitHub Pages: strumenti personali che leggono dati veri e si aggiornano da soli.',
      en: 'Sites built and published on GitHub Pages: personal tools that read real data and update themselves.',
    },
    subsections: [],
  },
  {
    id: 'paintings',
    group: 'surface',
    coverWork: 'senza-titolo-03',
    label: { it: 'Pittura', en: 'Paintings' },
    intro: { it: 'Pittura e disegno.', en: 'Painting and drawing.' },
    subsections: [],
  },
  {
    id: 'editorials',
    group: 'surface',
    coverWork: 'oltre-alla-festa',
    label: { it: 'Editoria e fanzine', en: 'Editorials and zines' },
    intro: { it: 'Fanzine, pubblicazioni, manifesti e progetti grafici.', en: 'Zines, publications, posters and graphic projects.' },
    subsections: [],
  },
  {
    id: 'rumore-b',
    group: 'together',
    coverImage: { src: '/media/rumore-b/logo.png', alt: { it: 'Logo di rumore b', en: 'rumore b logo' } },
    label: { it: 'rumore b', en: 'rumore b' },
    intro: {
      it: 'Collettivo romagnolo nato senza saperlo una notte dell\'estate 2021, alle Cascate di Civorio, con un generatore e la voglia di stare insieme e in festa. Dal luglio 2022 ha una casa sui colli cesenati: un bar sociale dove si costruiscono impianti, si organizzano feste e si fa comunità, fuori dalle logiche di consumo della Riviera. Qui sotto, le serate organizzate dal collettivo, raccontate attraverso le loro locandine.',
      en: 'A collective from Romagna, born without knowing it one summer night in 2021 at the Civorio waterfalls, with a generator and the need to be together and celebrate. Since July 2022 it has had a home in the hills above Cesena: a social bar where sound systems are built, parties are organised and community is made, outside the consumer logic of the Riviera. Below, the nights the collective organises, told through their posters.',
    },
    subsections: [],
  },
  {
    id: 'assalto-sonoro',
    group: 'together',
    label: { it: 'Assalto Sonoro', en: 'Assalto Sonoro' },
    intro: {
      it: 'Corteo sonoro per le strade di Cesena con l\'impianto di rumore b: contro il riarmo, contro il fascismo, per la Palestina. Tre edizioni, dal 2025.',
      en: 'A street parade through Cesena with the rumore b sound system: against rearmament, against fascism, for Palestine. Three editions since 2025.',
    },
    subsections: [],
  },
  {
    id: 'workshops',
    group: 'together',
    coverWork: 'laboratori-magazzino-parallelo-2024',
    label: { it: 'Laboratori', en: 'Workshops' },
    intro: { it: 'Condividere il sapere e costruire insieme.', en: 'Sharing knowledge and building together.' },
    subsections: [
      { id: 'knowledge-sharing', label: { it: 'Condivisione dei saperi', en: 'Knowledge sharing' } },
      { id: 'build-up', label: { it: 'Costruzione', en: 'Build-up' } },
    ],
  },
  {
    id: 'photography',
    group: 'archive',
    inProjects: false,
    label: { it: 'Fotografia', en: 'Photography' },
    intro: {
      it: 'Viaggi e ricerche: ogni serie nasce da un luogo. Da ognuna una sola fotografia diventa stampa, pensata con il suo supporto.',
      en: 'Journeys and research: each series starts from a place. From each, a single photograph becomes a print, designed with its own mount.',
    },
    subsections: [
      { id: 'journeys', label: { it: 'Viaggi e ricerche', en: 'Journeys and research' } },
      { id: 'prints', label: { it: 'Stampe', en: 'Prints' } },
    ],
  },
] as const satisfies readonly Discipline[];

export const DISCIPLINE_IDS = DISCIPLINES.map((d) => d.id) as [
  (typeof DISCIPLINES)[number]['id'],
  ...(typeof DISCIPLINES)[number]['id'][],
];

/** Gruppi dei Progetti: danno una logica all'albero (dal lavoro nello spazio a quello condiviso). */
export const GROUPS = [
  { id: 'space', label: { it: 'Nello spazio', en: 'In space' } },
  { id: 'code', label: { it: 'Con il codice', en: 'With code' } },
  { id: 'surface', label: { it: 'Sulla superficie', en: 'On surfaces' } },
  { id: 'together', label: { it: 'Comunità', en: 'Community' } },
] as const;

/** Discipline mostrate nei Progetti (menu, indice, home). */
export const PROJECT_DISCIPLINES = DISCIPLINES.filter((d) => (d as Discipline).inProjects !== false);

export const getDiscipline = (id: string) => DISCIPLINES.find((d) => d.id === id) as Discipline | undefined;
