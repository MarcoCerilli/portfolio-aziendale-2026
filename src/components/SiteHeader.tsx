import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ArrowRightIcon,
  MapPinIcon,
  ShoppingBagIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

const mainLinks = [
  { label: "Progetti", href: "/#progetti" },
  { label: "Demo Live", href: "/#demo" },
  { label: "Soluzioni", href: "/#pacchetti" },
  { label: "Metodo", href: "/#metodo" },
  { label: "FAQ", href: "/#faq" },
];

const serviceLinks = [
  {
    label: "Siti Web Terracina & Latina",
    description: "SEO locale, velocità < 0,8s e contatti diretti sul territorio.",
    href: "/siti-web-terracina-latina",
    icon: MapPinIcon,
  },
  {
    label: "Realizzazione E-Commerce",
    description: "Shopify, WooCommerce o Next.js custom per vendere online.",
    href: "/realizzazione-ecommerce",
    icon: ShoppingBagIcon,
  },
  {
    label: "Booking Hotel & Ristoranti",
    description: "Prenotazioni dirette senza commissioni del 15–20%.",
    href: "/booking-hotel-ristoranti",
    icon: CalendarDaysIcon,
  },
];

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsServicesOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleOpenChat = () => {
    setIsMobileOpen(false);
    setIsServicesOpen(false);
    window.dispatchEvent(new Event("open-chat"));
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top architectural hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-indigo-600 via-violet-500 to-indigo-600" />

      {/* Main bar */}
      <div
        className={`bg-white/92 backdrop-blur-xl border-b border-slate-200/80 transition-shadow duration-200 ${
          isScrolled ? "shadow-sm shadow-slate-900/5" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Logo + typographic territory note */}
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="/"
              className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
              aria-label="M Solutions Web"
            >
              <img
                src="/images/logo.png"
                alt="M Solutions Web"
                className="h-7 sm:h-9 md:h-10 w-auto object-contain"
                width="210"
                height="40"
              />
            </a>
            <div className="hidden lg:flex items-center gap-2.5 pl-4 border-l border-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-600 tracking-tight whitespace-nowrap">
                Terracina &amp; Remoto
              </span>
            </div>
          </div>

          {/* Center: Desktop architectural links + Servizi dropdown */}
          <nav aria-label="Navigazione principale" className="hidden md:flex items-center gap-6 lg:gap-7">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={isServicesOpen}
                onClick={() => setIsServicesOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors cursor-pointer py-2"
              >
                <span>Servizi</span>
                <ChevronDownIcon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isServicesOpen ? "rotate-180 text-indigo-600" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full pt-1 w-72 z-50"
                  >
                    <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 p-2 space-y-1">
                      {serviceLinks.map((service) => {
                        const Icon = service.icon;
                        return (
                          <a
                            key={service.href}
                            href={service.href}
                            onClick={() => setIsServicesOpen(false)}
                            className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-slate-50 transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                                {service.label}
                              </div>
                              <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                {service.description}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {mainLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Desktop CTA & Mobile actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenChat}
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 text-xs font-black uppercase tracking-wider shadow-sm shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <span>Consulenza Gratuita</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleOpenChat}
              className="md:hidden inline-flex items-center rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-[11px] font-black uppercase tracking-wide shadow-sm shadow-indigo-600/20 cursor-pointer"
            >
              Preventivo
            </button>

            <button
              type="button"
              aria-label={isMobileOpen ? "Chiudi menu" : "Apri menu"}
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 p-2 text-slate-800 transition-colors cursor-pointer"
            >
              {isMobileOpen ? (
                <XMarkIcon className="w-5 h-5" />
              ) : (
                <Bars3Icon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-down architectural drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-b border-slate-200 bg-white/98 backdrop-blur-2xl shadow-2xl shadow-slate-900/10"
          >
            <div className="max-w-7xl mx-auto px-4 py-5 space-y-5 max-h-[calc(100dvh-4.25rem)] overflow-y-auto">
              {/* Navigazione */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 px-2">
                  Navigazione
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {mainLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200/70 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Servizi Dedicati */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 px-2">
                  Servizi Dedicati
                </p>
                <div className="space-y-1.5">
                  {serviceLinks.map((service) => {
                    const Icon = service.icon;
                    return (
                      <a
                        key={service.href}
                        href={service.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-slate-50 hover:bg-indigo-50 border border-slate-200/70 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-indigo-600 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {service.label}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {service.description}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Full-width Indigo CTA */}
              <button
                type="button"
                onClick={handleOpenChat}
                className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-widest shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Richiedi Consulenza Gratuita</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
