import { useState } from "react";
import {C} from "../../themes/theme";
export default function Tag({ children, highlight }) {
  const [hov, setHov] = useState(false);
  return (
    <span onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ fontFamily: C.mono, fontSize: 12, padding: "5px 12px", borderRadius: 6, border: `1px solid ${hov || highlight ? C.blue : C.border}`, color: highlight ? C.blueLight : hov ? C.blueLight : C.muted, background: highlight ? "rgba(59,130,246,0.08)" : hov ? "rgba(59,130,246,0.05)" : "transparent", transition: "all 0.2s", cursor: "default", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}