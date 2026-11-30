import { projectsList } from "@/data/projects";
import { motion } from "framer-motion";
import {
  ArrowTopRightOnSquareIcon,
  SparklesIcon,
  BoltIcon,
  CommandLineIcon,
  ChatBubbleBottomCenterTextIcon,
} from "@heroicons/react/24/outline";
import {
  SiAstro,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPhp,
  SiNeon,
  SiSupabase,
  SiPostgresql,
  SiDocker,
  SiShopify,
} from "react-icons/si";
import { GrMysql } from "react-icons/gr";

const techPills = [
  { name: "Astro", icon: SiAstro, color: "text-[#FF5D01]", border: "border-orange-200", bg: "bg-orange-50/70" },
  { name: "React", icon: SiReact, color: "text-cyan-600", border: "border-cyan-200", bg: "bg-cyan-50/70" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900", border: "border-slate-200", bg: "bg-white" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]", border: "border-blue-200", bg: "bg-blue-50/70" },
  { name: "PHP", icon: SiPhp, color: "text-indigo-600", border: "border-indigo-200", bg: "bg-indigo-50/70" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-600", border: "border-teal-200", bg: "bg-teal-50/70" },
  { name: "Neon DB", icon: SiNeon, color: "text-emerald-600", border: "border-emerald-200", bg: "bg-emerald-50/70" },
  { name: "Supabase", icon: SiSupabase, color: "text-emerald-600", border: "border-emerald-200", bg: "bg-emerald-50/70" },
  { name: "Postgres", icon: SiPostgresql, color: "text-[#4169E1]", border: "border-blue-200", bg: "bg-blue-50/70" },
  { name: "Docker", icon: SiDocker, color: "text-[#2496ED]", border: "border-sky-200", bg: "bg-sky-50/70" },
  { name: "Shopify", icon: SiShopify, color: "text-lime-700", border: "border-lime-200", bg: "bg-lime-50/70" },
  { name: "MySQL", icon: GrMysql, color: "text-sky-700", border: "border-sky-200", bg: "bg-sky-50/70" },
];

const featuredDemos = projectsList
  .filter((project) => project.featured)
  .map((project) => ({
    title: project.title,
    cat: project.category,
    url: project.link,
    color: "bg-indigo-50 border-indigo-200 text-indigo-700",
    img: project.image,
  }));

export default function BentoShowcase() {
  return (
    <section className="w-full py-16 md:py-24 bg-white text-slate-900 relative overflow-hidden border-t border-slate-200">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-72 bg-indigo-100/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Titolo Sezione */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold uppercase tracking-widest text-indigo-700 mb-4 shadow-xs">
            <SparklesIcon className="w-4 h-4 text-indigo-600" />
            Risultati Concreti
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight mb-4">
            Un Sito Progettato per Vendere e{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              Farti Trovare su Google
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Ogni progetto nasce per trasformare chi ti cerca su Google in una telefonata, una prenotazione diretta o un ordine online.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* BENTO 1: Progetto di Punta (2 Colonne su desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-2 rounded-3xl bg-slate-50/90 border border-slate-200 hover:border-indigo-300 p-5 sm:p-8 flex flex-col justify-between group relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Progetto in Evidenza • Live Production
                </span>
                <h3 className="text-xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Tornesi Immobiliare — Portale Immobiliare &amp; CRM su Misura
                </h3>
              </div>
              <a
                href="https://www.tornesiimmobiliare.it"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-xl bg-indigo-600 text-white font-black text-xs uppercase tracking-wider hover:bg-indigo-500 transition-all shrink-0 shadow-md shadow-indigo-600/20 cursor-pointer w-full sm:w-auto"
              >
                Visita Portale
                <ArrowTopRightOnSquareIcon className="w-4 h-4 shrink-0 text-white" />
              </a>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
              Portale immobiliare completo sviluppato su misura con ricerca avanzata degli annunci e CRM proprietario integrato per gestire contatti, immobili, richieste e trattative in un unico ambiente.
            </p>

            {/* Mockup Preview Interattiva */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md">
              <img
                src="/projects/optimized/tornesi-immobiliare.webp"
                alt="Portale e CRM Tornesi Immobiliare Preview"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[9px] sm:text-[10px] font-bold text-white uppercase tracking-wider">
                  Portale Immobiliare
                </span>
                <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[9px] sm:text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                  CRM Proprietario
                </span>
                <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[9px] sm:text-[10px] font-bold text-slate-200 uppercase tracking-wider">
                  SEO &amp; Performance
                </span>
              </div>
            </div>
          </motion.div>

          {/* BENTO 2: Disponibilità & Supporto Diretto 1:1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl bg-slate-50/90 border border-slate-200 hover:border-indigo-300 p-5 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="relative shrink-0">
                  <img
                    src="/images/logo-icon.png"
                    alt="M Solutions Web"
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 bg-slate-950 shadow-xs"
                  />
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-950 leading-tight">M Solutions Web</h4>
                  <p className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                    Disponibile per nuovi progetti
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-black text-slate-950 tracking-tight mb-3">
                Consulenza Locale &amp; da Remoto
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed font-normal mb-4">
                Incontri di persona a Terracina e in tutta la provincia di Latina, oppure videochiamate rapide in tutta Italia. Parli direttamente con il nostro team tecnico, senza intermediari.
              </p>

              {/* Punti di Forza & Valore B2B */}
              <div className="space-y-2.5 my-4 pt-3 border-t border-slate-200">
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    ✓
                  </span>
                  <span>Approccio sartoriale (max 2-3 clienti al mese)</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    ✓
                  </span>
                  <span>100% Codice proprietario senza canoni</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    ✓
                  </span>
                  <span>Velocità &lt; 0.8s &amp; SEO Google</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Metodo di Sviluppo</span>
                <span className="text-indigo-700 font-bold">1:1 Diretto &amp; Dedicato</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Tempi Medi di Consegna</span>
                <span className="text-slate-950 font-bold">5 - 14 giorni</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Garanzia Risultato</span>
                <span className="text-slate-950 font-bold">100% Soddisfatti</span>
              </div>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new Event("open-chat"));
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-[11px] sm:text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/20 transition-all cursor-pointer text-center"
              >
                <ChatBubbleBottomCenterTextIcon className="w-4 h-4 text-white" />
                Richiedi Preventivo Rapido
              </button>
            </div>
          </motion.div>

          {/* BENTO 3: Tecnologia al Servizio del Business */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl bg-slate-50/90 border border-slate-200 hover:border-indigo-300 p-5 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-indigo-700 mb-4 shadow-xs">
                <CommandLineIcon className="w-3.5 h-3.5 text-indigo-600" />
                Tecnologia al Servizio del Business
              </div>
              <h3 className="text-xl font-black text-slate-950 tracking-tight mb-2">
                Veloce su Google, Sicuro e Senza Canoni
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed font-normal mb-5">
                Utilizzo tecnologie moderne per garantirti caricamento immediato su smartphone, massima affidabilità e zero costi nascosti di piattaforma.
              </p>

              {/* Badge Pills Griglia */}
              <div className="flex flex-wrap gap-2">
                {techPills.map((tech) => (
                  <span
                    key={tech.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${tech.border} ${tech.bg} text-xs font-bold transition-transform hover:scale-105 cursor-default`}
                  >
                    <tech.icon className={`w-3.5 h-3.5 ${tech.color}`} aria-hidden="true" />
                    <span className="text-slate-800 text-[11px]">{tech.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">Stack Serverless &amp; Edge</span>
              <span className="text-[11px] font-bold text-slate-950">Vercel &amp; Cloudflare Ready</span>
            </div>
          </motion.div>

          {/* BENTO 4: Template Demo Live Pronti all'Uso (2 Colonne su Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 lg:col-span-2 rounded-3xl bg-slate-50/90 border border-slate-200 hover:border-indigo-300 p-5 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200 mb-2">
                    <BoltIcon className="w-3 h-3 text-amber-600" />
                    Demo Interattive Live
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                    Template &amp; Sistemi Già Operativi
                  </h3>
                </div>
                <a
                  href="#demo"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-500 uppercase tracking-wider transition-colors hidden sm:block"
                >
                  Tutte le Demo &rarr;
                </a>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal mb-6">
                Prova in tempo reale le demo funzionanti realizzate per ristoranti, immobiliari di lusso, boutique hotel e piattaforme SaaS.
              </p>

              {/* Griglia Demo Compatte */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {featuredDemos.map((demo) => (
                  <a
                    key={demo.title}
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/demo p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 flex items-center justify-between gap-3 transition-all shadow-xs hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider border mb-1 ${demo.color}`}>
                        {demo.cat}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-950 group-hover/demo:text-indigo-600 transition-colors truncate">
                        {demo.title}
                      </h4>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover/demo:bg-indigo-600 group-hover/demo:text-white transition-all shrink-0 shadow-xs">
                      <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Nessun mockup finto: codice reale distribuito su Cloud</span>
              <a href="#demo" className="text-indigo-600 font-bold hover:underline sm:hidden">
                Vedi tutte
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
