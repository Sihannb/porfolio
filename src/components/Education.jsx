import Label from "./common/Label";
import Section from "./layout/Section";


export default function Education({ lang }) {
  return (
    <Section id="education" className="px-6 md:px-20 lg:px-32 py-24">

      <Label>
        {lang === "fr" ? "Parcours académiques" : "Academic background"}
      </Label>

      <div className="mt-12 space-y-6 relative">

        {/* ligne verticale décorative */}
        <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 via-slate-700 to-transparent" />

        {/* EN COURS */}
        <div className="relative pl-10 group">

          {/* point */}
          <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] group-hover:scale-125 transition" />

          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 hover:border-blue-500/40 transition rounded-2xl p-6 hover:-translate-y-1 duration-300 shadow-lg">

            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">

              <h3 className="text-white font-semibold text-lg">
                {lang === "fr" ? "En cours" : "In progress"}
              </h3>

              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                2025
              </span>

            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              UNIVERSITÉ SAINT VINCENT DE PAUL AKAMASOA <br />
              <span className="text-slate-400">
                3ème année Licence en Informatique – spécialité Développement Web
              </span>
            </p>

          </div>
        </div>

        {/* 2024 - 2025 */}
        <div className="relative pl-10 group">

          <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.6)] group-hover:scale-125 transition" />

          <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 hover:border-indigo-500/40 transition rounded-2xl p-6 hover:-translate-y-1 duration-300 shadow-lg">

            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">

              <h3 className="text-white font-semibold text-lg">
                2024 – 2025
              </h3>

              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                DTS
              </span>

            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              UNIVERSITÉ SAINT VINCENT DE PAUL AKAMASOA <br />
              <span className="text-slate-400">
                Diplôme DTS en Informatique — mention Très bien
              </span>
            </p>

          </div>
        </div>

      </div>
    </Section>
  );
}