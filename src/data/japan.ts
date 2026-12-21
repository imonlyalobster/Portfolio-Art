/**
 * Ricerca «Giappone 2027»: dove imparare artigianato, arredo e materiali durante un anno in Giappone,
 * e cosa fare dopo il rientro. Sintesi del canvas di pianificazione: qui solo la parte di ricerca
 * (luoghi, mestieri, formazione, percorso, corsi in Europa), senza documenti personali, budget o visto.
 */
type L = { it: string; en: string };

export interface Place {
  id: string;
  name: string;
  jp: string;
  ll: [number, number]; // [lat, lng]
  rural: boolean;
  craft: L;
  learn: L;
}

export const PLACES: Place[] = [
  { id: 'kyoto', name: 'Kyoto', jp: '京都', ll: [35.01, 135.77], rural: false,
    craft: { it: 'Legno, lacca, bambù, metallo dei fabbri di tempio, ceramica e tessile: la più ampia concentrazione di botteghe tradizionali.', en: 'Wood, lacquer, bamboo, temple-smith metalwork, ceramics and textiles: the widest concentration of traditional workshops.' },
    learn: { it: 'Laboratori di artigianato in inglese per principianti; programmi estivi brevi nelle università d’arte e di tecnologia.', en: 'Craft workshops in English for beginners; short summer programmes at art and technology universities.' } },
  { id: 'tokyo', name: 'Tokyo', jp: '東京', ll: [35.68, 139.69], rural: false,
    craft: { it: 'La massima densità di gallerie, atelier e studi di design; molti artigiani del metallo.', en: 'The highest density of galleries, ateliers and design studios; many metalworkers.' },
    learn: { it: 'La scelta più ampia di laboratori brevi in inglese (legno, metallo, ceramica).', en: 'The widest choice of short workshops in English (wood, metal, ceramics).' } },
  { id: 'osaka', name: 'Osaka', jp: '大阪', ll: [34.69, 135.5], rural: false,
    craft: { it: 'Distretto manifatturiero di Higashiōsaka, con officine metalliche e piccole industrie; gallerie indipendenti.', en: 'The Higashiōsaka manufacturing district, with metal workshops and small industries; independent galleries.' },
    learn: { it: 'Corsi privati di falegnameria e metallo, makerspace.', en: 'Private woodworking and metal courses, makerspaces.' } },
  { id: 'nagoya', name: 'Nagoya', jp: '名古屋', ll: [35.18, 136.91], rural: false,
    craft: { it: 'Distretto industriale del metallo, con la ceramica di Tokoname e Seto a poca distanza.', en: 'An industrial metal district, with Tokoname and Seto ceramics nearby.' },
    learn: { it: 'Poche proposte per stranieri: interessante soprattutto per visite a fabbriche e fornaci.', en: 'Few options for foreigners: mainly interesting for factory and kiln visits.' } },
  { id: 'kanazawa', name: 'Kanazawa', jp: '金沢', ll: [36.56, 136.66], rural: false,
    craft: { it: 'Città creativa UNESCO dell’artigianato: foglia d’oro, lacca, ceramica Kutani, legno.', en: 'UNESCO Creative City of Crafts: gold leaf, lacquer, Kutani ceramics, wood.' },
    learn: { it: 'Laboratori brevi per visitatori; corsi di bottega con interprete al centro artigianale di Utatsuyama.', en: 'Short workshops for visitors; studio courses with an interpreter at the Utatsuyama craft centre.' } },
  { id: 'takayama', name: 'Takayama · Hida', jp: '高山', ll: [36.14, 137.25], rural: true,
    craft: { it: 'Capitale del mobile in legno e della tradizione dei carpentieri di Hida (Hida no Takumi).', en: 'Capital of wooden furniture and of the Hida carpenters’ tradition (Hida no Takumi).' },
    learn: { it: 'Scuole di falegnameria e del bosco; metallo e cemento invece scarsi.', en: 'Woodworking and forestry schools; metal and concrete are scarce.' } },
  { id: 'setouchi', name: 'Okayama · Setouchi', jp: '岡山・直島', ll: [34.46, 133.99], rural: true,
    craft: { it: 'Le isole d’arte di Naoshima, Teshima e Inujima, con l’architettura in cemento; ceramica di Bizen e jeans di Kojima.', en: 'The art islands of Naoshima, Teshima and Inujima, with their concrete architecture; Bizen ceramics and Kojima denim.' },
    learn: { it: 'Pochi corsi formali: si impara visitando, con laboratori di ceramica di Bizen e lavoro stagionale nei luoghi dell’arte.', en: 'Few formal courses: learning by visiting, with Bizen ceramics workshops and seasonal work at the art sites.' } },
  { id: 'fukuoka', name: 'Fukuoka · Ōkawa', jp: '福岡・大川', ll: [33.59, 130.4], rural: false,
    craft: { it: 'Ōkawa è un distretto storico del mobile e del legno; Fukuoka ha una scena di design emergente.', en: 'Ōkawa is a historic furniture and wood district; Fukuoka has an emerging design scene.' },
    learn: { it: 'Corsi di falegnameria e di mobile, laboratori di artigianato.', en: 'Woodworking and furniture courses, craft workshops.' } },
  { id: 'asahikawa', name: 'Asahikawa · Hokkaidō', jp: '旭川', ll: [43.77, 142.36], rural: true,
    craft: { it: 'Capitale del mobile di design, con una settimana del design e un centro dedicato.', en: 'Capital of design furniture, with a design week and a dedicated design centre.' },
    learn: { it: 'Centro del design e scuole professionali del legno; estate fresca e secca, adatta al lavoro all’aperto.', en: 'A design centre and vocational wood schools; a cool, dry summer suited to outdoor work.' } },
  { id: 'echizen', name: 'Echizen', jp: '越前', ll: [35.9, 136.17], rural: true,
    craft: { it: 'Coltelli forgiati (Echizen uchihamono), carta washi e ceramica: la forgia con i fabbri.', en: 'Forged knives (Echizen uchihamono), washi paper and ceramics: forging alongside smiths.' },
    learn: { it: 'Stage e corsi per stranieri al Takefu Knife Village.', en: 'Placements and courses for foreigners at Takefu Knife Village.' } },
  { id: 'tottori', name: 'Tottori', jp: '鳥取', ll: [35.5, 134.24], rural: true,
    craft: { it: 'Mingei, l’artigianato popolare: ceramica, carta, il museo dell’artigianato popolare.', en: 'Mingei folk craft: ceramics, paper, the folk craft museum.' },
    learn: { it: 'Laboratori locali; formazione tecnica limitata.', en: 'Local workshops; limited technical training.' } },
  { id: 'kamiyama', name: 'Kamiyama', jp: '神山', ll: [33.97, 134.35], rural: true,
    craft: { it: 'Un borgo rinato grazie a una residenza d’artista storica e a uffici satellite: un modello di rigenerazione.', en: 'A village revived by a long-running artist residency and satellite offices: a model of regeneration.' },
    learn: { it: 'Si impara attraverso residenze e laboratori, più che con corsi.', en: 'Learning happens through residencies and workshops rather than courses.' } },
];

