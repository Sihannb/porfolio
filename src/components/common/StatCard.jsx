import { useState } from "react";
import { C } from "../../themes/theme";

export default function StatCard({ number, label }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? C.bgCardHover : C.bgCard,
        border: `1px solid ${hov ? C.blue : C.border}`,
        borderRadius: 16,
        padding: "32px 24px",
        textAlign: "center",
        transition: "all 0.3s ease",
        boxShadow: hov
          ? "0 12px 30px rgba(37,99,235,0.15)"
          : "0 4px 20px rgba(15,23,42,0.05)",
        transform: hov ? "translateY(-5px)" : "translateY(0)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 42,
          fontWeight: 800,
          color: C.blue,
          lineHeight: 1,
        }}
      >
        {number}
      </div>

      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          color: C.muted,
          marginTop: 10,
          lineHeight: 1.5,
          fontWeight: 500,
        }}
      >
        {label}
      </div>
    </div>
  );
}