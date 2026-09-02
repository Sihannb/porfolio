import Section from "./Section";
import Label from "../common/Label";
import { data } from "../../data/porfolio";
import ContactLink from "../common/ContactLink";

import {
  ArrowUpRight,
  GitBranch,
  Mail,
  Phone,
  Code2,
} from "lucide-react";
export default function Footer({ lang }) {
  const currentYear = new Date().getFullYear();

  const phone = data.contact?.phones?.[0];

  return (
    <Section id="contact" className="px-6 md:px-20 lg:px-32 py-20 lg:py-24">
      <div className="border-t border-slate-800 pt-16">
        {/* =========================================================
            CONTACT HEADER
        ========================================================= */}
        <div className="max-w-3xl">
          <Label>{lang === "fr" ? "Contact" : "Contact"}</Label>

          <h3 className="mt-4 mb-5 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05] text-white">
            {lang === "fr"
              ? "Construisons quelque chose ensemble."
              : "Let's build something together."}
          </h3>

          <p className="max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-400">
            {lang === "fr"
              ? "Je suis ouvert aux opportunités de stage, aux projets Full-Stack et aux collaborations autour du développement web."
              : "I am open to internship opportunities, Full-Stack projects and collaborations in web development."}
          </p>
        </div>

        {/* =========================================================
            CONTACT LINKS
        ========================================================= */}
        <div className="mt-10 flex flex-wrap gap-3">
          {/* Email */}
          <ContactLink
            icon={<Mail size={16} />}
            href={`mailto:${data.contact.email}`}
            label={data.contact.email}
            primary
          />

          {/* GitHub */}
          <ContactLink
            icon={<GitBranch size={16} />}
            href={data.contact.github}
            label="GitHub / Sihannb"
          />

          {/* Phone */}
          {phone && (
            <ContactLink
              icon={<Phone size={16} />}
              href={`tel:${phone.replace(/\s/g, "")}`}
              label={phone}
            />
          )}
        </div>

        {/* =========================================================
            STACK / POSITIONING
        ========================================================= */}
        <div className="mt-14 rounded-2xl border border-slate-800 bg-slate-900/30 p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300">
                <Code2 size={18} />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  {lang === "fr"
                    ? "Développeur Full-Stack"
                    : "Full-Stack Developer"}
                </p>

                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  React.js · Node.js · Express.js
                </p>
              </div>
            </div>

            <a
              href="#projects"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {lang === "fr" ? "Voir mes projets" : "View my projects"}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* =========================================================
            BOTTOM BAR
        ========================================================= */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-800 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="text-xs font-mono text-slate-500">
            © {currentYear} — {data.name}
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
