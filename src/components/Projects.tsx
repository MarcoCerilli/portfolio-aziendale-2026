import { useState, useRef } from "react";
import {
  ArrowTopRightOnSquareIcon,
  EyeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

import { projectsList, categories, type Project } from "@/data/projects";

const getCategoryBadgeClass = (cat: string) => {
  const c = cat.toLowerCase();
  if (c.includes("e-commerce") || c.includes("shop")) {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }
  if (c.includes("sistemi") || c.includes("saas") || c.includes("app") || c.includes("software")) {
    return "bg-indigo-50 text-indigo-700 border-indigo-200";
  }
  if (c.includes("booking") || c.includes("ristoranti") || c.includes("food") || c.includes("b&b")) {
    return "bg-amber-50 text-amber-700 border-amber-200";
  }
  if (c.includes("immobiliare") || c.includes("luxury") || c.includes("hotel")) {
    return "bg-purple-50 text-purple-700 border-purple-200";
  }
  if (c.includes("landing") || c.includes("vetrina") || c.includes("corporate")) {
    return "bg-sky-50 text-sky-700 border-sky-200";
  }
  return "bg-slate-100 text-slate-700 border-slate-200";
};

const getTechBadgeClass = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes("astro")) return "bg-orange-50 text-orange-700 border-orange-200";
  if (t.includes("react")) return "bg-cyan-50 text-cyan-700 border-cyan-200";
  if (t.includes("next")) return "bg-slate-100 text-slate-800 border-slate-200";
  if (t.includes("tailwind") || t.includes("css")) return "bg-teal-50 text-teal-700 border-teal-200";
  if (t.includes("type") || t.includes("ts") || t.includes("docker")) return "bg-blue-50 text-blue-700 border-blue-200";
  if (t.includes("php") || t.includes("crm") || t.includes("portale")) return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (t.includes("stripe") || t.includes("framer")) return "bg-purple-50 text-purple-700 border-purple-200";
  if (t.includes("supabase") || t.includes("neon") || t.includes("postgres") || t.includes("node") || t.includes("seo")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (t.includes("shopify")) return "bg-lime-50 text-lime-700 border-lime-200";
  if (t.includes("word") || t.includes("wp")) return "bg-sky-50 text-sky-700 border-sky-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasLiveLink = project.link && project.link !== "#";

  return (
    <article
      aria-label={project.title}
      className="relative w-[86vw] max-w-[360px] sm:w-[400px] md:w-[450px] lg:w-[480px] shrink-0 snap-start bg-white text-slate-900 rounded-3xl border border-slate-200 hover:border-indigo-300 flex flex-col hover:-translate-y-1.5 transition-all duration-300 group select-none shadow-lg shadow-slate-200/70 hover:shadow-xl overflow-hidden"
    >
      {/* PREVIEW SCREENSHOT */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-950 border-b border-slate-200">
        <img
          src={project.image}
          alt={`Anteprima del progetto ${project.title}`}
          width="600"
          height="375"
          loading={index < 3 ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={`w-full h-full ${project.imageFit === "contain" ? "object-contain object-center" : "object-cover object-top"} block transition-transform duration-700 group-hover:scale-105`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/projects/coming-soon.svg";
          }}
        />

        {/* Status Badge in overlay */}
        <div className="absolute top-3 right-3 z-10 pointer-events-none">
          {project.status === "online" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Live
            </span>
          )}
          {project.status === "demo" && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-950/90 backdrop-blur-md text-slate-200 text-[10px] font-bold uppercase tracking-widest shadow-md">
              Demo
            </span>
          )}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {hasLiveLink ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Apri ${project.title}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs uppercase tracking-wider shadow-xl hover:bg-indigo-500 translate-y-2 group-hover:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              <EyeIcon className="w-4 h-4 text-white" aria-hidden="true" />
              Apri Progetto
            </a>
          ) : (
            <span className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-900 text-slate-200 font-bold text-xs uppercase tracking-wider border border-slate-700">
              Progetto Riservato
            </span>
          )}
        </div>
      </div>

      {/* BODY */}
      <div className="p-4 sm:p-6 flex flex-col grow bg-white text-slate-900">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border mb-2.5 self-start ${getCategoryBadgeClass(project.category)}`}>
          {project.category}
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-950 tracking-tight leading-snug mb-1.5 group-hover:text-indigo-700 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 grow font-normal">
          {project.description}
        </p>

        {/* Footer */}
        <div className="pt-3.5 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag} className={`px-2 py-0.5 rounded-md text-[10px] font-medium uppercase tracking-wider border ${getTechBadgeClass(tag)}`}>
                {tag}
              </span>
            ))}
          </div>
          {hasLiveLink && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-all shrink-0 cursor-pointer shadow-sm"
              aria-label={`Visita ${project.title}`}
            >
              Vedi
              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsCarousel() {
  const [filter, setFilter] = useState<string>("Tutti");
  const scrollRef = useRef<HTMLDivElement>(null);

  const liveProjects = projectsList.filter((p) => p.status !== "demo");
  const filteredProjects = liveProjects.filter((p) => (filter === "Tutti" ? true : p.category === filter));

  const scroll = (dir: "left" | "right") => {
    const c = scrollRef.current;
    if (!c) return;
    const firstCard = c.querySelector("article") as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : c.clientWidth;
    c.scrollBy({ left: dir === "left" ? -cardWidth : cardWidth, behavior: "smooth" });
  };

  const filterCategories = categories.filter(
    (category) => category === "Tutti" || liveProjects.some((project) => project.category === category),
  );

  const getCategoryCount = (cat: string) =>
    cat === "Tutti" ? liveProjects.length : liveProjects.filter((p) => p.category === cat).length;

  return (
    <div aria-label="Portfolio Progetti" className="w-full py-2">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center mb-10 space-y-3 px-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold uppercase tracking-widest text-indigo-700">
          Case Studies &amp; Lavori Realizzati
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
          Progetti{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
            Selezionati
          </span>
        </h2>
        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-normal">
          Soluzioni reali attive per aziende, studi professionali, e-commerce e strutture ricettive: codice su misura, caricamento immediato e nessuna dipendenza da template lenti.
        </p>

        {/* Filtri Chiari ad alto contrasto con conteggio */}
        <div className="w-full pt-3 flex justify-center">
          <div className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 sm:gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 shadow-xs max-w-full overflow-x-auto scrollbar-none">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  scrollRef.current?.scrollTo({ left: 0 });
                }}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wide transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-black"
                    : "text-slate-700 font-bold hover:text-slate-950 hover:bg-white"
                }`}
              >
                {cat} ({getCategoryCount(cat)})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel container */}
      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 overflow-visible group/carousel">
        {/* Freccia Sinistra */}
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Progetto precedente"
          className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200 active:scale-90 focus:outline-none cursor-pointer items-center justify-center"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>

        {/* Freccia Destra */}
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Progetto successivo"
          className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200 active:scale-90 focus:outline-none cursor-pointer items-center justify-center"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        {/* Scroll container */}
        <div
          ref={scrollRef}
          tabIndex={0}
          aria-label="Elenco progetti"
          className="flex gap-5 sm:gap-6 overflow-x-auto overflow-y-visible py-5 px-1 snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing focus:outline-none w-full scrollbar-none"
        >
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500 text-sm">Nessun progetto in questa categoria.</p>
        </div>
      )}

      {/* Nota qualitativa sartoriale sotto */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mt-6 px-4 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-semibold tracking-wide text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Tutti i progetti includono codice proprietario 100% senza canoni mensili obbligatori
        </span>
      </div>
    </div>
  );
}
