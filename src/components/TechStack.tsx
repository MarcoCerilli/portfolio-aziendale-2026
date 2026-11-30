import { motion, type Variants } from "framer-motion";
import {
  SiAstro,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPhp,
  SiNeon,
  SiSupabase,
  SiWordpress,
  SiShopify,
  SiDocker,
  SiVercel,
  SiGithub,
  SiPostgresql,
  SiRedis,
} from "react-icons/si";
import { GrMysql } from "react-icons/gr";

interface Technology {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const technologies: Technology[] = [
  { name: "Astro", icon: SiAstro, color: "text-[#FF5D01]" },
  { name: "React", icon: SiReact, color: "text-cyan-600" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "PHP", icon: SiPhp, color: "text-indigo-600" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-600" },
  { name: "Neon DB", icon: SiNeon, color: "text-emerald-600" },
  { name: "Supabase", icon: SiSupabase, color: "text-emerald-600" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "Shopify", icon: SiShopify, color: "text-lime-700" },
  { name: "WordPress", icon: SiWordpress, color: "text-[#21759B]" },
  { name: "Vercel", icon: SiVercel, color: "text-slate-900" },
  { name: "GitHub", icon: SiGithub, color: "text-slate-900" },
  { name: "Docker", icon: SiDocker, color: "text-[#2496ED]" },
  { name: "Redis", icon: SiRedis, color: "text-[#DC382D]" },
  { name: "MySQL", icon: GrMysql, color: "text-sky-700" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.35 },
  },
};

const TechStack = () => {
  return (
    <div id="tecnologie" aria-label="Stack Tecnologico e Strumenti" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Titolo Sezione */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-indigo-700 mb-3 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" aria-hidden="true" />
              Stack Tecnologico
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Strumenti &amp; Architetture{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Core
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 font-normal">
            Architetture moderne, serverless, PHP e database ad alte performance
          </p>
        </div>

        {/* Griglia Card Tecnologie */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-3.5 md:gap-4"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-4 rounded-2xl border border-slate-200 bg-white hover:border-indigo-300 hover:scale-[1.02] shadow-xs hover:shadow-sm transition-all duration-300 cursor-default"
            >
              <div className="p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200 group-hover:scale-110 transition-transform duration-300 shrink-0" aria-hidden="true">
                <tech.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${tech.color}`} />
              </div>
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-bold text-slate-800 tracking-tight block truncate">
                  {tech.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechStack;
