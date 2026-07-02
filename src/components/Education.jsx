import { useState } from "react";
import Label from "./common/Label";
import Section from "./layout/Section";

const education = [
  {
    id: "current",
    year: "2025",
    status: { fr: "En cours", en: "In progress" },
    statusColor: "blue",
    degree: {
      fr: "3ème année Licence — Développement Web",
      en: "3rd year Bachelor's — Web Development",
    },
    school: "Université Saint Vincent de Paul Akamasoa",
    detail: { fr: null, en: null },
    skills: {
      fr: ["Développement full-stack", "Architecture logicielle", "Gestion de projet", "Bases de données avancées"],
      en: ["Full-stack development", "Software architecture", "Project management", "Advanced databases"],
    },
  },
  {
    id: "dts",
    year: "2024 – 2025",
    status: { fr: "DTS obtenu", en: "DTS earned" },
    statusColor: "indigo",
    degree: {
      fr: "Diplôme DTS en Informatique",
      en: "DTS Diploma in Computer Science",
    },
    school: "Université Saint Vincent de Paul Akamasoa",
    detail: { fr: "Mention Très bien", en: "High honors" },
    skills: {
      fr: ["Algorithmique", "Programmation web", "Systèmes & réseaux", "Analyse de données"],
      en: ["Algorithms", "Web programming", "Systems & networks", "Data analysis"],
    },
  },
];

const colorMap = {
  blue: {
    tab: "bg-blue-500",
    text: "text-blue-400",
    pill: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    iconBg: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    glow: "group-hover:shadow-[0_0_30px_-8px_rgba(59,130,246,0.5)]",
    chip: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  },
  indigo: {
    tab: "bg-indigo-500",
    text: "text-indigo-400",
    pill: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    iconBg: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
    glow: "group-hover:shadow-[0_0_30px_-8px_rgba(99,102,241,0.5)]",
    chip: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  },
};

function EducationRow({ item, lang }) {
  const [open, setOpen] = useState(false);
  const c = colorMap[item.statusColor];

  return (
    <div
      className={`group relative px-6 md:px-8 py-6 transition-all duration-300 hover:bg-slate-800/40 ${c.glow}`}
    >
      {/* onglet coloré */}
      <span
        className={`absolute left-0 top-0 bottom-0 w-1 ${c.tab} scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center`}
      />

      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
        {/* icône diplôme */}
        <div
          className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center border ${c.iconBg}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M22 10 12 5 2 10l10 5 10-5Z" />
            <path d="M6 12v5c0 1.5 2.5 3 6 3s6-1.5 6-3v-5" />
          </svg>
        </div>

        {/* année */}
        <div className="md:w-28 shrink-0">
          <span className="font-mono text-sm text-slate-500 tracking-wide">
            {item.year}
          </span>
        </div>

        {/* contenu */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap mb-1.5">
            <h3 className="text-white font-semibold text-base md:text-lg leading-snug">
              {item.degree[lang]}
            </h3>
            <span
              className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border shrink-0 ${c.pill}`}
            >
              {item.status[lang]}
            </span>
          </div>

          <p className="text-sm text-slate-400">
            {item.school}
            {item.detail[lang] && (
              <>
                <span className="text-slate-700 mx-2">·</span>
                <span className={c.text}>{item.detail[lang]}</span>
              </>
            )}
          </p>
        </div>

        {/* bouton toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`shrink-0 self-start md:self-center flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg border transition ${
            open
              ? "bg-slate-800 border-slate-700 text-white"
              : "border-slate-700 text-slate-400 hover:text-white hover:border-slate-600"
          }`}
        >
          {lang === "fr" ? "Programme" : "Program"}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* détail dépliable */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pl-0 md:pl-[6.5rem] flex flex-wrap gap-2 pb-1">
            {item.skills[lang].map((skill) => (
              <span
                key={skill}
                className={`text-[11px] font-mono px-2.5 py-1 rounded-md border ${c.chip}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Education({ lang }) {
  return (
    <Section id="education" className="px-6 md:px-20 lg:px-32 py-24">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-2">
        <Label>
          {lang === "fr" ? "Parcours académiques" : "Academic background"}
        </Label>

        
         <a href="/cv.pdf"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" />
          </svg>
          {lang === "fr" ? "Télécharger le CV" : "Download CV"}
        </a>
      </div>

      <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl overflow-hidden divide-y divide-slate-800">
        {education.map((item) => (
          <EducationRow key={item.id} item={item} lang={lang} />
        ))}
      </div>
    </Section>
  );
}