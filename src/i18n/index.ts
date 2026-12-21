/**
 * Lingue. Per attivare spagnolo e portoghese aggiungi 'es' e 'pt' a ACTIVE_LOCALES:
 * le pagine verranno generate, e i testi mancanti ricadranno su inglese → italiano.
 */
export const ALL_LOCALES = ['it', 'en', 'es', 'pt'] as const;
export type Locale = (typeof ALL_LOCALES)[number];
export const ACTIVE_LOCALES: Locale[] = ['it', 'en'];
export const DEFAULT_LOCALE: Locale = 'it';

export const LOCALE_NAMES: Record<Locale, string> = { it: 'IT', en: 'EN', es: 'ES', pt: 'PT' };

type T = { it: string; en?: string; es?: string; pt?: string };

/** Sceglie la traduzione con fallback: lingua richiesta → inglese → italiano. */
export function tr(v: T | undefined, lang: Locale): string {
  if (!v) return '';
  return v[lang] ?? v.en ?? v.it;
}

/** true se il testo non esiste nella lingua richiesta (per segnalare il fallback). */
export const isFallback = (v: T | undefined, lang: Locale) => !!v && !v[lang];

/** Prefisso del sito (es. "/Portfolio-Art/" su GitHub Pages, "/" su un dominio proprio). */
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
/** Percorso di un file in /public (immagini, PDF): aggiunge il prefisso se il percorso inizia con "/". */
export const asset = (p = '') => (p.startsWith('/') && !p.startsWith('//') ? BASE + p.slice(1) : p);
export const href = (lang: Locale, path = '') => `${BASE}${lang}/${path.replace(/^\/|\/$/g, '')}${path ? '/' : ''}`;

