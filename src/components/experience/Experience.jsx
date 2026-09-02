import { data } from "../../data/porfolio";

import Label from "../common/Label";
import Section from "../layout/Section";
import XpItem from "./XpItem";

export default function Experience({ lang }) {
  const isFr = lang === "fr";

  return (
    <Section id="experience" className="px-6 md:px-20 lg:px-32 py-20 md:py-24">
      {/* Section header */}
      <div className="max-w-3xl">
        <Label>{isFr ? "Expérience" : "Experience"}</Label>

        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          {isFr
            ? "Une première expérience concrète en développement web."
            : "Hands-on experience in web development."}
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
          {isFr
            ? "Une expérience en environnement professionnel qui m'a permis de participer à l'évolution d'une application web existante, de développer de nouvelles fonctionnalités et de concevoir des interfaces orientées données."
            : "A professional experience that allowed me to contribute to an existing web application, develop new features and build data-oriented interfaces."}
        </p>
      </div>

      {/* Experience timeline */}
      <div className="mt-12">
        {data.experience?.length > 0 ? (
          <div className="space-y-6">
            {data.experience.map((xp, i) => (
              <XpItem
                key={`${xp.company?.fr || "experience"}-${i}`}
                xp={xp}
                lang={lang}
                last={i === data.experience.length - 1}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-6 text-sm text-slate-500">
            {isFr
              ? "Aucune expérience disponible."
              : "No experience available."}
          </div>
        )}
      </div>
    </Section>
  );
}
