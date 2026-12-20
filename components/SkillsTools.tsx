"use client";

import React, { useState } from "react";

interface SkillItem {
  name: string;
  category: "tools" | "power" | "finance";
  bg?: string;
  featured?: boolean;
}

const allSkills: SkillItem[] = [
  // Tools & Platforms
  { name: "MS-Excel", category: "tools", bg: "#E8F8F3", featured: true },
  { name: "Power BI", category: "tools", bg: "#FEF6E4", featured: true },
  { name: "MS-Office", category: "tools", bg: "#EBF0FF" },
  { name: "PowerPoint", category: "tools", bg: "#FFF1EC" },
  { name: "Google Sheets", category: "tools", bg: "#E8F8F3" },
  { name: "Canva", category: "tools", bg: "#F2EEFF", featured: true },

  // Power Skills
  { name: "Leadership", category: "power", bg: "#FFF1EC", featured: true },
  { name: "Adaptability", category: "power", bg: "#EBF0FF" },
  { name: "Time Management", category: "power", bg: "#FEF6E4" },
  { name: "Analytical Thinking", category: "power", bg: "#FFFFFF" },
  { name: "Decision Making", category: "power", bg: "#E8F8F3" },

  // Finance & Domain
  { name: "Basic Auditing", category: "finance", bg: "#EBF0FF" },
  { name: "Financial Statement Analysis", category: "finance", bg: "#FEF6E4", featured: true },
  { name: "Invoice Reconciliation", category: "finance", bg: "#FFFFFF" },
  { name: "Financial Documentation", category: "finance", bg: "#E8F8F3" },
  { name: "Mutual Funds & NAV", category: "finance", bg: "#F2EEFF" },
  { name: "Capital Structure Research", category: "finance", bg: "#FFF1EC" },
  { name: "AI Literacy", category: "finance", bg: "#FFFFFF" },
];

