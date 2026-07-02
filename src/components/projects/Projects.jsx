import { data } from "../../data/porfolio";
import Label from "../common/Label";
import Section from "../layout/Section";
import ProjectCard from "./ProjectCard";

export default function Projects({ lang }) {
  return (
    <Section
      id="projects"
      className="px-6 md:px-20 lg:px-32 py-20"
    >
      {/* Label */}
      <Label>
        {lang === "fr" ? "Projets" : "Projects"}
      </Label>

      {/* Grid */}
      <div
        className="
          grid gap-6
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          mt-10
        "
      >
        {data.projects.map((p, i) => (
          <ProjectCard key={i} project={p} lang={lang} />
        ))}
      </div>
    </Section>
  );
}