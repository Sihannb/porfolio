import { data } from "../../data/porfolio";

import Label from "../common/Label";
import Section from "../layout/Section";
import ProjectCard from "./ProjectCard";

export default function Projects({ lang }) {
  const isFr = lang === "fr";

  return (
    <Section id="projects" className="px-6 md:px-20 lg:px-32 py-20 md:py-24">
      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="max-w-3xl">
        <Label>{isFr ? "Projets" : "Projects"}</Label>

        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          {isFr
            ? "Des projets qui démontrent mes compétences Full-Stack."
            : "Projects that demonstrate my Full-Stack skills."}
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
          {isFr
            ? "Voici une sélection de projets réalisés dans différents contextes, avec une attention particulière portée au développement frontend, backend, aux API et à la gestion des données."
            : "A selection of projects built in different contexts, with a focus on frontend, backend, APIs and data management."}
        </p>
      </div>

      {/* =====================================================
          PROJECTS
      ===================================================== */}
      {data.projects?.length > 0 && (
        <div className="mt-12 space-y-6">
          {data.projects.map((project, index) => (
            <ProjectCard
              key={`${project.name?.fr || "project"}-${index}`}
              project={project}
              lang={lang}
              featured={index === 0}
            />
          ))}
        </div>
      )}
    </Section>
  );
}
