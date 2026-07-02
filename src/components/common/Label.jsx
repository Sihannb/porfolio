import {C} from "../../themes/theme";
export default function Label({ children }) {
  return (
    <div style={{ fontFamily: C.mono, fontSize: 11, color: C.blue, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ display: "inline-block", width: 24, height: 1, background: C.blue }} />
      {children}
    </div>
  );
}