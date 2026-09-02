import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Database,
  Github,
  ShoppingCart,
  ShieldCheck,
} from "lucide-react";

export default function ProjectCard({ project, lang, featured = false }) {
  const [hov, setHov] = useState(false);

  const isFr = lang === "fr";
  const isPersonal = project.badgeType === "personal";

  const getIcon = () => {
    switch (project.icon) {
      case "BarChart2":
        return <BarChart3 size={22} />;

      case "ShoppingCart":
        return <ShoppingCart size={22} />;

      case "ShieldCheck":
        return <ShieldCheck size={22} />;

      default:
        return <Database size={22} />;
    }
  };

  const projectTasks = project.tasks?.[lang] || [];
  const projectTags = project.tags || [];

  return (
    <article
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className={`
        group relative overflow-hidden
        rounded-2xl
        border
        bg-slate-900/50
        backdrop-blur-xl
        transition-all duration-300
        ${
          hov
            ? "border-blue-500/40 shadow-2xl shadow-blue-950/10 -translate-y-1"
            : "border-slate-800"
        }
      `}
    >
      {/* =====================================================
          FEATURED GLOW
      ===================================================== */}
      {featured && (
        <div className="absolute -top-32 -right-32 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />
      )}

      {/* =====================================================
          FEATURED LABEL
      ===================================================== */}
      {featured && (
        <div className="absolute top-5 right-5 z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] sm:text-[11px] font-mono text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />

            {isFr ? "Projet principal" : "Featured project"}
          </span>
        </div>
      )}

      <div
        className={`
          grid
          ${featured ? "lg:grid-cols-[1.05fr_0.95fr]" : "md:grid-cols-[0.9fr_1.1fr]"}
        `}
      >
        {/* =====================================================
            IMAGE
        ===================================================== */}
        {project.image && (
          <div
            className={`
              relative overflow-hidden
              ${featured ? "lg:min-h-[430px]" : "md:min-h-[320px]"}
              bg-slate-950
            `}
          >
            <img
              src={project.image}
              alt={project.name?.[lang]}
              loading="lazy"
              className="
                absolute inset-0
                w-full h-full
                object-cover object-top
                transition-transform duration-700
                group-hover:scale-105
              "
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

            {/* Project type */}
            <div className="absolute bottom-5 left-5">
              <span
                className={`
                  inline-flex
                  px-3 py-1.5
                  rounded-full
                  border
                  text-[10px] sm:text-[11px]
                  font-mono
                  ${
                    isPersonal
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                  }
                `}
              >
                {project.badge?.[lang]}
              </span>
            </div>
          </div>
        )}

        {/* =====================================================
            CONTENT
        ===================================================== */}
        <div className="relative p-6 sm:p-7 lg:p-8 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div
              className="
                w-11 h-11
                rounded-xl
                flex items-center justify-center
                text-blue-400
                bg-blue-500/10
                border border-blue-500/20
                flex-shrink-0
              "
            >
              {getIcon()}
            </div>

            {!project.image && (
              <span
                className={`
                  text-[10px] font-mono px-3 py-1.5 rounded-full border
                  ${
                    isPersonal
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                  }
                `}
              >
                {project.badge?.[lang]}
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            className={`
              mt-5
              font-bold
              text-white
              leading-tight
              ${featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}
            `}
          >
            {project.name?.[lang]}
          </h3>

          {/* Description */}
          <p
            className={`
              mt-4
              text-sm
              text-slate-400
              leading-relaxed
              ${featured ? "max-w-2xl" : ""}
            `}
          >
            {project.description?.[lang]}
          </p>

          {/* =================================================
              TASKS
          ================================================= */}
          {projectTasks.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-[10px] uppercase tracking-[0.18em] font-semibold text-slate-500">
                {isFr ? "Points clés" : "Key points"}
              </p>

              <ul
                className={`
                  grid gap-x-6 gap-y-2
                  ${featured ? "sm:grid-cols-2" : "grid-cols-1"}
                `}
              >
                {projectTasks.map((task, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* =================================================
              TECHNOLOGIES
          ================================================= */}
          {projectTags.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-[10px] uppercase tracking-[0.18em] font-semibold text-slate-500">
                {isFr ? "Technologies" : "Technologies"}
              </p>

              <div className="flex flex-wrap gap-2">
                {projectTags.map((tag) => {
                  const isCoreStack = [
                    "React.js",
                    "Node.js",
                    "Express.js",
                  ].includes(tag);

                  return (
                    <span
                      key={tag}
                      className={`
                        px-2.5 py-1.5
                        rounded-md
                        text-[10px] sm:text-[11px]
                        font-mono
                        border
                        transition-colors
                        ${
                          isCoreStack
                            ? "bg-blue-500/10 text-blue-300 border-blue-500/20"
                            : "bg-slate-800/60 text-slate-400 border-slate-700/70"
                        }
                      `}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* =================================================
              ACTIONS
          ================================================= */}
          {(project.demo || project.github) && (
            <div className="mt-auto pt-7 flex flex-wrap gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    px-4 py-2.5
                    rounded-lg
                    bg-blue-600
                    hover:bg-blue-500
                    text-white
                    text-sm
                    font-semibold
                    transition-colors
                  "
                >
                  {isFr ? "Voir le projet" : "View project"}

                  <ArrowUpRight size={15} />
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    px-4 py-2.5
                    rounded-lg
                    border border-slate-700
                    hover:border-slate-600
                    hover:bg-slate-800
                    text-slate-300
                    text-sm
                    font-semibold
                    transition-colors
                  "
                >
                  <Github size={15} />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