const UI = {
  works: { it: 'Progetti', en: 'Projects', es: 'Proyectos', pt: 'Projetos' },
  research: { it: 'Ricerca', en: 'Research', es: 'Investigación', pt: 'Pesquisa' },
  archive: { it: 'Archivio', en: 'Archive', es: 'Archivo', pt: 'Arquivo' },
  about: { it: 'Chi sono', en: 'About', es: 'Sobre mí', pt: 'Sobre' },
  recognitions: { it: 'Riconoscimenti', en: 'Recognitions', es: 'Reconocimientos', pt: 'Reconhecimentos' },
  contact: { it: 'Contatti', en: 'Contact', es: 'Contacto', pt: 'Contato' },
  portfolioPdf: { it: 'Portfolio in PDF', en: 'Portfolio PDF', es: 'Portfolio PDF', pt: 'Portfólio PDF' },
  all: { it: 'Tutto', en: 'All', es: 'Todo', pt: 'Tudo' },
  year: { it: 'Anno', en: 'Year', es: 'Año', pt: 'Ano' },
  medium: { it: 'Tecnica', en: 'Medium', es: 'Técnica', pt: 'Técnica' },
  materials: { it: 'Materiali e strumenti', en: 'Materials & tools', es: 'Materiales', pt: 'Materiais' },
  dimensions: { it: 'Dimensioni / durata', en: 'Dimensions / duration', es: 'Dimensiones', pt: 'Dimensões' },
  place: { it: 'Luogo', en: 'Place', es: 'Lugar', pt: 'Local' },
  event: { it: 'Evento', en: 'Event', es: 'Evento', pt: 'Evento' },
  credits: { it: 'Crediti', en: 'Credits', es: 'Créditos', pt: 'Créditos' },
  context: { it: 'Contesto', en: 'Context', es: 'Contexto', pt: 'Contexto' },
  personal: { it: 'Lavoro personale', en: 'Personal work', es: 'Obra personal', pt: 'Trabalho pessoal' },
  'rumore-b': { it: 'con rumore b', en: 'with rumore b', es: 'con rumore b', pt: 'com rumore b' },
  completed: { it: 'Concluso', en: 'Completed', es: 'Concluido', pt: 'Concluído' },
  ongoing: { it: 'In corso', en: 'Ongoing', es: 'En curso', pt: 'Em curso' },
  'in-competition': { it: 'In concorso', en: 'In competition', es: 'En concurso', pt: 'Em concurso' },
  concept: { it: 'Concetto', en: 'Concept', es: 'Concepto', pt: 'Conceito' },
  process: { it: 'Processo', en: 'Process', es: 'Proceso', pt: 'Processo' },
  code: { it: 'Codice', en: 'Code', es: 'Código', pt: 'Código' },
  sourceCode: { it: 'Codice sorgente', en: 'Source code', es: 'Código fuente', pt: 'Código-fonte' },
  liveDemo: { it: 'Prova online', en: 'Live demo', es: 'Demo', pt: 'Demo' },
  status: { it: 'Stato', en: 'Status', es: 'Estado', pt: 'Estado' },
  back: { it: '← Indietro', en: '← Back', es: '← Volver', pt: '← Voltar' },
  emptySection: {
    it: 'Sezione in preparazione.',
    en: 'Section in progress.',
    es: 'Sección en preparación.',
    pt: 'Seção em preparação.',
  },
  placeholder: { it: 'Scheda di esempio', en: 'Sample entry', es: 'Ficha de ejemplo', pt: 'Ficha de exemplo' },
  fallbackNote: {
    it: 'Testo non ancora tradotto',
    en: 'Not yet translated — shown in original language',
    es: 'Texto aún no traducido',
    pt: 'Texto ainda não traduzido',
  },
  typology: { it: 'Tipologia', en: 'Typology', es: 'Tipología', pt: 'Tipologia' },
  material: { it: 'Materiale', en: 'Material', es: 'Material', pt: 'Material' },
  japanFocus: { it: 'Rotta per il Giappone', en: 'Japan focus', es: 'Enfoque Japón', pt: 'Foco Japão' },
  furniture: { it: 'Arredo e interni', en: 'Furniture and interior design' },
  japan: { it: 'Giappone 2027', en: 'Japan 2027' },
  log: { it: 'Diario di prototipi e prove', en: 'Prototype & test log', es: 'Registro de prototipos', pt: 'Registro de protótipos' },
  projects: { it: 'Progetti in sviluppo', en: 'Projects in development', es: 'Proyectos en desarrollo', pt: 'Projetos em desenvolvimento' },
  openCall: { it: 'Cerco', en: 'Looking for', es: 'Busco', pt: 'Procuro' },
  reset: { it: 'Azzera filtri', en: 'Clear filters', es: 'Borrar filtros', pt: 'Limpar filtros' },
  results: { it: 'risultati', en: 'results', es: 'resultados', pt: 'resultados' },
  sources: { it: 'Riferimenti', en: 'References', es: 'Referencias', pt: 'Referências' },
  selected: { it: 'Selezione', en: 'Selected works', es: 'Selección', pt: 'Seleção' },
  geotag: { it: 'Luogo (geotag)', en: 'Place (geotag)', es: 'Lugar', pt: 'Local' },
  period: { it: 'Periodo', en: 'Period', es: 'Periodo', pt: 'Período' },
  printPick: { it: 'Selezione per la stampa', en: 'Selected for print', es: 'Selección para imprimir', pt: 'Seleção para impressão' },
  mockups: { it: 'Installazione della stampa', en: 'Print installation', es: 'Instalación de la impresión', pt: 'Instalação da impressão' },
  originalPost: { it: 'Post originale', en: 'Original post', es: 'Post original', pt: 'Post original' },
  'mk-glass': { it: 'Dietro vetro', en: 'Behind glass' },
  'mk-plexi': { it: 'Dietro plexiglass', en: 'Behind plexiglass' },
  'mk-dibond': { it: 'Su dibond', en: 'On dibond' },
  'mk-canvas': { it: 'Su tela', en: 'On canvas' },
  'mk-unframed': { it: 'Senza cornice', en: 'Unframed' },
  'mk-other': { it: 'Altro', en: 'Other' },
  palette: { it: 'Tavolozza', en: 'Palette' },
  journeysMap: { it: 'Mappa dei viaggi', en: 'Map of journeys' },
  journeys: { it: 'Viaggi e ricerche fotografiche', en: 'Photographic journeys and research' },
  otherArchive: { it: 'Altri lavori in archivio', en: 'Other archived work' },
  noPlace: { it: 'Senza luogo', en: 'No location' },
  photos: { it: 'fotografie', en: 'photographs' },
  bio: { it: 'Biografia', en: 'Bio' },
  statement: { it: 'Dichiarazione d\'artista', en: 'Artist statement' },
  researchStatement: { it: 'Dichiarazione di ricerca', en: 'Research statement' },
  profiles: { it: 'Profili', en: 'Profiles' },
  email: { it: 'Posta elettronica', en: 'Email' },
  radio: { it: 'Radio', en: 'Radio' },
  episodes: { it: 'Puntate', en: 'Episodes' },
  liveSets: { it: 'Set dal vivo', en: 'Live sets' },
  listen: { it: 'Ascolta', en: 'Listen' },
  listenSet: { it: 'Ascolta la serata', en: 'Play the night' },
  onSoundcloud: { it: 'Ascolta su SoundCloud', en: 'Listen on SoundCloud' },
  inSpace: { it: 'Nello spazio', en: 'In space' },
  view: { it: 'Apri l\'immagine', en: 'Open image' },
  close: { it: 'Chiudi', en: 'Close' },
  prev: { it: 'Precedente', en: 'Previous' },
  next: { it: 'Successiva', en: 'Next' },
  downloads: { it: 'Scarica', en: 'Download' },
  video: { it: 'Video', en: 'Video' },
  forthcoming: { it: 'In uscita', en: 'Forthcoming', es: 'De próxima publicación', pt: 'A publicar' },
  archived: { it: 'In archivio', en: 'In the archive', es: 'En el archivo', pt: 'No arquivo' },
  allRights: { it: 'Opere © tutti i diritti riservati · Codice con licenza MIT', en: 'Works © all rights reserved · Code under MIT licence' },
} as const;

export type UIKey = keyof typeof UI;
export const ui = (key: UIKey, lang: Locale) => tr(UI[key] as T, lang);
