import { useState, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GlobeAltIcon,
  ShoppingBagIcon,
  CalendarDaysIcon,
  CheckIcon,
  ArrowTopRightOnSquareIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { projectsList } from "@/data/projects";

type TabId = "web" | "ecommerce" | "booking";

interface SolutionPlan {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  features: string[];
  popular?: boolean;
  ctaLabel: string;
  previewUrl?: string;
  previewLabel?: string;
}

interface TabConfig {
  id: TabId;
  label: string;
  icon: ComponentType<{ className?: string }>;
  summary: string;
  detailHref: string;
  detailLabel: string;
  plans: SolutionPlan[];
}

const auraDemoUrl = projectsList.find((p) => p.title === "Aura Osteria Contemporanea")?.link;
const seraphinaDemoUrl = projectsList.find((p) => p.title === "Villa Seraphina Resort & SPA")?.link;

const tabs: TabConfig[] = [
  {
    id: "web",
    label: "Siti Web & Portali",
    icon: GlobeAltIcon,
    summary:
      "Siti veloci sotto gli 0,8 secondi, pronti per posizionarsi su Google e generare contatti qualificati senza canoni mensili.",
    detailHref: "/siti-web-terracina-latina",
    detailLabel: "Scopri i servizi locali Terracina & Provincia di Latina",
    plans: [
      {
        id: "web-landing",
        name: "Landing Page & Lead Gen",
        tagline: "Acquisizione contatti rapida e mirata",
        idealFor: "Studi professionali, consulenti, artigiani e campagne locali ad alta conversione.",
        features: [
          "Struttura persuasiva orientata a chiamate e WhatsApp",
          "Modulo contatti smart o qualificazione richieste",
          "Apertura istantanea da smartphone (< 0,8s)",
          "SEO locale configurata su città e servizi",
        ],
        ctaLabel: "Richiedi Info Landing",
      },
      {
        id: "web-corporate",
        name: "Sito Aziendale Pro",
        tagline: "Presenza completa multi-pagina & SEO Google",
        popular: true,
        idealFor: "PMI, imprese e attività che vogliono primeggiare su Google nella propria zona e online.",
        features: [
          "Architettura su misura senza template pesanti",
          "Pannello semplice per aggiornare testi, foto e servizi",
          "Dati strutturati Google & Search Console inclusi",
          "100% proprietà di codice e dominio senza vincoli",
        ],
        ctaLabel: "Parliamo del Progetto",
      },
      {
        id: "web-portal",
        name: "Portali & CRM su Misura",
        tagline: "Sito pubblico + gestionale interno dedicato",
        idealFor: "Agenzie immobiliari, studi strutturati e aziende con cataloghi, aree riservate o workflow.",
        features: [
          "Ricerca avanzata annunci, filtri e schede dinamiche",
          "CRM integrato per lead, clienti e trattative",
          "Area riservata sicura per team o clienti",
          "Automazioni email, PDF e notifiche operative",
        ],
        ctaLabel: "Progettiamo il Sistema",
        previewUrl: "https://www.tornesiimmobiliare.it",
        previewLabel: "Vedi Caso Tornesi Immobiliare",
      },
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    icon: ShoppingBagIcon,
    summary:
      "Negozi online B2C e B2B pensati per convertire da mobile, facili da gestire e collegati direttamente ai tuoi incassi.",
    detailHref: "/realizzazione-ecommerce",
    detailLabel: "Approfondisci le soluzioni E-Commerce",
    plans: [
      {
        id: "eco-woo",
        name: "WooCommerce",
        tagline: "WordPress + Controllo totale senza fee",
        idealFor: "Chi vuole zero commissioni di piattaforma, catalogo flessibile e blog SEO integrato.",
        features: [
          "Nessuna percentuale extra trattenuta sulle vendite",
          "Listini B2C o B2B riservati per rivenditori",
          "Pagamenti con Stripe, carte, PayPal e bonifico",
          "Gestione autonoma prodotti, spedizioni e coupon",
        ],
        ctaLabel: "Valuta WooCommerce",
      },
      {
        id: "eco-shopify",
        name: "Shopify",
        tagline: "Stabilità immediata e checkout ad alta conversione",
        popular: true,
        idealFor: "Brand retail, moda, food e cosmetica che vogliono vendere subito senza pensieri tecnici.",
        features: [
          "Setup rapido con grafica personalizzata sul brand",
          "Checkout ottimizzato per pagamenti veloci da mobile",
          "Gestione ordini, resi e magazzino da app",
          "Integrazione Apple Pay, Google Pay e corrieri",
        ],
        ctaLabel: "Valuta Shopify",
      },
      {
        id: "eco-custom",
        name: "Custom / Headless Next.js",
        tagline: "Massima velocità e zero compromessi",
        idealFor: "Aziende e store ad alto traffico che cercano prestazioni estreme e integrazioni su misura.",
        features: [
          "Core Web Vitals al top per SEO e conversioni",
          "Design 100% proprietario fuori dagli schemi standard",
          "Integrazione con gestionali, stock e Stripe API",
          "Scalabilità globale su infrastruttura edge",
        ],
        ctaLabel: "Richiedi Analisi Custom",
        previewUrl: "https://ermannotech.com",
        previewLabel: "Vedi Store Ermanno Tech",
      },
    ],
  },
  {
    id: "booking",
    label: "Booking Diretto",
    icon: CalendarDaysIcon,
    summary:
      "Sistemi proprietari per ricevere prenotazioni sul tuo sito risparmiando il 15–20% di commissioni ai portali esterni.",
    detailHref: "/booking-hotel-ristoranti",
    detailLabel: "Calcola il risparmio sulle commissioni OTA",
    plans: [
      {
        id: "book-restaurant",
        name: "Ristoranti & Tavoli",
        tagline: "Prenotazione tavoli H24 & menù digitale",
        idealFor: "Ristoranti, osterie, pizzerie e locali che vogliono eliminare i costi a coperto.",
        features: [
          "Prenotazioni online 24/7 con gestione fasce e sala",
          "Conferma automatica su WhatsApp ed email",
          "Menù digitale per smartphone con allergeni e QR",
          "Zero commissioni per ogni coperto prenotato",
        ],
        ctaLabel: "Attiva per il Locale",
        previewUrl: auraDemoUrl,
        previewLabel: "Vedi Demo Aura Osteria",
      },
      {
        id: "book-rental",
        name: "B&B & Case Vacanza",
        tagline: "Sync iCal + incasso diretto della caparra",
        popular: true,
        idealFor: "Case vacanza, B&B e affitti brevi che vogliono disintermediare Booking e Airbnb.",
        features: [
          "Booking engine proprietario integrato nel sito",
          "Sincronizzazione iCal automatica (zero overbooking)",
          "Incasso diretto della caparra su Stripe",
          "Risparmi il 15–20% di commissioni OTA su ogni notte",
        ],
        ctaLabel: "Elimina le Commissioni",
      },
      {
        id: "book-resort",
        name: "Boutique Hotel & Resort",
        tagline: "Suite, pacchetti extra & integrazione PMS",
        idealFor: "Hotel, resort, agriturismi e stabilimenti con più camere o gestionale già attivo.",
        features: [
          "Preventivatore dinamico per date, camere e ospiti",
          "Vendita extra (SPA, ombrelloni, esperienze)",
          "Supporto multilingua (IT, EN, DE, FR) o sync PMS",
          "Pannello proprietario per tariffe e blocchi date",
        ],
        ctaLabel: "Richiedi Demo Struttura",
        previewUrl: seraphinaDemoUrl,
        previewLabel: "Vedi Demo Villa Seraphina",
      },
    ],
  },
];

function SolutionCard({
  plan,
  icon: Icon,
  index,
}: {
  plan: SolutionPlan;
  icon: ComponentType<{ className?: string }>;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.06 }}
      className={`relative flex flex-col rounded-3xl border p-5 sm:p-7 transition-all duration-300 ${
        plan.popular
          ? "border-indigo-500/70 bg-slate-900 ring-1 ring-indigo-500/30 shadow-2xl shadow-indigo-950/50"
          : "border-slate-800 bg-slate-900/75 hover:border-slate-700 shadow-xl shadow-slate-950/60"
      }`}
    >
      {/* Top bar */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${
            plan.popular
              ? "bg-indigo-600/20 border-indigo-500/40 text-indigo-300"
              : "bg-slate-950 border-slate-800 text-slate-300"
          }`}
          aria-hidden="true"
        >
          <Icon className="w-5 h-5" />
        </div>
        {plan.popular && (
          <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest shadow-md">
            Più Scelto
          </span>
        )}
      </div>

      {/* Title & Tagline */}
      <div className="mb-4">
        <h3 className="text-xl font-black text-white tracking-tight leading-snug">
          {plan.name}
        </h3>
        <p className="text-slate-400 text-xs mt-1 leading-relaxed">
          {plan.tagline}
        </p>
      </div>

      {/* Ideal for */}
      <div className="mb-5 p-3.5 rounded-2xl bg-slate-950/75 border border-slate-800/90">
        <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block mb-1">
          Ideale per
        </span>
        <p className="text-slate-300 text-xs leading-relaxed">
          {plan.idealFor}
        </p>
      </div>

      {/* Features */}
      <ul className="space-y-2.5 mb-6 flex-grow">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2.5 text-slate-200 text-xs leading-relaxed">
            <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <CheckIcon className="w-2.5 h-2.5 stroke-[3]" />
            </span>
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="pt-4 border-t border-slate-800/80 space-y-2.5 mt-auto">
        {plan.previewUrl && (
          <a
            href={plan.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl text-[11px] font-bold uppercase tracking-wider text-slate-200 bg-slate-950 border border-slate-800 hover:border-indigo-500/50 hover:text-white transition-all"
          >
            <span>{plan.previewLabel || "Vedi Demo Live"}</span>
            <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 shrink-0" />
          </a>
        )}

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-chat"))}
          className={`w-full py-3 sm:py-3.5 px-4 rounded-xl font-black uppercase tracking-wider sm:tracking-widest text-[11px] text-white text-center transition-all cursor-pointer flex items-center justify-center gap-2 ${
            plan.popular
              ? "bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25"
              : "bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-500"
          }`}
        >
          <span>{plan.ctaLabel}</span>
          <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    </motion.article>
  );
}

const Packages = () => {
  const [activeTab, setActiveTab] = useState<TabId>("web");
  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <div className="relative w-full text-white">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold uppercase tracking-widest text-indigo-300 shadow-xs">
          Soluzioni su Misura
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
          Scegli la{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-violet-300">
            Soluzione
          </span>{" "}
          per la Tua Attività
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Tre percorsi chiari per Siti Web, E-Commerce o Prenotazioni Dirette. Definiamo insieme la proposta su misura dopo una call gratuita di 15 minuti.
        </p>

        {/* Tab Switcher */}
        <div className="pt-3 flex justify-center">
          <div className="grid grid-cols-3 sm:inline-flex items-stretch sm:items-center gap-1 sm:gap-1.5 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-full w-full sm:w-auto shadow-lg">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-normal sm:tracking-wider leading-tight text-center transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25 font-black"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/70"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
          className="space-y-8"
        >
          <p className="text-center text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            {currentTab.summary}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {currentTab.plans.map((plan, index) => (
              <SolutionCard
                key={plan.id}
                plan={plan}
                icon={currentTab.icon}
                index={index}
              />
            ))}
          </div>

          {/* Bottom Reassurance & Link to Dedicated SEO Page */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 sm:px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-center sm:text-left leading-relaxed">
            <span className="text-slate-300 text-center sm:text-left">
              Preventivo chiaro dopo una call gratuita di 15 minuti • Nessun canone mensile obbligatorio
            </span>
            <a
              href={currentTab.detailHref}
              className="inline-flex items-center gap-1.5 font-bold text-indigo-300 hover:text-white transition-colors shrink-0"
            >
              <span>{currentTab.detailLabel}</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Packages;