/** Un anno tipo, in base a clima e stagioni di lavoro: poche basi lunghe e soste brevi. */
export const ROUTE: { m: L; place: string; why: L }[] = [
  { m: { it: 'Aprile – giugno', en: 'April – June' }, place: 'kyoto', why: { it: 'Prima base: giapponese, laboratori di legno e metallo, contatti con le botteghe. A giugno, con la stagione delle piogge, corsi al coperto.', en: 'First base: Japanese lessons, wood and metal workshops, contacts with studios. In June, during the rainy season, indoor courses.' } },
  { m: { it: 'Luglio – agosto', en: 'July – August' }, place: 'asahikawa', why: { it: 'Estate fresca e secca, senza stagione delle piogge: design del mobile e lavoro stagionale.', en: 'A cool, dry summer with no rainy season: furniture design and seasonal work.' } },
  { m: { it: 'Settembre', en: 'September' }, place: 'takayama', why: { it: 'Clima fresco e festival: la carpenteria di Hida.', en: 'Cool weather and festivals: Hida carpentry.' } },
  { m: { it: 'Ottobre', en: 'October' }, place: 'kanazawa', why: { it: 'Autunno: corsi e atelier, cemento ancora lavorabile all’aperto.', en: 'Autumn: courses and studios, concrete still workable outdoors.' } },
  { m: { it: 'Novembre', en: 'November' }, place: 'echizen', why: { it: 'Stage di forgia e washi, prima della neve.', en: 'Forging and washi placements, before the snow.' } },
  { m: { it: 'Dicembre', en: 'December' }, place: 'setouchi', why: { it: 'L’inverno mite del sud: le isole d’arte e l’architettura in cemento.', en: 'The mild southern winter: the art islands and concrete architecture.' } },
  { m: { it: 'Gennaio – marzo', en: 'January – March' }, place: 'fukuoka', why: { it: 'Bottega e studio sul mobile di Ōkawa; il portfolio del viaggio prende forma.', en: 'Studio work on Ōkawa furniture; the portfolio of the journey takes shape.' } },
];

