import { useState } from "react";

export default function XpItem({ xp, lang, last }) {
  const [hov, setHov] = useState(false);

  return (
    <div className="flex gap-6">

      {/* Timeline */}
      <div className="flex flex-col items-center pt-1 flex-shrink-0">
        
        {/* Node */}
        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,0.15)]" />

        {/* Line */}
        {!last && (
          <div className="w-px flex-1 bg-slate-800 mt-2" />
        )}
      </div>

      {/* Card */}
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className={`
          flex-1 p-5 rounded-xl transition-all duration-300
          border backdrop-blur-sm
          ${hov
            ? "bg-slate-900/70 border-slate-700 shadow-lg -translate-y-1"
            : "bg-transparent border-transparent"
          }
        `}
      >

        {/* Header */}
        <div className="flex justify-between items-start gap-3 mb-2 flex-wrap">

          <h3 className="text-white font-semibold text-base md:text-lg">
            {xp.title[lang]}
          </h3>

          <span className="text-[11px] font-mono text-blue-400 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            {xp.date[lang]}
          </span>
        </div>

        {/* Company */}
        <p className="text-sm text-blue-400 mb-3">
          {xp.company[lang]}
        </p>

        {/* Tasks */}
        {xp.tasks[lang]?.length > 0 && (
          <ul className="space-y-2">
            {xp.tasks[lang].map((t, i) => (
              <li
                key={i}
                className="text-sm text-slate-400 flex gap-2"
              >
                <span className="text-blue-400">›</span>
                {t}
              </li>
            ))}
          </ul>
        )}

        {/* Tools */}
        {xp.tools && (
          <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-500 font-mono">
            <span className="text-blue-400">stack:</span> {xp.tools}
          </div>
        )}
      </div>
    </div>
  );
}