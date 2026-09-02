import { useState } from "react";

import Label from "./common/Label";
import Section from "./layout/Section";

const education = [
  {
    id: "licence",

    year: "2025 – 2026",

    status: {
      fr: "En cours",
      en: "In progress",
    },

    statusColor: "blue",

    degree: {
      fr: "Licence — Développement Web & Mobile",
      en: "Bachelor's Degree — Web & Mobile Development",
    },

    school: "Université Saint Vincent de Paul Akamasoa",

    detail: {
      fr: null,
      en: null,
    },

    skills: {
      fr: [
        "Développement Full-Stack",
        "Développement Web & Mobile",
        "Bases de données",
        "Conception d'applications",
      ],

      en: [
        "Full-Stack development",
        "Web & mobile development",
        "Databases",
        "Application design",
      ],
    },
  },

  {
    id: "dts",

    year: "2024 – 2025",

    status: {
      fr: "DTS obtenu",
      en: "DTS earned",
    },

    statusColor: "indigo",

    degree: {
      fr: "DTS — Informatique, Développement Web",
      en: "DTS — Computer Science, Web Development",
    },

    school: "Université Saint Vincent de Paul Akamasoa",

    detail: {
      fr: "Mention Très bien",
      en: "High honors",
    },

    skills: {
      fr: [
        "Algorithmique",
        "Programmation web",
        "Bases de données",
        "Systèmes & réseaux",
      ],

      en: [
        "Algorithms",
        "Web programming",
        "Databases",
        "Systems & networking",
      ],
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

  const isFr = lang === "fr";

  const skills = item.skills?.[lang] || [];

  return (
    <div
      className={`
        group relative
        px-5 sm:px-6 md:px-8
        py-6
        transition-all duration-300
        hover:bg-slate-800/40
        ${c.glow}
      `}
    >
      {/* =====================================================
          COLOR INDICATOR
      ===================================================== */}
      <span
        className={`
          absolute left-0 top-0 bottom-0
          w-1
          ${c.tab}
          scale-y-0
          group-hover:scale-y-100
          transition-transform duration-300
          origin-center
        `}
      />

      <div
        className="
          flex flex-col
          md:flex-row
          md:items-center
          gap-4 md:gap-6
        "
      >
        {/* ===================================================
            DEGREE ICON
        =================================================== */}
        <div
          className={`
            w-11 h-11
            sm:w-12 sm:h-12
            shrink-0
            rounded-xl
            flex items-center justify-center
            border
            ${c.iconBg}
          `}
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M22 10 12 5 2 10l10 5 10-5Z" />
            <path d="M6 12v5c0 1.5 2.5 3 6 3s6-1.5 6-3v-5" />
          </svg>
        </div>

        {/* ===================================================
            YEAR
        =================================================== */}
        <div className="md:w-28 shrink-0">
          <span className="font-mono text-xs sm:text-sm text-slate-500 tracking-wide">
            {item.year}
          </span>
        </div>

        {/* ===================================================
            MAIN CONTENT
        =================================================== */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-wrap mb-1.5">
            <h3 className="text-white font-semibold text-base md:text-lg leading-snug">
              {item.degree?.[lang]}
            </h3>

            <span
              className={`
                text-[10px] sm:text-[11px]
                font-mono
                px-2.5 py-1
                rounded-full
                border
                shrink-0
                ${c.pill}
              `}
            >
              {item.status?.[lang]}
            </span>
          </div>

          <p className="text-sm text-slate-400">
            {item.school}

            {item.detail?.[lang] && (
              <>
                <span className="text-slate-700 mx-2">·</span>

                <span className={c.text}>{item.detail[lang]}</span>
              </>
            )}
          </p>
        </div>

        {/* ===================================================
            TOGGLE
        =================================================== */}
        {skills.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className={`
              shrink-0
              self-start md:self-center
              flex items-center gap-1.5
              text-xs font-semibold
              px-3.5 py-2
              rounded-lg
              border
              transition-all duration-200
              ${
                open
                  ? "bg-slate-800 border-slate-700 text-white"
                  : "border-slate-700 text-slate-400 hover:text-white hover:border-slate-600"
              }
            `}
          >
            {isFr ? "Compétences" : "Skills"}

            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className={`
                transition-transform duration-300
                ${open ? "rotate-180" : ""}
              `}
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        )}
      </div>

      {/* =====================================================
          SKILLS EXPANSION
      ===================================================== */}
      <div
        className={`
          grid
          transition-all duration-300 ease-in-out
          ${
            open
              ? "grid-rows-[1fr] opacity-100 mt-4"
              : "grid-rows-[0fr] opacity-0"
          }
        `}
      >
        <div className="overflow-hidden">
          <div className="pl-0 md:pl-[6.5rem] flex flex-wrap gap-2 pb-1">
            {skills.map((skill) => (
              <span
                key={skill}
                className={`
                  text-[10px] sm:text-[11px]
                  font-mono
                  px-2.5 py-1
                  rounded-md
                  border
                  ${c.chip}
                `}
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
  const isFr = lang === "fr";

  return (
    <Section id="education" className="px-6 md:px-20 lg:px-32 py-20 md:py-24">
      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-2">
        <div>
          <Label>{isFr ? "Parcours académique" : "Academic background"}</Label>

          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            {isFr
              ? "Une formation orientée développement logiciel et conception d'applications web."
              : "An education focused on software development and web application design."}
          </p>
        </div>

        {/* ===================================================
            CV BUTTON
        =================================================== */}
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="
            self-start sm:self-auto
            inline-flex items-center justify-center gap-2
            px-4 py-2.5
            rounded-lg
            bg-blue-600
            hover:bg-blue-500
            text-white
            text-sm
            font-semibold
            transition-colors
            whitespace-nowrap
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 3v12" />
            <path d="m8 11 4 4 4-4" />
            <path d="M4 21h16" />
          </svg>

          {isFr ? "Voir mon CV" : "View my CV"}
        </a>
      </div>

      {/* =====================================================
          EDUCATION LIST
      ===================================================== */}
      <div
        className="
          mt-10
          rounded-2xl
          border border-slate-800
          bg-slate-900/60
          backdrop-blur-xl
          overflow-hidden
          divide-y divide-slate-800
        "
      >
        {education.map((item) => (
          <EducationRow key={item.id} item={item} lang={lang} />
        ))}
      </div>
    </Section>
  );
}
