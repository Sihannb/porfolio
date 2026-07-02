import { useState } from "react";

export default function ProjectCard ({ project, lang }) {
  const [hov, setHov] = useState(false);

  const isPersonal = project.badgeType === "personal";

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className={`
        group relative rounded-2xl p-6 md:p-7 transition-all duration-300 cursor-pointer
        border bg-slate-900/60 backdrop-blur-xl
        hover:-translate-y-2 hover:shadow-2xl
        ${hov ? "border-blue-500/60" : "border-slate-800"}
      `}
    >
      {/* Image */}
      {project.image && (
        <div className="overflow-hidden rounded-xl mb-5">
          <img
            src={project.image}
            alt={project.name[lang]}
            className="w-full h-56 object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-5">

        {/* Icon */}
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl bg-blue-500/10 border border-blue-500/20">
          {project.icon === "BarChart2" ? "📊" : "🛒"}
        </div>

        {/* Badge */}
        <span
          className={`
            text-[11px] font-mono px-3 py-1 rounded-full border
            ${isPersonal
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              : "bg-blue-500/10 text-blue-400 border-blue-500/30"
            }
          `}
        >
          {project.badge[lang]}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-snug">
        {project.name[lang]}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-400 leading-relaxed mb-5">
        {project.description[lang]}
      </p>

      {/* Tasks */}
      <ul className="space-y-2 mb-6">
        {project.tasks[lang].map((task, index) => (
          <li key={index} className="flex gap-2 text-sm text-slate-400">
            <span className="text-blue-400 font-bold">✓</span>
            {task}
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-mono px-2 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 flex-wrap">

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 transition"
          >
            Voir le projet
          </a>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition"
          >
            Github
          </a>
        )}
      </div>
    </div>
  );
}