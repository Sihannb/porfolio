import Label from "../common/Label";
import Section from "../layout/Section";
import StatCard from "../common/StatCard";
import { data } from "../../data/porfolio";

export default function About({ lang }) {
  return (
    <Section
      id="about"
      className="px-6 md:px-20 lg:px-32 py-24"
    >
      <Label>
        {lang === "fr" ? "À propos" : "About"}
      </Label>

      <div className="grid lg:grid-cols-2 gap-16 items-center mt-10">

        {/* Text content */}
        <div>

          {/* Title */}
          <h3 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight mb-6">
            {lang === "fr"
              ? "Construire des apps qui ont du sens."
              : "Building apps that matter."}
          </h3>

          {/* Paragraph */}
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {data.about[lang]}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">

          {[
            { n: "3", label: lang === "fr" ? "mois de stage" : "months internship" },
            { n: "2", label: lang === "fr" ? "projets réels" : "real projects" },
            { n: "12+", label: lang === "fr" ? "technologies" : "technologies" },
            { n: "100%", label: lang === "fr" ? "passionné" : "passionate" },
          ].map((s) => (
            <StatCard key={s.n} number={s.n} label={s.label} />
          ))}
        </div>
      </div>
    </Section>
  );
}