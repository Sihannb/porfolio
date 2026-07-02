import { data } from "../../data/porfolio";
import Label from "../common/Label";
import Section from "../layout/Section";
import XpItem from "./XpItem";

export default function Experience({ lang }) {
  return (
    <Section
      id="experience"
      className="px-6 md:px-20 lg:px-32 py-20"
    >
      <Label>
        {lang === "fr" ? "Expérience" : "Experience"}
      </Label>

      <div className="mt-10 space-y-6">
        {data.experience.map((xp, i) => (
          <XpItem
            key={i}
            xp={xp}
            lang={lang}
            last={i === data.experience.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}