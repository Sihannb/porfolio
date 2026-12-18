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

export default function App() {
  const [lang, setLang] = useState("fr");

  return (
    <div
      className="
      relative min-h-screen
      bg-[#000000]
      text-[#F5F5F5]
      overflow-x-hidden
      selection:bg-[#007BFF]/30
    "
    >
      {/* Background effects */}
      <Particles />

      {/* Navigation */}
      <Topbar lang={lang} setLang={setLang} />

      {/* Main content */}
      <main className="relative z-10">
        {/* HERO */}
        <section id="home" className="pt-24">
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

        {/* TECH STACK */}
        <TechStack lang={lang} />

        {/* EDUCATION */}
        <Education lang={lang} />

        {/* CONTACT */}
        <section className="pt-20">
          <Footer lang={lang} />
        </section>
      </main>
    </div>
  );
}
