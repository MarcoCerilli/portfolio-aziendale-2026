import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowTopRightOnSquareIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { FiPlay } from "react-icons/fi";
import type { DemoProduct } from "@/types/vercel";
import { categories } from "@/data/projects";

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
  if (c.includes("landing") || c.includes("vetrina")) {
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
  if (t.includes("php") || t.includes("crm")) return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (t.includes("stripe") || t.includes("framer")) return "bg-purple-50 text-purple-700 border-purple-200";
  if (t.includes("supabase") || t.includes("neon") || t.includes("postgres") || t.includes("node")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (t.includes("shopify")) return "bg-lime-50 text-lime-700 border-lime-200";
  if (t.includes("word") || t.includes("wp")) return "bg-sky-50 text-sky-700 border-sky-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
};

function DemoProjectCard({ product }: { product: DemoProduct }) {
  const hasLink = Boolean(product.url && product.url.trim().length > 0);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative w-[86vw] max-w-[360px] sm:w-[400px] md:w-[450px] lg:w-[480px] shrink-0 snap-start bg-white text-slate-900 rounded-3xl border border-slate-200 hover:border-indigo-300 flex flex-col hover:-translate-y-1.5 transition-all duration-300 select-none shadow-lg shadow-slate-200/70 hover:shadow-xl overflow-hidden"
    >
      {/* PREVIEW SCREENSHOT */}
      {hasLink ? (
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Esplora la demo di ${product.name}`}
          className="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden block group/preview border-b border-slate-200 cursor-pointer"
        >
          <img
            src={product.image || "/projects/coming-soon.svg"}
            alt={`Anteprima di ${product.name}`}
            width="600"
            height="375"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/projects/coming-soon.svg";
            }}
            className="w-full h-full object-contain object-top block transition-transform duration-700 group-hover/preview:scale-105"
          />

          <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Demo Live
            </span>
          </div>

          <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center mb-1.5 shadow-xl translate-y-4 group-hover/preview:translate-y-0 transition-transform duration-300">
              <FiPlay className="w-4 h-4 text-white ml-0.5" />
            </div>
            <span className="text-white font-bold text-[11px] uppercase tracking-widest translate-y-4 group-hover/preview:translate-y-0 transition-transform duration-300 delay-75">
              Esplora Live
            </span>
          </div>
        </a>
      ) : (
        <div className="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden block border-b border-slate-200 cursor-default">
          <img
            src={product.image || "/projects/coming-soon.svg"}
            alt={`Anteprima di ${product.name}`}
            width="600"
            height="375"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/projects/coming-soon.svg";
            }}
            className="w-full h-full object-contain object-top block"
          />

          <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/90 backdrop-blur-md text-slate-200 text-[10px] font-bold uppercase tracking-widest shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Concept Demo
            </span>
          </div>
        </div>
      )}

      {/* BODY */}
      <div className="p-4 sm:p-6 flex flex-col grow bg-white text-slate-900">
        <div className="mb-2.5">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border mb-1.5 ${getCategoryBadgeClass(product.category)}`}>
            {product.category}
          </span>
          <h3 className="text-base font-bold text-slate-950 tracking-tight leading-tight group-hover:text-indigo-700 transition-colors">
            {product.name}
          </h3>
        </div>

        {product.features && product.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
            {product.features.map((f, i) => (
              <span key={i} className={`px-2 py-0.5 rounded-md text-[10px] font-medium uppercase tracking-wider border ${getTechBadgeClass(f)}`}>
                {f}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-end">
          {hasLink ? (
            <motion.a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Apri ${product.name}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-indigo-500 transition-all cursor-pointer"
            >
              Esplora
              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-white" />
            </motion.a>
          ) : (
            <span className="inline-flex items-center px-3 py-1.5 bg-slate-100 text-slate-600 font-semibold text-xs rounded-xl border border-slate-200 cursor-default">
              Architettura Collaudata
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface DemoProjectsGridProps {
  products: DemoProduct[];
}

export default function DemoProjectsGrid({ products }: DemoProjectsGridProps) {
  const [filter, setFilter] = useState<string>("Tutti");
  const scrollRef = useRef<HTMLDivElement>(null);

  const canonicalCats = categories.filter(
    (cat) => cat !== "Tutti" && products.some((p) => p.category === cat),
  );
  const extraCats = Array.from(new Set(products.map((p) => p.category))).filter(
    (cat) => !canonicalCats.includes(cat as (typeof canonicalCats)[number]),
  );
  const filterCategories = ["Tutti", ...canonicalCats, ...extraCats];

  const filtered = products.filter((p) => (filter === "Tutti" ? true : p.category === filter));

  const getCategoryCount = (cat: string) =>
    cat === "Tutti" ? products.length : products.filter((p) => p.category === cat).length;

  const scroll = (dir: "left" | "right") => {
    const c = scrollRef.current;
    if (!c) return;
    const firstCard = c.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : c.clientWidth;
    c.scrollBy({ left: dir === "left" ? -cardWidth : cardWidth, behavior: "smooth" });
  };

  if (products.length === 0) return null;

  return (
    <div aria-label="Progetti Demo Live" className="w-full py-2">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center mb-10 space-y-3 px-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-indigo-200 text-xs font-bold uppercase tracking-widest text-indigo-700 shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Sistemi Pronti da Personalizzare
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
          Demo Interattive{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
            Live
          </span>
        </h2>
        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Esplora i motori completi già collaudati per ristorazione, hospitality, real estate, e-commerce e gestionali: pronti per essere personalizzati sul tuo brand.
        </p>

        {/* Filtri con conteggio */}
        <div className="w-full pt-3 flex justify-center">
          <div className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 sm:gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-xs max-w-full overflow-x-auto scrollbar-none">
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
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100 font-bold"
                }`}
              >
                {cat} ({getCategoryCount(cat)})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel wrapper */}
      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 overflow-visible group/carousel">
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Demo precedente"
          className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200 active:scale-90 focus:outline-none cursor-pointer items-center justify-center"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Demo successiva"
          className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-200 active:scale-90 focus:outline-none cursor-pointer items-center justify-center"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          tabIndex={0}
          aria-label="Elenco demo live"
          className="flex gap-5 sm:gap-6 overflow-x-auto overflow-y-visible py-5 px-1 snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing focus:outline-none w-full scrollbar-none"
        >
          {filtered.map((product, i) => (
            <DemoProjectCard key={`${product.id}-${i}`} product={product} />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mt-6 px-4 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 font-semibold tracking-wide text-xs shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Tutti i sistemi sono collaudati e pronti all&apos;attivazione
        </span>
      </div>
    </div>
  );
}
