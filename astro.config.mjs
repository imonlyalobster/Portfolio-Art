// @ts-check
import { defineConfig } from 'astro/config';

// Sito servito da https://imonlyalobster.github.io/Portfolio-Art/
// Quando passerai al dominio .xyz basta cambiare `site` e aggiungere public/CNAME.
export default defineConfig({
  site: 'https://imonlyalobster.github.io',
  base: '/Portfolio-Art', // repository di progetto → sottocartella. Con il dominio .xyz: togli questa riga.
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
