import { useState } from "react";
import { C } from "../../themes/theme";

export default function NavBtn({ children, href, primary }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, padding: "12px 24px", borderRadius: 8, textDecoration: "none", border: `1px solid ${primary ? C.blue : C.border}`, background: primary ? (hov ? "#2563EB" : C.blue) : hov ? "rgba(59,130,246,0.06)" : "transparent", color: primary ? "#fff" : hov ? C.blueLight : C.muted, transition: "all 0.2s" }}>
      {children}
    </a>
  );
}