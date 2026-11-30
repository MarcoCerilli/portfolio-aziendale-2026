export type ProjectCategory =
  | "Landing Page Custom"
  | "Mini Sito Express"
  | "Sito Vetrina Pro"
  | "E-commerce Pro"
  | "Booking Engine"
  | "Sistemi & App Su Misura";

export interface Project {
  featured?: boolean;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image: string;
  imageFit?: "cover" | "contain";
  category: ProjectCategory;
  color: string;
  status: "online" | "demo" | "soon";
}

export const categories: ("Tutti" | ProjectCategory)[] = [
  "Tutti",
  "Landing Page Custom",
  "Mini Sito Express",
  "Sito Vetrina Pro",
  "E-commerce Pro",
  "Booking Engine",
  "Sistemi & App Su Misura",
];

// Tag badge classes — mapped to .tag-* classes safelisted in src/styles/safe.css
export const getTagStyle = (tag: string): string => {
  const t = tag.toLowerCase();
  if (t.includes("astro") || t.includes("firebase") || t.includes("saas") || t.includes("roi") || t.includes("margine"))
    return "tag-orange";
  if (t.includes("react") || t.includes("wordpress") || t.includes("seo") || t.includes("hospitality"))
    return "tag-cyan";
  if (t.includes("next.js") || t.includes("typescript") || t.includes("mysql") || t.includes("booking"))
    return "tag-blue";
  if (t.includes("ai") || t.includes("google") || t.includes("groq") || t.includes("spa") || t.includes("menù") || t.includes("framer") || t.includes("motion"))
    return "tag-purple";
  if (t.includes("stripe") || t.includes("fintech") || t.includes("b2b") || t.includes("filtri") || t.includes("funnel"))
    return "tag-indigo";
  if (t.includes("laravel") || t.includes("php") || t.includes("carrello"))
    return "tag-red";
  return "tag-slate";
};

