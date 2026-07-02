import Label from "./common/Label";
import Section from "./layout/Section";


const technologies = [
  {
    name: "React",
    logo: "https://cdn.worldvectorlogo.com/logos/react-2.svg",
    link: "https://react.dev",
  },
  {
    name: "CSS3",
    logo: "https://cdn.worldvectorlogo.com/logos/css-3.svg",
    link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    name: "TailwindCSS",
    logo: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg",
    link: "https://tailwindcss.com",
  },
  {
    name: "Bootstrap",
    logo: "https://cdn.worldvectorlogo.com/logos/bootstrap-5-1.svg",
    link: "https://getbootstrap.com",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.worldvectorlogo.com/logos/logo-javascript.svg",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "Laravel",
    logo: "https://cdn.worldvectorlogo.com/logos/laravel-2.svg",
    link: "https://laravel.com",
  },
  {
    name: "Express.js",
    logo: "https://cdn.worldvectorlogo.com/logos/express-109.svg",
    link: "https://expressjs.com",
  },
  {
    name: "Java",
    logo: "https://cdn.worldvectorlogo.com/logos/java-14.svg",
    link: "https://www.java.com",
  },
  {
    name: "MySQL",
    logo: "https://cdn.worldvectorlogo.com/logos/mysql-6.svg",
    link: "https://www.mysql.com",
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.worldvectorlogo.com/logos/postgresql.svg",
    link: "https://www.postgresql.org",
  },
  {
    name: "MongoDB",
    logo: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
    link: "https://www.mongodb.com",
  },
  {
    name: "Git",
    logo: "https://cdn.worldvectorlogo.com/logos/git-icon.svg",
    link: "https://git-scm.com",
  },
  {
    name: "GitHub",
    logo: "https://cdn.worldvectorlogo.com/logos/github-icon-1.svg",
    link: "https://github.com",
  },
];

export default function TechStack({ lang }) {
  return (
    <Section id="tech" className="px-6 md:px-20 lg:px-32 py-28">

      <Label>
        {lang === "fr" ? "Technologies" : "Technologies"}
      </Label>

      <p className="text-slate-400 mt-4 text-sm max-w-xl">
        {lang === "fr"
          ? "Les technologies que j’utilise pour développer des applications modernes."
          : "Technologies I use to build modern applications."}
      </p>

      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

        {technologies.map((tech, index) => (
          <a
            key={index}
            href={tech.link}
            target="_blank"
            rel="noreferrer"
            className="group relative bg-slate-900/50 border border-slate-800 hover:border-blue-500/40 rounded-2xl p-6 flex flex-col items-center justify-center transition duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            {/* glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl" />

            {/* logo */}
            <img
              src={tech.logo}
              alt={tech.name}
              className="w-12 h-12 object-contain relative z-10 group-hover:scale-110 transition"
            />

            {/* name */}
            <p className="mt-3 text-sm text-slate-300 relative z-10">
              {tech.name}
            </p>

          </a>
        ))}

      </div>
    </Section>
  );
}