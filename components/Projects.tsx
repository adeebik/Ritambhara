"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ProjectData, ProjectVisual } from "./ProjectModal";

export const projectsData: ProjectData[] = [
  {
    id: "animora-creations",
    num: "01",
    category: "Live Venture & Brand",
    filterKey: "venture",
    period: "Sep 2026",
    title: "Animora Creations: Anime Merchandise Brand",
    subtitle: "LPU Live Project • Pricing, Unit Economics & Social Brand Identity",
    description:
      "Launched an anime merchandise brand for students aged 15–30 priced from ₹10 to ₹449 — generating ₹21,459 in revenue and ₹12,164 in profit (~57% margin) on ₹9,295 in costs.",
    fullStory: [
      "Designed budget-friendly pricing tiers ranging from ₹10 to ₹449 tailored specifically to student buyers aged 15–30 at Lovely Professional University.",
      "Tracked total revenue (₹21,459) against operating costs (₹9,295) to achieve ₹12,164 in profit — roughly a 57% profit margin.",
      "Built a cohesive brand identity and Instagram presence across posts, reels, and stories anchored by the tagline “From Screen To Your World”.",
    ],
    metrics: [
      { value: "₹21,459", label: "Revenue Generated", arrow: true },
      { value: "₹12,164", label: "Net Profit (~57% Margin)", arrow: true },
      { value: "₹10–449", label: "Student Price Range", arrow: false },
    ],
    highlights: [
      "₹9,295 Total Costs Managed",
      "~57% Profit Margin",
      "Instagram Posts, Reels & Stories",
      "“From Screen To Your World” Tagline",
    ],
    visualType: "animora",
    tags: [
      "Entrepreneurship",
      "Unit Economics",
      "Pricing Strategy",
      "Canva",
      "Brand Identity",
      "Instagram Marketing",
    ],
  },
  {
    id: "bny-spectrum-programme",
    num: "02",
    category: "Banking & Asset Management",
    filterKey: "finance",
    period: "Sep 2026",
    title: "BNY Spectrum Programme",
    subtitle: "BNY • 4-Day Intensive Workshop on Markets, Statements & AI",
    description:
      "Completed a 4-day BNY workshop covering mutual funds, private equity, NAV, real estate, financial statement analysis, and AI applications in finance operations.",
    fullStory: [
      "Built a working understanding of how mutual funds and private equity structures operate, including practical Net Asset Value (NAV) calculations.",
      "Explored real estate concepts alongside corporate financial statement analysis frameworks used in institutional finance.",
      "Gained firsthand exposure to how Artificial Intelligence is applied within BNY's global financial operations.",
    ],
    metrics: [
      { value: "4 Days", label: "Intensive BNY Workshop", arrow: false },
      { value: "6 Topics", label: "Funds, PE, NAV, RE, FS, AI", arrow: true },
      { value: "BNY", label: "Industry Exposure", arrow: false },
    ],
    highlights: [
      "Mutual Funds & Private Equity Structures",
      "NAV Calculation Fundamentals",
      "Financial Statement Analysis",
      "AI Applications in BNY Operations",
    ],
    visualType: "bny-spectrum",
    tags: [
      "Mutual Funds",
      "Private Equity",
      "NAV",
      "Real Estate",
      "Financial Statements",
      "AI in Finance",
    ],
  },
  {
    id: "blue-star-book-chapter",
    num: "03",
    category: "Published Research",
    filterKey: "research",
    period: "Nov 2026",
    title: "Capital Structure Efficiency & Cost of Capital",
    subtitle: "Book Chapter • Corporate Finance 360: Real-Time Perspectives and Applications",
    description:
      "Co-authored a published book chapter titled “Capital Structure Efficiency and Cost of Capital – a five year study of Blue Star Limited”, achieving 92% accuracy.",
    fullStory: [
      "Conducted a five-year corporate finance analysis of Blue Star Limited examining capital structure efficiency alongside its cost of capital.",
      "Published as a co-authored chapter inside the edited book Corporate Finance 360: Real-Time Perspectives and Applications in November 2026.",
      "Structured financial data rigorously across the five-year window to deliver analytical results achieving 92% accuracy.",
    ],
    metrics: [
      { value: "92%", label: "Achieved Accuracy", arrow: true },
      { value: "5 Years", label: "Blue Star Ltd. Study", arrow: false },
      { value: "2026", label: "Published Book Chapter", arrow: false },
    ],
    highlights: [
      "Co-Authored Research Chapter",
      "Five-Year Study: Blue Star Limited",
      "Corporate Finance 360 Volume",
      "Capital Structure & Cost of Capital",
    ],
    visualType: "research-chapter",
    tags: [
      "Corporate Finance",
      "Capital Structure",
      "Cost of Capital",
      "Research Publication",
      "Blue Star Limited",
      "Academic Writing",
    ],
  },
];

