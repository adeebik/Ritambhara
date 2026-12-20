"use client";

import React from "react";

const stats = [
  { value: "₹21,459", label: "Animora Creations Revenue" },
  { value: "~57%", label: "Profit Margin (₹12,164 Profit)" },
  { value: "92%", label: "Accuracy — Published Study" },
  { value: "4-Day", label: "BNY Spectrum Programme" },
  { value: "87.8%", label: "Class XII — D.A.V Public School" },
  { value: "75%", label: "BBA (Finance) — CCS University" },
  { value: "3", label: "Certifications (LPU, LinkedIn, EY)" },
  { value: "5-Year", label: "Blue Star Limited Analysis" },
];

function StarIcon({ index }: { index: number }) {
  const fill = index % 2 === 0 ? "#F5A623" : "#E86438";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 10px", flexShrink: 0 }}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 48 48"
        fill={fill}
        style={{
          filter: `drop-shadow(0 0 10px ${index % 2 === 0 ? "rgba(245, 166, 35, 0.45)" : "rgba(232, 100, 56, 0.45)"})`,
          transform: `rotate(${index % 2 === 0 ? 12 : -12}deg)`,
        }}
        aria-hidden="true"
      >
        <path d="M24 0L27.5 14.5L41 7.5L34 21L48 24L34 27.5L41 41L27.5 34L24 48L20.5 34L7 41L14 27.5L0 24L14 21L7 7.5L20.5 14.5L24 0Z" />
      </svg>
    </div>
  );
}

export default function StatsMarquee() {
  const items = [...stats, ...stats];

  return (
    <section
      style={{
        padding: 0,
        marginTop: "20px",
        backgroundColor: "var(--bg-dark)",
        borderTop: "3px solid var(--border-dark)",
        borderBottom: "3px solid var(--border-dark)",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        zIndex: 5,
      }}
    >
      <div
        className="marquee-container"
        style={{
          display: "flex",
          overflow: "hidden",
          userSelect: "none",
          padding: "26px 0",
        }}
      >
        <div className="marquee-track" style={{ display: "flex", flexShrink: 0 }}>
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "38px",
                padding: "0 28px",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2.1rem, 4vw, 3.25rem)",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {item.value}
                </span>
                <span
                  style={{
                    color: "#C4CFE6",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    marginTop: "8px",
                    fontFamily: "var(--font-heading)",
                    whiteSpace: "nowrap",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.label}
                </span>
              </div>
              <StarIcon index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
