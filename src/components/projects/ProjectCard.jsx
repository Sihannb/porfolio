import {
  ArrowUpRight,
  BarChart3,
  Database,
  Film,
  GitBranch,
  ShoppingCart,
  ShieldCheck,
} from "lucide-react";

// Affichage des icônes sans créer de composant dynamique pendant le rendu
function renderIcon(icon, size, className = "") {
  const props = {
    size,
    className,
    strokeWidth: 1.5,
  };

  switch (icon) {
    case "Film":
      return <Film {...props} />;

    case "BarChart2":
      return <BarChart3 {...props} />;

    case "ShoppingCart":
      return <ShoppingCart {...props} />;

    case "ShieldCheck":
      return <ShieldCheck {...props} />;

    default:
      return <Database {...props} />;
  }
}

export default function ProjectCard({ project, lang, featured = false }) {
  const title = project.name?.[lang] || project.name?.fr || "";

  const description =
    project.description?.[lang] || project.description?.fr || "";

  const tasks = project.tasks?.[lang] || project.tasks?.fr || [];

  const badge = project.badge?.[lang] || project.badge?.fr || "";

  return (
    <article
      className={`
        group relative overflow-hidden rounded-2xl border border-slate-800
        bg-slate-950/70 transition-all duration-300
        hover:-translate-y-1 hover:border-slate-700
        ${featured ? "lg:col-span-2" : ""}
      `}
    >
      {/* Image */}
      <div
        className={`
          relative overflow-hidden bg-slate-900
          ${featured ? "aspect-[16/8]" : "aspect-video"}
        `}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : "auto"}
            decoding="async"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            {renderIcon(project.icon, featured ? 48 : 40, "text-slate-600")}
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

        {/* Icon */}
        <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-950/80 text-slate-200 backdrop-blur">
          {renderIcon(project.icon, 18)}
        </div>

        {/* Featured badge */}
        {featured && (
          <div className="absolute right-5 top-5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400 backdrop-blur">
            {lang === "fr" ? "Projet principal" : "Main project"}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        {/* Badge */}
        {badge && (
          <span className="inline-flex rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-400">
            {badge}
          </span>
        )}

        {/* Title */}
        <h3
          className={`
            mt-4 font-bold tracking-tight text-white
            ${featured ? "text-2xl sm:text-3xl" : "text-xl"}
          `}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {description}
        </p>

        {/* Tasks */}
        {tasks.length > 0 && (
          <div className="mt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {lang === "fr" ? "Missions principales" : "Main responsibilities"}
            </p>

            <ul className="space-y-2">
              {tasks.slice(0, featured ? 6 : 4).map((task, index) => (
                <li
                  key={index}
                  className="flex gap-2 text-sm leading-relaxed text-slate-400"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies */}
        {project.tags?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => {
              const highlighted = [
                "React.js",
                "Node.js",
                "Express.js",
              ].includes(tag);

              return (
                <span
                  key={tag}
                  className={`
                    rounded-lg border px-2.5 py-1 text-xs
                    ${
                      highlighted
                        ? "border-blue-500/20 bg-blue-500/10 text-blue-400"
                        : "border-slate-800 bg-slate-900 text-slate-500"
                    }
                  `}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
            >
              {lang === "fr" ? "Voir le projet" : "View project"}
              <ArrowUpRight size={15} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-900 hover:text-white"
            >
              <GitBranch size={15} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
