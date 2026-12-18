
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = {
  fr: [
    { label: "Accueil", id: "home" },
    { label: "À propos", id: "about" },
    { label: "Expérience", id: "experience" },
    { label: "Projets", id: "projects" },
    { label: "Compétences", id: "tech" },
    { label: "Formation", id: "education" },
  ],
  en: [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "tech" },
    { label: "Education", id: "education" },
  ],
};

export default function Topbar({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = navigation[lang] || navigation.fr;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      {/* NAVIGATION BAR */}
      <nav
        className={`
          transition-all duration-300
          ${
            scrolled
              ? "bg-black/85 backdrop-blur-xl border-b border-white/[0.08]"
              : "bg-black/30 backdrop-blur-md"
          }
        `}
      >
        <div className="
          max-w-[1440px] mx-auto
          h-[76px]
          px-6 md:px-10 lg:px-16
          flex items-center justify-between
        ">

          {/* LOGO */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Hasimbola - Accueil"
            className="flex items-center gap-1 font-mono font-bold tracking-tight"
          >
            <span className="text-white text-lg">
              HASIMBOLA
            </span>

            <span className="text-[#007BFF] text-lg">
              .DEV
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-7">
            {links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="
                  relative text-[12px] font-medium
                  text-zinc-400
                  hover:text-white
                  transition-colors duration-200
                  group
                "
              >
                {item.label}

                <span className="
                  absolute -bottom-2 left-0
                  h-[2px] w-0
                  bg-[#007BFF]
                  group-hover:w-full
                  transition-all duration-300
                " />
              </a>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">

            {/* LANGUAGE SWITCH */}
            <div className="
              flex items-center
              rounded-lg
              border border-white/10
              bg-white/[0.03]
              p-1
            ">
              {["fr", "en"].map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => {
                    setLang(language);
                    closeMenu();
                  }}
                  aria-label={
                    language === "fr"
                      ? "Passer en français"
                      : "Switch to English"
                  }
                  aria-pressed={lang === language}
                  className={`
                    px-2.5 py-1.5
                    rounded-md
                    text-[10px]
                    font-mono uppercase
                    transition-all duration-200
                    ${
                      lang === language
                        ? "bg-[#007BFF]/15 text-[#007BFF]"
                        : "text-zinc-500 hover:text-white"
                    }
                  `}
                >
                  {language}
                </button>
              ))}
            </div>

            {/* CONTACT BUTTON */}
            <a
              href="#contact"
              className="
                hidden sm:inline-flex
                items-center gap-2
                px-4 py-2.5
                rounded-lg
                bg-[#007BFF]
                hover:bg-[#0069DB]
                text-white text-xs font-semibold
                transition-all duration-200
              "
            >
              {lang === "fr" ? "Me contacter" : "Contact me"}
              <ArrowUpRight size={14} />
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={
                menuOpen ? "Fermer le menu" : "Ouvrir le menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="
                lg:hidden
                flex items-center justify-center
                w-10 h-10
                rounded-lg
                border border-white/10
                text-white
                hover:border-[#007BFF]/50
                transition-colors
              "
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>

          </div>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="
              lg:hidden
              absolute top-full left-0 right-0
              bg-[#080808]/95
              backdrop-blur-2xl
              border-b border-white/10
              shadow-2xl
            "
          >
            <div className="px-6 py-6 space-y-2">

              {links.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.04,
                  }}
                  className="
                    flex items-center justify-between
                    py-3 px-3
                    rounded-lg
                    text-sm text-zinc-400
                    hover:text-white
                    hover:bg-white/[0.04]
                    transition-colors
                  "
                >
                  {item.label}

                  <ArrowUpRight
                    size={15}
                    className="text-[#007BFF]"
                  />
                </motion.a>
              ))}

              <div className="pt-4 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="
                    flex items-center justify-center gap-2
                    w-full py-3
                    rounded-lg
                    bg-[#007BFF]
                    text-white text-sm font-semibold
                  "
                >
                  {lang === "fr"
                    ? "Discutons de mon prochain projet"
                    : "Let's discuss my next project"}

                  <ArrowUpRight size={16} />
                </a>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
