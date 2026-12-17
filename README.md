# Mattia Piraccini — galleria

Portfolio e galleria delle opere, con una sezione sulla ricerca futura.
Sito statico in [Astro](https://astro.build), pubblicato con GitHub Pages su
**https://imonlyalobster.github.io/Portfolio-Art/** (poi su un dominio .xyz).

## Struttura del sito

| Sezione | Contenuto |
|---|---|
| **Opere** | 7 discipline, in quest'ordine: Arts · Digital Works · Contests · Workshops · Paintings · Editorials & Zines · Photography |
| **Ricerca** | Statement, Furniture & Interior Design (tipologia × materiale, focus Giappone), progetti in sviluppo, log di prototipi e test, open call |
| **Archivio** | Lavori minori, fuori dalla selezione principale |
| **About** | Bio, statement, portfolio PDF |
| **Riconoscimenti** | Attestati, esposizioni, partecipazioni, premi |
| **Contatti** | Email, social, open call |

Lingue: italiano e inglese attivi; spagnolo e portoghese già predisposti (`src/i18n/index.ts` → `ACTIVE_LOCALES`).

## Dove sono le cose

```
src/
├── content/
│   ├── works/<disciplina>/<slug>.yaml   ← una scheda per opera
│   ├── research/<slug>.yaml             ← idee furniture, log, progetti futuri
│   └── recognitions/<slug>.yaml         ← attestati, esposizioni…
├── data/
│   ├── disciplines.ts                   ← ordine e sottosezioni delle discipline
│   ├── furniture.ts                     ← le 11 categorie (5 tipologie × 6 materiali)
│   └── site.ts                          ← nome, contatti, social, direzione visiva
├── i18n/index.ts                        ← lingue e testi dell'interfaccia
├── pages/[lang]/…                       ← pagine
└── styles/global.css                    ← le 3 direzioni visive
public/
├── media/                               ← immagini delle opere (es. media/<slug>/01.jpg)
└── docs/                                ← portfolio PDF, attestati
```

## Aggiungere un'opera

Crea `src/content/works/<disciplina>/<slug>.yaml`. Il nome del file diventa l'indirizzo: `/it/work/<slug>/`.

```yaml
title: { it: Titolo, en: Title }
year: 2025
discipline: arts            # arts | digital | contests | workshops | paintings | editorials | photography
subsection: installations   # vedi src/data/disciplines.ts
context: rumore-b           # personal | rumore-b
status: completed           # completed | ongoing | in-competition
featured: false             # true = in home
archive: false              # true = solo in Archivio
summary: { it: "2–3 righe", en: "2–3 lines" }
concept:
  it: |
    Primo paragrafo.

    Secondo paragrafo.
medium: { it: Installazione, en: Installation }
materials: [TouchDesigner, DMX, bambù]
dimensions: dimensioni variabili
place: Luogo, Città
event: { it: Festival, en: Festival }
credits:
  - name: rumore b
cover: { src: /media/<slug>/cover.jpg, alt: { it: descrizione, en: description } }
gallery:
  - { src: /media/<slug>/01.jpg }
  - { src: "https://player.vimeo.com/video/123456", kind: embed }   # i video vanno su Vimeo/YouTube
process:
  - { src: /media/<slug>/schizzo.jpg, caption: { it: Bozzetto } }
code: { tools: [Processing], repo: "https://github.com/…", demo: "https://…" }
```

Le schede con `placeholder: true` sono esempi da sostituire o cancellare.
Il campo `embargo` nasconde immagini e processo e mostra una nota (usato per il concorso Circular 3MT fino alla selezione anonima).

## Fotografia: viaggi e stampe

Ogni carosello Instagram di imonlyalobster.archivio è un viaggio o una ricerca: una scheda in
`works/photography/` con `subsection: journeys`, il luogo dal geotag in `trip.place`, la galleria
del carosello in `gallery`. Da ogni serie una sola foto va in `printPick`; in `mockups` si
mettono 2–3 alternative di installazione della stampa (vetro, plexiglass, dibond, tela…).

```yaml
trip: { place: "Lisbona, Portogallo", period: "agosto 2024", source: "https://www.instagram.com/p/…" }
printPick: { src: /media/lisbona/stampa.jpg }
mockups:
  - { variant: glass, media: { src: /media/lisbona/mock-vetro.jpg } }
  - { variant: plexi }
```

## Tema chiaro/scuro e vista per dispositivo

Due pulsanti nell'intestazione: ◐ alterna chiaro e scuro (ricordato nel browser; all'inizio segue
il sistema), ▯ apre la pagina corrente in un riquadro Mobile / Tablet / Desktop.
Per nascondere la vista dispositivo: `SHOW_DEVICE_PREVIEW: false` in `src/data/site.ts`.

## Direzioni visive

Tre proposte, attivabili dal selettore in basso a sinistra (solo in anteprima):

- **A · Rumore**: carta, monospazio (Space Mono), segnale arancio, grana.
- **B · Lux**: buio, serif editoriale (Instrument Serif), ambra, luce che segue il cursore.
- **C · Cantiere**: cemento, condensato (Archivo), blu tecnico, coordinate da disegno tecnico.

Direzione scelta: **A · Rumore** (`theme: 'rumore'` in `src/data/site.ts`). Le altre restano nel CSS come riferimento.

## Sviluppo e pubblicazione

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Pubblicazione: a ogni push su `main` il workflow `.github/workflows/deploy.yml` costruisce
e pubblica il sito (*Settings → Pages → Build and deployment → GitHub Actions*).

Immagini e file in `public/` vanno indicati con `/media/...`: il prefisso `/Portfolio-Art/`
viene aggiunto in automatico.

Dominio .xyz: aggiungi `public/CNAME` con il dominio, in `astro.config.mjs` cambia `site`
e togli la riga `base`, poi configura i DNS come da documentazione di GitHub Pages.

## Licenze

- Opere, immagini e testi: © Mattia Piraccini, tutti i diritti riservati.
- Codice del sito e degli sketch: licenza MIT (vedi `LICENSE`).
