import { motion, type Variants } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section className="relative flex min-h-[92dvh] sm:min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-950 pt-24 pb-16 sm:pt-32 md:pt-36 md:pb-24">
      {/* 1. FULL ABSTRACT TECH BACKGROUND (Midnight Slate) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-55 scale-105 transition-opacity duration-700"
          loading="eager"
        />
        {/* Sfumature Midnight Slate + Indigo */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-indigo-950/20 to-slate-950/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#020617_90%)]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-30 mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:gap-20"
      >
        {/* LATO SINISTRO: Testo & Posizionamento B2B */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-2xl sm:rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-[10px] sm:text-xs font-bold tracking-wide sm:tracking-wider text-zinc-300 uppercase shadow-sm backdrop-blur-md"
          >
            <span className="flex h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
            <span>Terracina (LT) &amp; Provincia • Remoto in tutta Italia</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mb-4 sm:mb-6 text-[28px] leading-[1.15] font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Siti Web, E-Commerce e Prenotazioni Dirette{" "}
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              che Portano Nuovi Clienti.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mb-6 sm:mb-8 max-w-2xl text-sm leading-relaxed font-normal text-zinc-400 sm:text-base lg:text-lg"
          >
            Progetto siti aziendali, negozi online e booking diretti pensati per
            farti trovare su Google a Terracina, in provincia di Latina e in
            tutta Italia. Apertura istantanea da smartphone, zero canoni di
            agenzia e rapporto diretto 1:1.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 flex w-full flex-col items-center gap-3 sm:gap-4 sm:w-auto sm:flex-row"
          >
            <button
              type="button"
              aria-label="Richiedi Consulenza Gratuita"
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new Event("open-chat"));
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-black tracking-wider sm:tracking-widest text-white uppercase shadow-xl shadow-indigo-600/25 transition-all hover:scale-[1.02] hover:bg-indigo-500 text-center sm:w-auto"
            >
              <span>Richiedi Consulenza Gratuita</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-white" />
            </button>
            <a
              href="#progetti"
              className="flex w-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 px-5 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-bold tracking-wider sm:tracking-widest text-white uppercase transition-all hover:scale-[1.02] hover:bg-zinc-800 text-center sm:w-auto"
            >
              Guarda i Progetti
            </a>
          </motion.div>

          {/* Metriche di Performance e Garanzie Aziendali */}
          <motion.div
            variants={itemVariants}
            className="grid w-full max-w-lg grid-cols-3 gap-2.5 sm:gap-8 border-t border-zinc-800/80 pt-5 sm:pt-6"
          >
            <div className="text-center lg:text-left">
              <div className="text-lg font-black text-white sm:text-2xl">
                &lt; 0.8s
              </div>
              <div className="text-[10px] leading-snug font-medium text-zinc-400 sm:text-xs">
                Apertura Mobile
              </div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-lg font-black text-white sm:text-2xl">
                0%
              </div>
              <div className="text-[10px] leading-snug font-medium text-zinc-400 sm:text-xs">
                Commissioni OTA
              </div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-lg font-black text-white sm:text-2xl">
                1:1
              </div>
              <div className="text-[10px] leading-snug font-medium text-zinc-400 sm:text-xs">
                Supporto Diretto
              </div>
            </div>
          </motion.div>
        </div>

        {/* LATO DESTRO: Scheda Valore Commerciale & Garanzie B2B Reali */}
        <motion.div
          variants={itemVariants}
          className="relative mt-4 w-full max-w-lg flex-1 lg:mt-0 lg:max-w-xl"
        >
          <div className="relative w-full">
            {/* Halo di sfondo discreto */}
            <div className="pointer-events-none absolute -inset-1.5 rounded-[32px] bg-gradient-to-r from-indigo-500/20 via-violet-500/15 to-cyan-500/10 opacity-75 blur-xl" />

            {/* Main Deliverables Card */}
            <div className="relative z-10 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950 backdrop-blur-xl sm:p-8">
              {/* Header Scheda */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-wider text-slate-200 uppercase">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  Sviluppo Web &amp; E-Commerce B2B
                </div>
                <span className="text-[11px] font-bold text-zinc-400">
                  Tempi: 5–14 Giorni
                </span>
              </div>

              {/* Titolo Principale */}
              <h2 className="mb-2 text-xl leading-snug font-black tracking-tight text-white sm:text-2xl">
                Cosa Include Ogni Progetto:
              </h2>
              <p className="mb-6 text-xs leading-relaxed font-normal text-zinc-400 sm:text-sm">
                Soluzioni complete chiavi in mano, progettate per generare vendite e contatti qualificati.
              </p>

              {/* 4 Punti di Valore Concreti */}
              <div className="mb-6 space-y-3.5">
                <div className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-400">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xs font-bold leading-tight text-white sm:text-sm">
                      100% Tuo, Senza Canoni Obbligatori
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400 sm:text-xs">
                      Nessun vincolo di agenzia: sito, dominio e contatti dei clienti restano tuoi per sempre.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-xs font-bold text-cyan-400">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xs font-bold leading-tight text-white sm:text-sm">
                      Visibilità su Google &amp; Velocità Mobile
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400 sm:text-xs">
                      Struttura SEO pulita e apertura istantanea da smartphone per farti scegliere prima dei concorrenti.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs font-bold text-amber-400">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xs font-bold leading-tight text-white sm:text-sm">
                      Gestione Autonoma in 2 Minuti
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400 sm:text-xs">
                      Aggiorni prezzi, prodotti, foto, menù e testi da solo dal tuo telefono o computer.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 text-xs font-bold text-purple-400">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xs font-bold leading-tight text-white sm:text-sm">
                      Pagamenti &amp; Prenotazioni Dirette
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400 sm:text-xs">
                      Incassi diretti su Stripe, WhatsApp e prenotazioni sul tuo sito senza commissioni del 15–20%.
                    </p>
                  </div>
                </div>
              </div>

              {/* Pulsante di Azione Diretto */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new Event("open-chat"));
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 text-[11px] sm:text-xs font-black tracking-wider sm:tracking-widest text-white uppercase shadow-xl shadow-indigo-600/25 transition-all hover:bg-indigo-500 text-center"
              >
                <span>Richiedi Preventivo Gratuito</span>
                <span className="text-sm shrink-0">&rarr;</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
