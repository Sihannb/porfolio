import Label from "./common/Label";
import Section from "./layout/Section";

const technologies = [
  // =========================================================
  // CORE FULL-STACK
  // =========================================================
  {
    name: "React.js",
    category: "core",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    link: "https://react.dev",
  },
  {
    name: "JavaScript",
    category: "core",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "Node.js",
    category: "core",
    logo: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
    link: "https://nodejs.org",
  },
  {
    name: "Express.js",
    category: "core",
    logo: "https://cdn.worldvectorlogo.com/logos/express-109.svg",
    link: "https://expressjs.com",
  },

  // =========================================================
  // DATABASE
  // =========================================================
  {
    name: "PostgreSQL",
    category: "database",
    logo: "https://cdn.worldvectorlogo.com/logos/postgresql.svg",
    link: "https://www.postgresql.org",
  },
  {
    name: "MongoDB",
    category: "database",
    logo: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
    link: "https://www.mongodb.com",
  },
  {
    name: "MySQL",
    category: "database",
    logo: "https://cdn.worldvectorlogo.com/logos/mysql-6.svg",
    link: "https://www.mysql.com",
  },

  // =========================================================
  // FRONTEND & UI
  // =========================================================
  {
    name: "Tailwind CSS",
    category: "frontend",
    logo: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg",
    link: "https://tailwindcss.com",
  },
  {
    name: "Bootstrap",
    category: "frontend",
    logo: "https://cdn.worldvectorlogo.com/logos/bootstrap-5-1.svg",
    link: "https://getbootstrap.com",
  },
  {
    name: "CSS3",
    category: "frontend",
    logo: "https://cdn.worldvectorlogo.com/logos/css-3.svg",
    link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },

  // =========================================================
  // BACKEND / OTHER
  // =========================================================
  {
    name: "Laravel",
    category: "backend",
    logo: "https://cdn.worldvectorlogo.com/logos/laravel-2.svg",
    link: "https://laravel.com",
  },

  // =========================================================
  // TOOLS
  // =========================================================
  {
    name: "Docker",
    category: "tools",
    logo: "https://cdn.worldvectorlogo.com/logos/docker-4.svg",
    link: "https://www.docker.com",
  },
  {
    name: "Git",
    category: "tools",
    logo: "https://cdn.worldvectorlogo.com/logos/git-icon.svg",
    link: "https://git-scm.com",
  },
  {
    name: "GitHub",
    category: "tools",
    logo: "https://cdn.worldvectorlogo.com/logos/github-icon-1.svg",
    link: "https://github.com",
  },
];

const categories = {
  core: {
    fr: "Stack Full-Stack principale",
    en: "Core Full-Stack Stack",
  },

  database: {
    fr: "Bases de données",
    en: "Databases",
  },

  frontend: {
    fr: "Frontend & Interface",
    en: "Frontend & UI",
  },

  backend: {
    fr: "Autres technologies",
    en: "Other technologies",
  },

  tools: {
    fr: "Outils & environnement",
    en: "Tools & environment",
  },
};

export default function TechStack({ lang }) {
  const isFr = lang === "fr";

  const groupedTechnologies = Object.entries(categories).map(
    ([category, label]) => ({
      category,
      label: label[lang],
      items: technologies.filter((tech) => tech.category === category),
    }),
  );

  return (
    <Section id="tech" className="px-6 md:px-20 lg:px-32 py-20 md:py-28">
      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="max-w-3xl">
        <Label>{isFr ? "Technologies" : "Technologies"}</Label>

        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          {isFr
            ? "Une stack orientée développement Full-Stack."
            : "A stack focused on Full-Stack development."}
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
          {isFr
            ? "Je privilégie React.js côté frontend et Node.js / Express.js côté backend, avec différentes bases de données et outils adaptés aux projets sur lesquels je travaille."
            : "I focus on React.js for the frontend and Node.js / Express.js for the backend, with different databases and tools depending on the projects I work on."}
        </p>
      </div>

      {/* =====================================================
          TECHNOLOGIES GROUPS
      ===================================================== */}
      <div className="mt-12 space-y-12">
        {groupedTechnologies.map(({ category, label, items }) => (
          <div key={category}>
            {/* Category title */}
            <div className="flex items-center gap-4 mb-5">
              <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
                {label}
              </h3>

              <div className="h-px flex-1 bg-slate-800" />
            </div>

            {/* Technology cards */}
            <div
              className={`
                  grid gap-4
                  ${
                    category === "core"
                      ? "grid-cols-2 sm:grid-cols-4"
                      : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                  }
                `}
            >
              {items.map((tech) => {
                const isCore = tech.category === "core";

                return (
                  <a
                    key={tech.name}
                    href={tech.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                        group relative
                        rounded-xl
                        border
                        bg-slate-900/40
                        backdrop-blur-sm
                        flex flex-col items-center justify-center
                        transition-all duration-300
                        hover:-translate-y-1
                        hover:shadow-lg
                        ${
                          isCore
                            ? "p-6 border-blue-500/20 hover:border-blue-500/50"
                            : "p-5 border-slate-800 hover:border-slate-700"
                        }
                      `}
                  >
                    {/* Glow */}
                    <div
                      className={`
                          absolute inset-0 rounded-xl
                          bg-gradient-to-br
                          from-blue-500/10
                          to-indigo-500/5
                          opacity-0
                          group-hover:opacity-100
                          transition-opacity duration-300
                        `}
                    />

                    {/* Logo */}
                    <div
                      className={`
                          relative z-10
                          flex items-center justify-center
                          ${isCore ? "w-14 h-14" : "w-12 h-12"}
                        `}
                    >
                      <img
                        src={tech.logo}
                        alt={tech.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="
                              w-full h-full
                              object-contain
                              transition-transform duration-300
                              group-hover:scale-110
                            "
                      />
                    </div>

                    {/* Name */}
                    <p
                      className={`
                          relative z-10
                          mt-3
                          text-center
                          font-medium
                          ${
                            isCore
                              ? "text-sm text-white"
                              : "text-xs sm:text-sm text-slate-300"
                          }
                        `}
                    >
                      {tech.name}
                    </p>

                    {/* Core indicator */}
                    {isCore && (
                      <span className="relative z-10 mt-2 text-[9px] uppercase tracking-wider font-mono text-blue-400/80">
                        {isFr ? "principal" : "core"}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
