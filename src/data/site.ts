/** Dati generali del sito. */
export const SITE = {
  name: 'Mattia Piraccini',
  // Direzione visiva scelta: Rumore. (Le altre restano nel CSS come riferimento.)
  theme: 'rumore' as 'rumore' | 'lux' | 'cantiere',
  SHOW_THEME_SWITCHER: false,
  SHOW_DEVICE_PREVIEW: true, // pulsante "vista per dispositivo" nell'intestazione

  tagline: {
    it: 'Artista multidisciplinare. Spazio, luce, suono, materia.',
    en: 'Multidisciplinary artist. Space, light, sound, matter.',
  },

  email: 'piraccinimattia97@gmail.com',
  socials: [
    { label: 'Instagram · imoal_meta', url: 'https://www.instagram.com/imoal_meta/' },
    { label: 'Instagram · imonlyalobster.archivio', url: 'https://www.instagram.com/imonlyalobster.archivio/' },
    { label: 'rumore b', url: 'https://www.instagram.com/' }, // TODO: handle del collettivo
    { label: 'GitHub', url: 'https://github.com/imonlyalobster' },
  ],

  // Call to action della Ricerca
  openCall: [
    { it: 'Residenze e spazi per progetti site-specific', en: 'Residencies and spaces for site-specific projects' },
    { it: 'Produzione e finanziamenti', en: 'Production partners and funding' },
    { it: 'Collaboratori: artigiani, tecnici, officine del metallo e del cemento', en: 'Collaborators: craftspeople, technicians, metal and concrete workshops' },
  ],

  portfolioPdf: '/docs/portfolio-mattia-piraccini.pdf', // TODO: generare
};
