"use client";

import React from "react";

const skills = [
  "MS-EXCEL",
  "POWER BI",
  "MS-OFFICE",
  "POWERPOINT",
  "GOOGLE SHEETS",
  "CANVA",
  "AUDITING",
  "FINANCIAL ANALYSIS",
  "AI LITERACY (EY)",
  "MUTUAL FUNDS & NAV",
  "LEADERSHIP",
  "DECISION MAKING",
];

export default function SkillsMarquee() {
  const items = [...skills, ...skills];

  return (
    <div
      style={{
        padding: "36px 0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          background: "var(--accent-marigold)",
          borderTop: "2.5px solid var(--border-dark)",
          borderBottom: "2.5px solid var(--border-dark)",
          padding: "16px 0",
          boxShadow: "0 6px 20px rgba(22, 31, 54, 0.08)",
          transform: "rotate(-1.2deg)",
          margin: "0 -24px",
        }}
      >
        <div className="marquee-container">
          <div className="marquee-track" style={{ animationDuration: "32s" }}>
            {items.map((skill, idx) => (
              <div
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "24px",
                  padding: "0 24px",
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.18rem",
                  fontWeight: 800,
                  letterSpacing: "0.02em",
                  color: "var(--bg-dark)",
                  whiteSpace: "nowrap",
                }}
              >
                <span>{skill}</span>
                <span
                  style={{
                    color: idx % 2 === 0 ? "var(--accent-primary)" : "var(--accent-tangerine)",
                    fontSize: "1.25rem",
                    display: "inline-block",
                  }}
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