/** Dopo il rientro: scuole pubbliche raggiungibili senza studi d’arte, con rette basse. */
export const AFTER: { name: string; school: string; city: string; route: L; focus: L }[] = [
  { name: 'Licenciatura em Artes Plásticas (Escultura)', school: 'FBAUP · Universidade do Porto', city: 'Porto',
    route: { it: 'Concorso speciale per chi ha già una laurea', en: 'Special entry for graduates' },
    focus: { it: 'Laboratori di metallo, fusione e cemento in un’accademia pubblica.', en: 'Metal, casting and concrete workshops in a public academy.' } },
  { name: 'Ano Zero', school: 'ESMAD · Politécnico do Porto', city: 'Vila do Conde',
    route: { it: 'Basta il diploma: nessun portfolio richiesto', en: 'A school diploma is enough: no portfolio required' },
    focus: { it: 'Anno preparatorio in arte e design per chi parte da zero.', en: 'A preparatory year in art and design for beginners.' } },
  { name: 'Mestrado em Design Industrial e de Produto', school: 'FBAUP + FEUP · Universidade do Porto', city: 'Porto',
    route: { it: 'Laurea di qualsiasi area e portfolio', en: 'A degree in any field plus a portfolio' },
    focus: { it: 'Il master più vicino all’arredo in metallo; il lavoro fatto in Giappone diventa il portfolio.', en: 'The master’s closest to metal furniture; the work done in Japan becomes the portfolio.' } },
  { name: 'CTeSP Design e Tecnologia de Mobiliário', school: 'ESTG · Politécnico de Viseu', city: 'Viseu',
    route: { it: 'Corso tecnico con tirocinio in azienda', en: 'A technical course with a company placement' },
    focus: { it: 'Progettazione e costruzione di mobili nel distretto del mobile portoghese.', en: 'Furniture design and making in Portugal’s furniture district.' } },
  { name: 'Bachelier Design industriel', school: 'ENSAV La Cambre', city: 'Bruxelles',
    route: { it: 'Esame di ammissione, senza titoli artistici', en: 'Entrance exam, no art background needed' },
    focus: { it: 'Accademia pubblica di alto livello, con molto atelier dal primo anno.', en: 'A top public academy, with plenty of studio work from the first year.' } },
  { name: 'CFGS Arts plàstiques i disseny', school: 'Escola Massana', city: 'Barcellona',
    route: { it: 'Accesso diretto con una laurea', en: 'Direct entry with a degree' },
    focus: { it: 'Metallo e modellistica in officina, scuola pubblica.', en: 'Metal and model-making in the workshop, at a public school.' } },
  { name: 'Saldatura e lavorazione dei metalli', school: 'IEFP · CENFIM', city: 'Porto',
    route: { it: 'Formazione professionale aperta ai residenti', en: 'Vocational training open to residents' },
    focus: { it: 'La saldatura in officina, come complemento a uno qualsiasi dei percorsi.', en: 'Welding in the workshop, alongside any of the paths above.' } },
];
