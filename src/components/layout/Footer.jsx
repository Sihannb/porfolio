import Section from "./Section";
import Label from "../common/Label";
import { data } from "../../data/porfolio";
import ContactLink from "../common/ContactLink";

export default function Footer({ lang }) {
  return (
    <Section id="contact" className="px-6 md:px-20 lg:px-32 py-20">
      <div className="border-t border-slate-800 pt-16">
        
        {/* Label */}
        <Label>Contact</Label>

        {/* Title */}
        <h3 className="text-white font-bold tracking-tight leading-tight mt-3 mb-4 text-3xl sm:text-4xl lg:text-5xl">
          {lang === "fr" ? "Travaillons ensemble." : "Let's work together."}
        </h3>

        {/* Subtitle */}
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg mb-10">
          {lang === "fr"
            ? "Disponible pour des opportunités de stage, emploi ou collaboration sur des projets."
            : "Available for internship, job opportunities or project collaborations."}
        </p>

        {/* Contact links */}
        <div className="flex flex-wrap gap-3 mb-14">
          <ContactLink
            icon="⇢"
            href={`mailto:${data.contact.email}`}
            label={data.contact.email}
            primary
          />
          <ContactLink
            icon="↗"
            href={data.contact.github}
            label="GitHub / Sihannb"
          />
          <ContactLink
            icon="✆"
            href={`tel:${data.contact.phones[0].replace(/\s/g, "")}`}
            label={data.contact.phones[0]}
          />
          <ContactLink
            icon="✆"
            href={`tel:${data.contact.phones[1].replace(/\s/g, "")}`}
            label={data.contact.phones[1]}
          />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-t border-slate-800 pt-6">
          
          <div className="text-xs font-mono text-slate-500">
            © 2025 — {data.name}
          </div>

          <div className="text-xs font-mono text-slate-500">
            {lang === "fr"
              ? "Conçu & développé par Hasimbola"
              : "Designed & built by Hasimbola"}
          </div>
        </div>
      </div>
    </Section>
  );
}