const projectContent: Project[] = [
  {
    title: "Dimora Prestige Real Estate",
    featured: true,
    description: "Portale per agenzie immobiliari con ricerca annunci avanzata, mappa interattiva, calcolatore rata mutuo e modulo valutazione immobile.",
    tags: ["Ricerca Immobili Avanzata", "Mappa Interattiva", "Calcolo Rata Mutuo", "Valutazione Immobile"],
    link: "https://demo-tornesi-immobiliare.onrender.com/",
    image: "/projects/optimized/demo-dimora-immobiliare.webp",
    category: "Sito Vetrina Pro",
    color: "from-indigo-600/10",
    status: "demo",
  },
  {
    title: "Aura Osteria Contemporanea",
    featured: true,
    description: "Sito per ristoranti e locali con menù digitale per smartphone, allergeni chiari e sistema di prenotazione tavoli diretta senza commissioni esterne.",
    tags: ["Prenotazione Tavoli Diretta", "Menù Digitale Smartphone", "Zero Commissioni TheFork", "Mappa & Orari"],
    link: "https://demo-aura-osteria.onrender.com/",
    image: "/projects/optimized/demo-aura.webp",
    category: "Booking Engine",
    color: "from-amber-600/10",
    status: "demo",
  },
  {
    title: "Villa Seraphina Resort & SPA",
    featured: true,
    description: "Piattaforma per hotel, B&B e resort con prenotazione diretta delle camere, selezione date check-in/out e zero commissioni ai portali.",
    tags: ["Prenotazioni Senza Portali", "Verifica Date & Camere", "Zero Commissioni Booking", "Pagamenti Sicuri"],
    link: "https://demo-villa-seraphina-hotel.onrender.com/",
    image: "/projects/optimized/demo-villa-seraphina.webp",
    category: "Booking Engine",
    color: "from-cyan-600/10",
    status: "demo",
  },
  {
    title: "Montecarlo Specialty Coffee",
    description: "Negozio online facile e veloce per vendere prodotti fisici: carrello immediato, soglia spedizione gratuita, coupon sconto e pagamenti con carta.",
    tags: ["Carrello Immediato", "Pagamenti con Carta & Stripe", "Codici Sconto & Promo", "Spedizioni Gratuite"],
    link: "https://demo-montecarlo-coffee.onrender.com/",
    image: "/projects/optimized/demo-montecarlo-coffee.webp",
    category: "E-commerce Pro",
    color: "from-amber-700/10",
    status: "demo",
  },
  {
    title: "ScaleFlow — Pagina di Vendita B2B",
    featured: true,
    description: "Landing page ad alta conversione per aziende e servizi: simulatore di guadagno per il cliente e modulo rapido per ricevere contatti commerciali qualificati.",
    tags: ["Alta Conversione", "Simulatore Guadagni", "Modulo Contatti Rapido", "Per Campagne Google Ads"],
    link: "https://demo-scaleflow-landing.onrender.com/",
    image: "/projects/optimized/demo-scaleflow.webp",
    category: "Landing Page Custom",
    color: "from-purple-600/10",
    status: "demo",
  },
  {
    title: "QuickQuote — Calcolatore Preventivi",
    description: "Configuratore interattivo per calcolare preventivi all'istante: il cliente sceglie le opzioni, visualizza il prezzo e scarica il PDF senza farti perdere tempo al telefono.",
    tags: ["Calcolo Automatico Costi", "Esportazione Preventivo PDF", "Zero Attese al Telefono", "Richieste Preventivo H24"],
    link: "https://demo-quickquote-app.onrender.com/",
    image: "/projects/optimized/demo-quickquote.webp",
    category: "Sistemi & App Su Misura",
    color: "from-blue-600/10",
    status: "demo",
  },
  {
    title: "Tornesi Immobiliare — Portale & CRM",
    description: "Portale immobiliare completo a Terracina con ricerca avanzata degli annunci e CRM proprietario integrato per gestire clienti, immobili, trattative e appuntamenti in un unico gestionale.",
    tags: ["Portale Immobiliare", "CRM Su Misura", "SEO Locale", "Next.js"],
    link: "https://www.tornesiimmobiliare.it",
    image: "/projects/optimized/tornesi-immobiliare.webp",
    category: "Sistemi & App Su Misura",
    color: "from-indigo-600/10",
    status: "online",
  },
  {
    title: "Fides Servizi Online — Landing Page",
    description: "Landing page ad alta conversione con modulo di qualificazione, percorso guidato, FAQ e ottimizzazione SEO locale su Terracina, Latina e provincia.",
    tags: ["Astro", "Landing Page", "SEO Locale", "Terracina"],
    link: "https://www.fidesservizionline.it",
    image: "/projects/optimized/fides.webp",
    category: "Landing Page Custom",
    color: "from-blue-700/10",
    status: "online",
  },
  {
    title: "Fides Servizi Online — Web App",
    description: "Web application dedicata alla gestione operativa dei servizi e delle pratiche online con area riservata, flussi guidati e interfaccia veloce da desktop e mobile.",
    tags: ["Web App", "Area Riservata", "Gestionale", "Cloud"],
    link: "https://app.fidesservizionline.it",
    image: "/projects/optimized/fides-app.webp",
    category: "Sistemi & App Su Misura",
    color: "from-blue-600/10",
    status: "online",
  },
  {
    title: "Lazio Vela",
    description: "Piattaforma su misura con area riservata sicura per circolo velico. Progettata per prestazioni estreme e un'esperienza utente fluida e professionale.",
    tags: ["Astro", "Next.js", "TypeScript", "Tailwind", "Vercel"],
    link: "https://laziovela.it",
    image: "/projects/optimized/laziovela.webp",
    category: "Sito Vetrina Pro",
    color: "from-blue-600/10",
    status: "online",
  },
  {
    title: "Studio Legale Fusco",
    description: "Sito istituzionale che trasmette massima autorevolezza e fiducia. Ottimizzato per posizionare lo studio legale su Google e attirare nuovi clienti qualificati.",
    tags: ["Next.js", "Tailwind", "Framer Motion", "Typescript"],
    link: "https://www.avvocatoannafusco.it",
    image: "/projects/optimized/avvocato.webp",
    category: "Sito Vetrina Pro",
    color: "from-slate-700/10",
    status: "online",
  },
  {
    title: "Mave Arredamenti",
    description: "Vetrina digitale immersiva che esalta i prodotti d'arredo. Navigazione fulminea e design studiato per guidare il visitatore verso la richiesta di preventivo.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    link: "https://mavearredamenti.it",
    image: "/projects/optimized/mave.webp",
    category: "Sito Vetrina Pro",
    color: "from-blue-500/10",
    status: "online",
  },
  {
    title: "Next.js Admin Dashboard",
    description: "Dashboard di gestione finanziaria completa: autenticazione, database PostgreSQL integrato e gestione dinamica delle fatture in tempo reale.",
    tags: ["Next.js", "PostgreSQL", "Auth.js", "Server Components"],
    link: "",
    image: "/projects/optimized/dashboard.webp",
    category: "Sistemi & App Su Misura",
    color: "from-blue-600/10",
    status: "demo",
  },
  {
    title: "Vivaio Paola Bartoli",
    description: "Identità digitale per un vivaio d'eccellenza. Catalogo dinamico e un assistente virtuale intelligente che aiuta i clienti a scegliere le piante perfette.",
    tags: ["Next.js", "Prisma", "Groq AI", "UploadThing"],
    link: "https://vivaiopaolabartoliterracina.it",
    image: "/projects/optimized/vivaio.webp",
    category: "Sito Vetrina Pro",
    color: "from-green-600/10",
    status: "online",
  },
  {
    title: "Il Quinto Polo Srls",
    description: "Piattaforma B2B personalizzata per l'ingrosso. Semplifica gli ordini dei rivenditori con listini riservati e integrazione diretta per ordini via WhatsApp.",
    tags: ["WordPress", "ACF Pro", "B2B E-commerce", "WhatsApp API"],
    link: "https://ilquintopolosrls.it",
    image: "/projects/optimized/quintopolo.webp",
    category: "E-commerce Pro",
    color: "from-green-700/10",
    status: "online",
  },
  {
    title: "Moda & Co.",
    description: "Demo e-commerce Next.js per un atelier di moda: collezioni, catalogo e pannello di gestione. Vetrina pronta da personalizzare sul brand.",
    tags: ["Next.js", "E-commerce", "Catalogo", "Pannello Admin"],
    link: "https://e-commerce-abbigliamento.onrender.com/",
    image: "/projects/optimized/moda-co.webp",
    category: "E-commerce Pro",
    color: "from-blue-600/10",
    status: "demo",
  },
  {
    title: "La Casetta nelle Mura",
    description: "Sito hospitality a Terracina sviluppato in Astro. Ottimizzazione SEO per il posizionamento turistico e sistema di contatto diretto. Performance 100/100 su PageSpeed.",
    tags: ["Astro", "Tailwind CSS", "SEO", "Hospitality"],
    link: "https://lacasettanellemura.it",
    image: "/projects/optimized/lacasetta.webp",
    category: "Sito Vetrina Pro",
    color: "from-amber-500/10",
    status: "online",
  },
  {
    title: "Real-time Shift Planner",
    description: "Sistema cloud per la gestione dei turni aziendali con sincronizzazione istantanea tra i dipendenti.",
    tags: ["React", "Firebase", "Real-time"],
    link: "",
    image: "/projects/optimized/turni.webp",
    category: "Sistemi & App Su Misura",
    color: "from-orange-500/10",
    status: "demo",
  },
  {
    title: "Idraulico Iona Bros",
    description: "Web App Next.js ottimizzata per il pronto intervento. Integra l'AI per gestire le richieste dei clienti in tempo reale.",
    tags: ["Next.js", "AI Integration", "Local SEO"],
    link: "",
    image: "/projects/optimized/idraulico.webp",
    category: "Sito Vetrina Pro",
    color: "from-blue-500/10",
    status: "demo",
  },
  {
    title: "Zecchi MultiServizi",
    description: "Landing page ad alta conversione progettata per generare contatti (lead generation). Design pulito e struttura persuasiva che trasforma i clic in richieste.",
    tags: ["Next.js", "Firebase", "TypeScript", "Shadcn UI"],
    link: "https://zecchimultiservizi.it",
    image: "/projects/optimized/zecchi.webp",
    category: "Landing Page Custom",
    color: "from-purple-500/10",
    status: "online",
  },
  {
    title: "LI Costruzioni",
    description: "Sito aziendale elegante per il settore edile. Mette in risalto i cantieri e la qualità del lavoro per attirare committenti alto-spendenti e nuovi progetti.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    link: "https://li-costruzionisrl.it",
    image: "/projects/optimized/li-costruzioni.webp",
    category: "Sito Vetrina Pro",
    color: "from-blue-500/10",
    status: "online",
  },
  {
    title: "Ermannotech Headless E-commerce",
    description: "Negozio online ultra-veloce progettato per massimizzare le vendite. Caricamenti istantanei e un'esperienza d'acquisto fluida che azzera gli abbandoni del carrello.",
    tags: ["Next.js", "Shopify", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://ermannotech.com",
    image: "/projects/optimized/ermannotech.webp",
    category: "E-commerce Pro",
    color: "from-blue-500/10",
    status: "online",
  },
  {
    title: "Big Mama Terracina",
    description: "Sito hospitality a Terracina con sistema di prenotazione diretto proprietario. Zero commissioni alle OTA, sincronizzazione iCal automatica e pagamenti diretti via Stripe.",
    tags: ["Next.js", "Tailwind CSS", "iCal Sync", "Stripe"],
    link: "https://bigmamaterracina.it",
    image: "/projects/optimized/bigmama.webp",
    category: "Booking Engine",
    color: "from-indigo-500/10",
    status: "online",
  },
  {
    title: "Casa Vacanze Porta Maggio",
    description: "Sito per casa vacanze con booking engine custom. Gestione delle disponibilità in tempo reale tramite sincronizzazione iCal, notifiche e pagamenti diretti.",
    tags: ["Next.js", "Tailwind CSS", "iCal Sync", "Nodemailer", "Stripe"],
    link: "https://portamaggioterracina.it",
    image: "/projects/optimized/porta-maggio.webp",
    category: "Booking Engine",
    color: "from-amber-500/10",
    status: "online",
  },
  {
    title: "English Teacher Website",
    description: "Piattaforma web interattiva per corsi e lezioni private d'inglese. Include calendario per la prenotazione delle lezioni e area risorse per gli studenti.",
    tags: ["Next.js", "Tailwind CSS", "Booking", "i18n"],
    link: "",
    image: "/projects/optimized/english.webp",
    category: "Sito Vetrina Pro",
    color: "from-blue-600/10",
    status: "demo",
  },
  {
    title: "Onoranze Funebri AMA",
    description: "Portale istituzionale con reperibilità H24, catalogo servizi integrato e ottimizzazione SEO per ricerche locali con assistenza immediata.",
    tags: ["Next.js", "Tailwind CSS", "Local SEO", "H24"],
    link: "",
    image: "/projects/optimized/onoranze.webp",
    category: "Sito Vetrina Pro",
    color: "from-slate-700/10",
    status: "demo",
  },
  {
    title: "Experience App",
    description: "Applicazione interattiva per la prenotazione e gestione di esperienze esclusive. UI moderna e flussi ottimizzati per massimizzare le conversioni.",
    tags: ["React", "Tailwind CSS", "Booking Engine", "Vercel"],
    link: "",
    image: "/projects/optimized/experience.webp",
    category: "Sistemi & App Su Misura",
    color: "from-slate-700/10",
    status: "demo",
  },
  {
    title: "Fattura Elettronica App",
    description: "Software cloud per l'emissione, gestione e archiviazione delle fatture elettroniche con dashboard analitica in tempo reale.",
    tags: ["Next.js", "PostgreSQL", "SDI API"],
    link: "",
    image: "/projects/optimized/fattura.webp",
    category: "Sistemi & App Su Misura",
    color: "from-slate-700/10",
    status: "demo",
  },
];

// Keep original sources above for the optimization script; render lightweight assets.
export const projectsList: Project[] = projectContent.map((project) => ({
  ...project,
  image: `/projects/optimized/${project.image.split("/").pop()!.replace(/\.[^.]+$/, ".webp")}`,
}));

export interface DemoProductItem {
  id: string;
  name: string;
  url: string;
  category: string;
  image: string | null;
  features: string[];
}

export const demoProducts: DemoProductItem[] = projectsList
  .filter((p) => p.status === "demo")
  .map((p) => ({
    id: p.title.toLowerCase().replace(/\s+/g, "-"),
    name: p.title,
    url: p.link ?? "",
    category: p.category,
    image: p.image,
    features: p.tags,
  }));