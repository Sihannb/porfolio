import { useState } from "react";

import Experience from "./components/experience/Experience.jsx";
import About from "./components/about/About.jsx";
import Projects from "./components/projects/Projects.jsx";
import Hero from "./components/hero/Hero.jsx";
import Topbar from "./components/layout/Topbar.jsx";
import Particles from "./components/effects/Particles.jsx";
import Footer from "./components/layout/Footer.jsx";
import Education from "./components/Education.jsx";
import TechStack from "./components/Techstack.jsx";

export default function App () {
  const [lang, setLang] = useState("fr");

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100 overflow-x-hidden">

      {/* Background effects */}
      <Particles />

      {/* Navigation */}
      <Topbar lang={lang} setLang={setLang} />

      {/* Main content */}
      <main className="relative z-10">

        {/* HERO */}
        <section className="pt-24">
          <Hero lang={lang} />
        </section>

        {/* ABOUT */}
        <section className="py-20">
          <About lang={lang} />
        </section>

        {/* EXPERIENCE */}
        <section className="py-20">
          <Experience lang={lang} />
        </section>

        {/* PROJECTS */}
        <section className="py-20">
          <Projects lang={lang} />
        </section>

        <TechStack lang={lang} /> 

        <Education lang={lang} />

        {/* FOOTER */}
        <section className="pt-20">
          <Footer lang={lang} />
        </section>

      </main>
    </div>
  );
}