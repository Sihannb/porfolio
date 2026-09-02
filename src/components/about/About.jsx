import Label from "../common/Label";
import Section from "../layout/Section";
import StatCard from "../common/StatCard";
import { data } from "../../data/porfolio";

export default function About({ lang }) {
  const stats = [
    {
      n: "3",
      label: lang === "fr" ? "mois d'expérience" : "months experience",
    },
    {
      n: "3+",
      label: lang === "fr" ? "projets réalisés" : "projects built",
    },
    {
      n: "12+",
      label: lang === "fr" ? "technologies utilisées" : "technologies used",
    },
    {
      n: "Full-Stack",
      label: lang === "fr" ? "orientation" : "focus",
    },
  ];

  return (
    <Section id="about" className="px-6 md:px-20 lg:px-32 py-24">
      {/* Section label */}
      <Label>{lang === "fr" ? "À propos" : "About"}</Label>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mt-10">
        {/* Text content */}
        <div className="max-w-2xl">
          {/* Title */}
          <h3 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight mb-6">
            {lang === "fr"
              ? "Développeur Full-Stack orienté solutions."
              : "A solution-oriented Full-Stack Developer."}
          </h3>

          {/* Description */}
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {data.about[lang]}
          </p>

          {/* Core stack */}
          <div className="flex flex-wrap gap-2.5 mt-7">
            {["React.js", "Node.js", "Express.js", "JavaScript"].map((tech) => (
              <span
                key={tech}
                className="
                    px-3 py-1.5
                    rounded-full
                    text-xs sm:text-sm
                    font-medium
                    text-slate-300
                    bg-white/[0.04]
                    border border-white/10
                    transition-colors duration-200
                    hover:border-blue-400/40
                    hover:text-blue-300
                  "
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2 mt-7 text-xs sm:text-sm text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

            {lang === "fr"
              ? "Ouvert aux opportunités en développement Full-Stack"
              : "Open to Full-Stack development opportunities"}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <StatCard
              key={`${stat.n}-${index}`}
              number={stat.n}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