export default function SkillsTools() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredSkills =
    activeTab === "all"
      ? allSkills
      : allSkills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" style={{ padding: "60px 0 90px 0" }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <svg
              width="38"
              height="38"
              viewBox="0 0 40 40"
              fill="none"
              style={{
                position: "absolute",
                left: "-44px",
                top: "-14px",
                transform: "rotate(-10deg)",
              }}
              aria-hidden="true"
            >
              <path
                d="M12 28L4 32M16 18L6 14M24 12L20 2"
                stroke="#2447D6"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <h2 className="section-title" style={{ marginBottom: 0 }}>
              <span style={{ color: "var(--accent-marigold)", marginRight: "6px" }}>*</span>
              skills<span className="dot">.</span>
            </h2>

            <svg
              width="38"
              height="38"
              viewBox="0 0 40 40"
              fill="none"
              style={{
                position: "absolute",
                right: "-44px",
                top: "-14px",
                transform: "rotate(10deg)",
              }}
              aria-hidden="true"
            >
              <path
                d="M28 28L36 32M24 18L34 14M16 12L20 2"
                stroke="#E86438"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="section-subtitle" style={{ margin: "16px auto 32px auto", textAlign: "center" }}>
            Combining practical fluency in{" "}
            <strong style={{ color: "var(--text-primary)" }}>MS-Excel</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>Power BI</strong>, and{" "}
            <strong style={{ color: "var(--text-primary)" }}>Canva</strong> with corporate finance fundamentals and people-first leadership.
          </p>

          {/* Filter Tabs */}
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px", marginBottom: "36px" }}>
            {[
              { id: "all", label: "All Skills" },
              { id: "tools", label: "Tools & Platforms" },
              { id: "finance", label: "Finance & Research" },
              { id: "power", label: "Power Skills" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: "9px 20px",
                    borderRadius: "var(--radius-full)",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "0.88rem",
                    border: "2px solid var(--border-dark)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    backgroundColor: isActive ? "var(--bg-dark)" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "var(--text-primary)",
                    boxShadow: isActive ? "var(--shadow-pop)" : "var(--shadow-pop-sm)",
                    transform: isActive ? "translateY(-2px)" : "none",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sticker Pills Display */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "14px",
              maxWidth: "980px",
              margin: "0 auto",
            }}
          >
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="sticker-pill"
                style={{
                  padding: "11px 22px",
                  fontSize: "0.96rem",
                  backgroundColor: skill.bg || "#FFFFFF",
                }}
              >
                <span style={{ color: skill.featured ? "var(--accent-tangerine)" : "var(--accent-primary)" }}>
                  {skill.featured ? "★" : "✦"}
                </span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Capability Cards */}
        <div style={{ marginTop: "78px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 className="section-title">
              toolkit &amp; strengths<span className="dot">.</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto", textAlign: "center" }}>
              Core platforms and habits applied across financial audits, capital structure research, presentations, and brand storytelling.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(305px, 1fr))",
              gap: "28px",
            }}
          >
            {/* Card 1: Spreadsheets & BI */}
            <div
              className="editorial-card"
              style={{
                padding: "30px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "22px",
                  paddingBottom: "14px",
                  borderBottom: "2px solid var(--border-color)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>
                  Spreadsheets &amp; BI
                </h3>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    background: "var(--accent-mint-bg)",
                    color: "var(--accent-mint)",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  Analytics
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  {
                    code: "XL",
                    bg: "#E8F8F3",
                    color: "#0F9473",
                    title: "MS-Excel & Google Sheets",
                    tag: "LPU Cert",
                    desc: "Financial reconciliation, cost & margin tracking, structured datasets, and analysis.",
                  },
                  {
                    code: "BI",
                    bg: "#FEF6E4",
                    color: "#B46900",
                    title: "Power BI",
                    tag: "Dashboards",
                    desc: "Turning financial statement tables and operational metrics into clear visual summaries.",
                  },
                  {
                    code: "AI",
                    bg: "#F2EEFF",
                    color: "#6D4AE8",
                    title: "AI Literacy",
                    tag: "EY Cert",
                    desc: "EY-certified foundation in practical AI literacy and finance operations exposure via BNY.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: "var(--bg-canvas)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      padding: "14px 16px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        backgroundColor: item.bg,
                        border: "1.5px solid var(--border-dark)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontWeight: 800,
                        fontSize: "0.8rem",
                        boxShadow: "var(--shadow-pop-sm)",
                        color: item.color,
                      }}
                    >
                      {item.code}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                        <h4 style={{ fontSize: "0.96rem", fontWeight: 700 }}>{item.title}</h4>
                        <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 7px", borderRadius: "5px", border: "1px solid var(--border-color)" }}>
                          {item.tag}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.48 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Office & Creative Design */}
            <div
              className="editorial-card"
              style={{
                padding: "30px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "22px",
                  paddingBottom: "14px",
                  borderBottom: "2px solid var(--border-color)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>
                  Docs &amp; Visuals
                </h3>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    background: "var(--accent-tangerine-bg)",
                    color: "var(--accent-tangerine)",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  Storytelling
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  {
                    code: "OF",
                    bg: "#EBF0FF",
                    color: "#2447D6",
                    title: "MS-Office Suite",
                    tag: "Core",
                    desc: "Audit documentation, structured reporting, and collaborative financial records.",
                  },
                  {
                    code: "PP",
                    bg: "#FFF1EC",
                    color: "#E86438",
                    title: "PowerPoint",
                    tag: "Decks",
                    desc: "Executive decks, workshop presentations, and finance club literacy sessions.",
                  },
                  {
                    code: "CV",
                    bg: "#F2EEFF",
                    color: "#6D4AE8",
                    title: "Canva",
                    tag: "Brand",
                    desc: "Consistent brand identity, posts, reels, and stories for Animora Creations.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: "var(--bg-canvas)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      padding: "14px 16px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        backgroundColor: item.bg,
                        border: "1.5px solid var(--border-dark)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontWeight: 800,
                        fontSize: "0.8rem",
                        boxShadow: "var(--shadow-pop-sm)",
                        color: item.color,
                      }}
                    >
                      {item.code}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                        <h4 style={{ fontSize: "0.96rem", fontWeight: 700 }}>{item.title}</h4>
                        <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 7px", borderRadius: "5px", border: "1px solid var(--border-color)" }}>
                          {item.tag}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.48 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Power Skills */}
            <div
              className="editorial-card"
              style={{
                padding: "30px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "22px",
                  paddingBottom: "14px",
                  borderBottom: "2px solid var(--border-color)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>
                  Power Skills
                </h3>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    background: "var(--accent-marigold-bg)",
                    color: "#9A6200",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  Leadership
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  {
                    code: "LD",
                    bg: "#FEF6E4",
                    color: "#9A6200",
                    title: "Leadership",
                    tag: "Teams",
                    desc: "Former School Captain (DAV) and coordinator of events & workshops at FinEdge CCSU.",
                  },
                  {
                    code: "AT",
                    bg: "#EBF0FF",
                    color: "#2447D6",
                    title: "Adaptability & Time",
                    tag: "Execution",
                    desc: "Balancing remote CA internships, research writing, MBA studies, and a student brand.",
                  },
                  {
                    code: "AD",
                    bg: "#FFF1EC",
                    color: "#E86438",
                    title: "Analytical Decisions",
                    tag: "Mindset",
                    desc: "Catching invoice discrepancies, evaluating capital structure, and pricing for ~57% margin.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: "var(--bg-canvas)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-md)",
                      padding: "14px 16px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        backgroundColor: item.bg,
                        border: "1.5px solid var(--border-dark)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontWeight: 800,
                        fontSize: "0.8rem",
                        boxShadow: "var(--shadow-pop-sm)",
                        color: item.color,
                      }}
                    >
                      {item.code}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                        <h4 style={{ fontSize: "0.96rem", fontWeight: 700 }}>{item.title}</h4>
                        <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 7px", borderRadius: "5px", border: "1px solid var(--border-color)" }}>
                          {item.tag}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.48 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
