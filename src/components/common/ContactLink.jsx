import { useState } from "react";
import { C } from "../../themes/theme";

export default function ContactLink({ icon, href, label, primary }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Inter', sans-serif", fontSize: 14, padding: "12px 20px", borderRadius: 10, textDecoration: "none", border: `1px solid ${hov || primary ? C.blue : C.border}`, background: primary ? (hov ? "#2563EB" : C.blue) : hov ? "rgba(59,130,246,0.06)" : "transparent", color: primary ? "#fff" : hov ? C.blueLight : C.muted, transition: "all 0.2s", fontWeight: 500 }}>
      <span style={{ fontSize: 16 }}>{icon}</span>{label}
    </a>
  );
}