import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { DISCIPLINE_IDS } from './data/disciplines';
import { TYPOLOGIES, MATERIALS } from './data/furniture';

/** Testo tradotto: l'italiano è obbligatorio, le altre lingue ricadono sull'inglese e poi sull'italiano. */
/** id = nome del file senza cartella né estensione (es. circular-design-3mt) */
const flatId = ({ entry }: { entry: string }) => entry.split('/').pop()!.replace(/\.ya?ml$/, '');

const t = z.object({
  it: z.string(),
  en: z.string().optional(),
  es: z.string().optional(),
  pt: z.string().optional(),
});

const media = z.object({
  src: z.string(),               // percorso in /public/media/... oppure URL esterno (Vimeo/YouTube)
  alt: t.optional(),
  caption: t.optional(),
  kind: z.enum(['image', 'video', 'embed']).default('image'),
  poster: z.string().optional(),                 // immagine di anteprima per i video
  focus: z.string().optional(),                  // punto di ritaglio nelle anteprime (object-position), es. 'top'
});

/**
 * OPERE — un file YAML per opera in src/content/works/<disciplina>/<slug>.yaml
 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/works', generateId: flatId }),
  schema: z.object({
    title: t,
    year: z.union([z.number(), z.string()]),          // 2024 oppure "2023–2024"
    date: z.string().optional(),                     // data esatta dell'evento, AAAA-MM-GG (per il calendario)
    discipline: z.enum(DISCIPLINE_IDS),
    subsection: z.string().optional(),               // id della sottosezione (vedi data/disciplines.ts)
    context: z.enum(['personal', 'rumore-b']).default('personal'),
    status: z.enum(['completed', 'ongoing', 'in-competition', 'forthcoming']).default('completed'),
    archive: z.boolean().default(false),             // true = va in Archivio, fuori dalla selezione
    featured: z.boolean().default(false),            // true = in evidenza in home
    placeholder: z.boolean().default(false),         // true = scheda di esempio da sostituire
    order: z.number().default(0),                    // ordinamento manuale dentro la disciplina

    summary: t,                                      // 2–3 righe
    concept: t.optional(),                           // testo lungo
    research: t.optional(),                          // ricerca e strumenti di progetto (visibile anche sotto embargo)
    medium: t.optional(),                            // tecnica
    materials: z.array(z.union([z.string(), t])).default([]),      // materiali / strumenti / software
    dimensions: z.string().optional(),               // dimensioni o durata
    place: z.string().optional(),                    // luogo
    event: t.optional(),                             // mostra / festival / evento
    credits: z.array(z.object({ name: z.string(), role: t.optional(), url: z.string().optional() })).default([]),

    cover: media.optional(),
    gallery: z.array(media).default([]),
    process: z.array(media).default([]),             // bozzetti, schemi, allestimento
    code: z.object({ repo: z.string().optional(), demo: z.string().optional(), tools: z.array(z.string()).default([]) }).optional(),
    links: z.array(z.object({ label: t, url: z.string() })).default([]),
    downloads: z.array(z.object({ label: t, file: z.string(), lang: z.string().optional() })).default([]), // file in /public/docs/
    palette: z.array(z.string()).default([]),       // colori dell'opera, es. ['#E85A4F', '#2A9D8F']
    preview: media.optional(),                       // anteprima mostrata al posto della copertina quando c'è l'embargo
    embargo: t.optional(),                           // nota mostrata al posto dei contenuti (es. concorsi anonimi)

    // --- Fotografia: ogni carosello Instagram = un viaggio / una ricerca ---
    trip: z.object({
      place: z.string().optional(),                  // dal geotag del post, es. "Lisbona, Portogallo"
      coords: z.tuple([z.number(), z.number()]).optional(), // [lat, lng] se disponibili
      period: z.union([z.string(), t]).optional(),                 // es. "agosto 2024"
      source: z.string().optional(),                 // link al post originale
    }).optional(),
    printPick: media.optional(),                     // la foto scelta del progetto, da stampare
    mockups: z.array(z.object({                      // 2–3 alternative di installazione della stampa (fase successiva)
      variant: z.enum(['glass', 'plexi', 'dibond', 'canvas', 'unframed', 'other']),
      label: t.optional(),
      media: media.optional(),
    })).default([]),
  }),
});

/**
 * RICERCA — statement, log di prototipi/test, idee furniture
 * src/content/research/<slug>.yaml
 */
const research = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/research' }),
  schema: z.object({
    kind: z.enum(['furniture', 'log', 'project']),
    title: t,
    date: z.union([z.string(), z.date()]).transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d)).optional(), // AAAA-MM-GG
    status: z.enum(['idea', 'sketch', 'prototype', 'testing', 'development']).default('idea'),
    typology: z.array(z.enum(TYPOLOGIES)).default([]),
    material: z.array(z.enum(MATERIALS)).default([]),
    japan: z.boolean().default(false),               // focus Giappone (metallo e cemento)
    note: t,
    sources: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    media: z.array(media).default([]),
    placeholder: z.boolean().default(false),
  }),
});

/** RICONOSCIMENTI E CERTIFICAZIONI */
const recognitions = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/recognitions' }),
  schema: z.object({
    kind: z.enum(['certificate', 'exhibition', 'award', 'participation']),
    title: t,
    issuer: z.string().optional(),
    year: z.union([z.number(), z.string()]),
    url: z.string().optional(),
    file: z.string().optional(),                     // PDF dell'attestato in /public/docs/
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { works, research, recognitions };
