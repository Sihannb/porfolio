import { useEffect, useState } from "react";
import { C } from "../../themes/theme";

export default function Topbar({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-slate-800"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="flex items-center justify-between h-16 px-6 md:px-20 lg:px-32">
        
        {/* Logo */}
        <div className="flex items-center space-x-1 select-none">
          <span className="font-mono text-sm text-blue-400 font-medium tracking-wide">
            HASIMBOLA HYACINTHE
          </span>
          <span className="text-slate-500 font-mono">.</span>
          <span className="font-mono text-sm text-slate-300">dev</span>
        </div>

        {/* Language Switch */}
        <div className="flex items-center gap-2">
          {["fr", "en"].map((l) => {
            const active = lang === l;

            return (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`
                  px-3 py-1 text-xs font-mono uppercase rounded-md
                  border transition-all duration-200
                  ${
                    active
                      ? "bg-blue-500/10 text-blue-400 border-blue-500/40"
                      : "text-slate-400 border-slate-700 hover:text-slate-200 hover:border-slate-500"
                  }
                `}
              >
                {l}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}