interface ProjectsProps {
  onSelectProject: (project: ProjectData) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.filterKey === activeFilter);

  return (
    <section id="projects" style={{ padding: "0 0 100px 0" }}>
      {/* Dark Segment Banner */}
      <div
        className="dark-segment"
        style={{
          padding: "70px 0",
          borderTop: "3px solid var(--border-dark)",
          borderBottom: "3px solid var(--border-dark)",
          marginBottom: "64px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "22px",
              flexWrap: "wrap",
            }}
          >
            <span
              className="text-outline"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(4.2rem, 8.5vw, 7rem)",
                lineHeight: 0.9,
                userSelect: "none",
              }}
            >
              03
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.5rem, 6vw, 4.8rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.04em",
                margin: 0,
                lineHeight: 1,
              }}
            >
              projects &amp; <span style={{ fontStyle: "italic", fontWeight: 500, color: "#F5A623" }}>research</span>
            </h2>
          </div>

          <p
            style={{
              color: "#B8C5DF",
              fontSize: "1.06rem",
              maxWidth: "650px",
              margin: "16px auto 0 auto",
            }}
          >
            From launching a profitable student merchandise brand to institutional finance workshops and a published corporate finance chapter.
          </p>

          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              marginTop: "24px",
              color: "var(--accent-marigold)",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "32px",
                borderRadius: "10px",
                border: "2px solid #4A5A80",
                display: "flex",
                justifyContent: "center",
                paddingTop: "6px",
              }}
            >
              <div
                style={{
                  width: "4px",
                  height: "8px",
                  borderRadius: "2px",
                  backgroundColor: "var(--accent-marigold)",
                }}
              />
            </div>
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Filter Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "48px",
          }}
        >
          {[
            { id: "all", label: "All Highlights" },
            { id: "venture", label: "Live Venture" },
            { id: "finance", label: "BNY Workshop" },
            { id: "research", label: "Published Research" },
          ].map((btn) => {
            const isActive = activeFilter === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => setActiveFilter(btn.id)}
                style={{
                  padding: "9px 20px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  border: "2px solid var(--border-dark)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  backgroundColor: isActive ? "var(--bg-dark)" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "var(--text-primary)",
                  boxShadow: isActive ? "var(--shadow-pop)" : "var(--shadow-pop-sm)",
                  transform: isActive ? "translateY(-2px)" : "none",
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "46px" }}>
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="editorial-card project-item-card"
              style={{
                padding: "38px",
                border: "2.5px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                borderRadius: "var(--radius-xl)",
                display: "grid",
                gap: "36px",
                alignItems: "center",
              }}
            >
              {/* Content Column */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.18rem",
                      fontWeight: 800,
                      color: "var(--text-primary)",
                      background: "var(--accent-marigold-bg)",
                      padding: "4px 12px",
                      borderRadius: "10px",
                      border: "1.5px solid var(--border-dark)",
                    }}
                  >
                    {proj.num}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.84rem",
                      fontWeight: 700,
                      color: "var(--accent-primary)",
                      background: "var(--accent-primary-light)",
                      padding: "4px 14px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    {proj.category}
                  </span>
                  <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-muted)" }}>
                    {proj.period}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "clamp(1.42rem, 2.6vw, 1.98rem)",
                    fontWeight: 800,
                    lineHeight: 1.18,
                    marginBottom: "8px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {proj.title}
                </h3>

                <div
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    marginBottom: "14px",
                  }}
                >
                  {proj.subtitle}
                </div>

                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.62,
                    marginBottom: "22px",
                  }}
                >
                  {proj.description}
                </p>

                {/* Metric Boxes */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                    gap: "12px",
                    marginBottom: "22px",
                  }}
                >
                  {proj.metrics.map((m, idx) => (
                    <div key={idx} className="metric-box">
                      <div className="metric-value">
                        <span>{m.value}</span>
                        {m.arrow && <span className="metric-arrow">↑</span>}
                      </div>
                      <div className="metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "26px",
                  }}
                >
                  {proj.highlights.map((h) => (
                    <span
                      key={h}
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        background: "var(--bg-card-subtle)",
                        color: "var(--text-primary)",
                        padding: "5px 12px",
                        borderRadius: "var(--radius-full)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <span style={{ color: "var(--accent-primary)" }}>✓</span>
                      <span>{h}</span>
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onSelectProject(proj)}
                  className="btn-primary"
                  style={{ width: "100%", maxWidth: "250px" }}
                >
                  <span>Read Full Story</span>
                  <ArrowUpRight size={18} />
                </button>
              </div>

              {/* Interactive Visual Card */}
              <div
                onClick={() => onSelectProject(proj)}
                className="project-visual-wrap"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "345px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  border: "2.5px solid var(--border-dark)",
                  boxShadow: "var(--shadow-pop-sm)",
                  cursor: "pointer",
                }}
              >
                <ProjectVisual type={proj.visualType} />
                <div className="project-visual-overlay">
                  <span
                    className="btn-primary"
                    style={{
                      boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
                      pointerEvents: "none",
                    }}
                  >
                    <span>Inspect Details</span>
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
