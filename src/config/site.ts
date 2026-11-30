/**
 * Configurazione centralizzata del sito, identità commerciale e dati SEO locali.
 *
 * Per migrare al futuro dominio msolutionsweb.it basterà aggiornare:
 * 1. `SITE.url` (e `SITE.email` quando sarà attivo info@msolutionsweb.it) in questo file
 * 2. `site` in `astro.config.mjs`
 * 3. `public/robots.txt` e `public/sitemap.xml`
 */
export const SITE = {
  url: "https://www.marcocerilli.it",
  brandName: "M Solutions Web",
  ownerName: "Marco Cerilli",
  vatNumber: "03378710598",
  phoneDisplay: "+39 380 429 1043",
  phoneHref: "+393804291043",
  whatsappNumber: "393804291043",
  // Futuro indirizzo professionale: info@msolutionsweb.it
  email: "cerillimarco15@gmail.com",
  ogImage: "/images/og-image.jpg",
  city: "Terracina",
  province: "LT",
  region: "Lazio",
  country: "IT",
  serviceAreas: [
    "Terracina",
    "Latina",
    "San Felice Circeo",
    "Sabaudia",
    "Fondi",
    "Sperlonga",
    "Formia",
    "Gaeta",
    "Provincia di Latina",
    "Lazio",
    "Italia",
  ],
} as const;
