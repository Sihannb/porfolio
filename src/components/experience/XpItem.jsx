import { useState } from "react";
import { BriefcaseBusiness, ChevronRight } from "lucide-react";

export default function XpItem({ xp, lang, last }) {
  const [hov, setHov] = useState(false);

  const isFr = lang === "fr";
  const tasks = xp.tasks?.[lang] || [];

  return (
    <div className="flex gap-4 sm:gap-6">
      {/* =========================================================
          TIMELINE
      ========================================================= */}
      <div className="flex flex-col items-center pt-2 flex-shrink-0">
        {/* Node */}
        <div
          className={`
            relative z-10
            w-3 h-3 rounded-full
            bg-blue-500
            shadow-[0_0_0_5px_rgba(59,130,246,0.12)]
            transition-all duration-300
            ${hov ? "scale-125 shadow-[0_0_0_6px_rgba(59,130,246,0.18)]" : ""}
          `}
        />

        {/* Line */}
        {!last && (
          <div className="w-px flex-1 bg-gradient-to-b from-slate-700 to-slate-800 mt-2" />
        )}
      </div>

      {/* =========================================================
          EXPERIENCE CARD
      ========================================================= */}
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className={`
          relative flex-1
          p-5 sm:p-6
          rounded-2xl
          border
          backdrop-blur-sm
          transition-all duration-300
          ${
            hov
              ? "bg-slate-900/70 border-slate-700 shadow-xl shadow-blue-950/10 -translate-y-1"
              : "bg-slate-900/20 border-slate-800/70"
          }
        `}
      >
        {/* Subtle hover glow */}
        <div
          className={`
            absolute top-0 left-0 w-24 h-24
            bg-blue-500/5 blur-3xl
            pointer-events-none
            transition-opacity duration-300
            ${hov ? "opacity-100" : "opacity-0"}
          `}
        />

        <div className="relative">
          {/* =====================================================
              HEADER
          ===================================================== */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div
                className={`
                  flex-shrink-0
                  w-10 h-10
                  rounded-lg
                  flex items-center justify-center
                  border
                  transition-colors duration-300
                  ${
                    hov
                      ? "bg-blue-500/10 border-blue-500/20"
                      : "bg-slate-800/50 border-slate-700/50"
                  }
                `}
              >
                <BriefcaseBusiness size={18} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-white font-semibold text-base sm:text-lg leading-snug">
                  {xp.title?.[lang]}
                </h3>

                <p className="mt-1 text-sm text-blue-400 font-medium">
                  {xp.company?.[lang]}
                </p>
              </div>
            </div>

            {/* Date */}
            {xp.date?.[lang] && (
              <span className="self-start text-[10px] sm:text-[11px] font-mono text-blue-400 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 whitespace-nowrap">
                {xp.date[lang]}
              </span>
            )}
          </div>

          {/* =====================================================
              DESCRIPTION / TASKS
          ===================================================== */}
          {tasks.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-slate-500 font-semibold">
                {isFr ? "Missions principales" : "Key responsibilities"}
              </p>

              <ul className="space-y-3">
                {tasks.map((task, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed"
                  >
                    <ChevronRight
                      size={15}
                      className="mt-0.5 flex-shrink-0 text-blue-400"
                    />

                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* =====================================================
              TECH STACK
          ===================================================== */}
          {xp.tools && (
            <div className="mt-6 pt-4 border-t border-slate-800/80">
              <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                <span className="text-[10px] sm:text-xs font-mono text-blue-400 whitespace-nowrap">
                  stack:
                </span>

                <div className="flex flex-wrap gap-2">
                  {xp.tools.split(",").map((tool, i) => (
                    <span
                      key={`${tool}-${i}`}
                      className="
                        px-2.5 py-1
                        rounded-md
                        bg-slate-800/60
                        border border-slate-700/60
                        text-[10px] sm:text-xs
                        text-slate-400
                        font-mono
                      "
                    >
                      {tool.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
