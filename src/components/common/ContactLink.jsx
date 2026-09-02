import { ExternalLink } from "lucide-react";

export default function ContactLink({ icon, href, label, primary = false }) {
  const isExternal = href?.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`
        group
        inline-flex
        items-center
        gap-2.5
        rounded-xl
        border
        px-4
        py-3
        text-sm
        font-medium
        transition-all
        duration-200
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-blue-500
        focus-visible:ring-offset-2
        focus-visible:ring-offset-slate-950

        ${
          primary
            ? `
              border-blue-500
              bg-blue-600
              text-white
              hover:border-blue-400
              hover:bg-blue-500
              hover:-translate-y-0.5
              hover:shadow-lg
              hover:shadow-blue-500/20
            `
            : `
              border-slate-800
              bg-transparent
              text-slate-400
              hover:border-blue-500/70
              hover:bg-blue-500/5
              hover:text-blue-400
              hover:-translate-y-0.5
            `
        }
      `}
    >
      {/* Icon */}
      <span
        className={`
          flex
          shrink-0
          items-center
          justify-center
          transition-transform
          duration-200
          group-hover:scale-110
          ${primary ? "text-white" : "text-slate-400 group-hover:text-blue-400"}
        `}
      >
        {icon}
      </span>

      {/* Label */}
      <span className="whitespace-nowrap">{label}</span>

      {/* External link indicator */}
      {isExternal && (
        <ExternalLink
          size={13}
          className={`
            ml-0.5
            opacity-50
            transition-all
            duration-200
            group-hover:translate-x-0.5
            group-hover:-translate-y-0.5
            group-hover:opacity-100
            ${
              primary
                ? "text-white"
                : "text-slate-500 group-hover:text-blue-400"
            }
          `}
        />
      )}
    </a>
  );
}
