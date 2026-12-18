import { useEffect, useState } from "react";

import { data } from "../../data/porfolio";

import useTypewriter from "../../hooks/useTypewriter";

import NavBtn from "../common/NavBtn";

import profile from "../../assets/profile.jpg";

export default function Hero({ lang }) {
  const title = data.title[lang];

  const { displayed, done } = useTypewriter(title, 55, true);

  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (!done) return;

    const id = setInterval(() => setShowCursor((v) => !v), 530);

    return () => clearInterval(id);
  }, [done]);

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-20 lg:px-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-[-200px] right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-3xl rounded-full" />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-16 w-full">
        {/* LEFT SIDE TEXT */}
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="text-xs font-mono tracking-[0.2em] text-blue-400 mb-6">
            {lang === "fr"
              ? "> Développeur Web — Full-Stack"
              : "> Web Developer — Full-Stack"}
          </div>

          {/* Name */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            {data.shortName}
          </h1>

          {/* Typing title */}
          <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-light text-blue-400 min-h-[1.2em]">
            {displayed}

            <span
              className={`${
                showCursor ? "opacity-100" : "opacity-0"
              } transition`}
            >
              |
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mt-6 text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
            {data.subtitle[lang]}
          </p>

          {/* Short positioning */}
          <p className="mt-3 text-slate-500 text-sm max-w-xl leading-relaxed">
            {lang === "fr"
              ? "Je crée des outils internes et des applications de gestion, du frontend React.js aux API backend Node.js / Laravel, avec PostgreSQL."
              : "I build internal tools and management applications, from React.js frontends to Node.js / Laravel backend APIs, with PostgreSQL."}
          </p>

          {/* Buttons */}
          <div className="flex gap-3 mt-8 flex-wrap">
            <NavBtn href="#projects" primary>
              {lang === "fr" ? "Voir mes projets →" : "See my projects →"}
            </NavBtn>

            <NavBtn href="#contact">
              {lang === "fr" ? "Me contacter" : "Contact me"}
            </NavBtn>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-slate-400">
            <a
              href={data.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-blue-400"
            >
              GitHub ↗
            </a>

            <a
              href={data.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-blue-400"
            >
              LinkedIn ↗
            </a>

            <a
              href={`mailto:${data.contact.email}`}
              className="transition-colors hover:text-blue-400"
            >
              Email ↗
            </a>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative group flex items-center justify-center shrink-0">
          {/* Rotating gradient circle */}
          <div className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full animate-spin-slow">
            <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 blur-sm opacity-70" />
          </div>

          {/* Glow outer ring */}
          <div className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full bg-blue-500/20 blur-2xl" />

          {/* Image container */}
          <div className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-slate-700 shadow-2xl">
            <img
              src={profile}
              alt="Hasimbola - Développeur Full-Stack"
              className="w-full h-full object-cover object-center scale-110"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] tracking-[0.2em] font-mono text-slate-400">
          scroll
        </span>

        <div className="w-px h-10 bg-linear-to-b from-slate-400 to-transparent" />
      </div>
    </section>
  );
}
