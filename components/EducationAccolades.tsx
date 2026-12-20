"use client";

import React from "react";
import { Award, Trophy, Flag, ExternalLink, FileText, BadgeCheck } from "lucide-react";

interface EducationAccoladesProps {
  onOpenResume: () => void;
}

const education = [
  {
    badge: "Master's Degree",
    badgeBg: "var(--accent-primary)",
    school: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Master of Business Administration (MBA)",
    period: "Aug 2026 – May 2028",
    pillBg: "var(--accent-marigold-bg)",
    pillColor: "#9A6200",
    pillBorder: "var(--accent-marigold)",
  },
  {
    badge: "Bachelor's Degree",
    badgeBg: "var(--bg-dark)",
    school: "CCS University",
    location: "Greater Noida, UP",
    degree: "Bachelor of Business Administration – Finance • 75%",
    period: "Jul 2022 – Apr 2025",
    pillBg: "var(--accent-mint-bg)",
    pillColor: "var(--accent-mint)",
    pillBorder: "var(--accent-mint)",
  },
  {
    badge: "Intermediate",
    badgeBg: "var(--accent-tangerine)",
    school: "D.A.V Public School",
    location: "Nigahi, MP",
    degree: "Intermediate (Class XII) • 87.8%",
    period: "Jun 2021 – May 2022",
    pillBg: "var(--accent-primary-light)",
    pillColor: "var(--accent-primary)",
    pillBorder: "var(--accent-primary)",
  },
];

const certifications = [
  {
    title: "Microsoft Excel and Power Bi",
    issuer: "Lovely Professional University",
    period: "Nov 2026 – Dec 2026",
    tag: "Analytics",
    tagBg: "var(--accent-mint-bg)",
    tagColor: "var(--accent-mint)",
  },
  {
    title: "Corporate Financial Statement Analysis",
    issuer: "LinkedIn Learning",
    period: "Nov 2026 – Dec 2026",
    tag: "Finance",
    tagBg: "var(--accent-primary-light)",
    tagColor: "var(--accent-primary)",
  },
  {
    title: "Artificial Intelligence Literacy",
    issuer: "EY (Ernst & Young)",
    period: "Nov 2026 – Dec 2026",
    tag: "AI Literacy",
    tagBg: "var(--accent-lavender-bg)",
    tagColor: "var(--accent-lavender)",
  },
];

export default function EducationAccolades({ onOpenResume }: EducationAccoladesProps) {
  return (
    <section id="education" style={{ padding: "60px 0 85px 0" }}>
      <div className="container">
        <div
          className="exp-edu-grid"
          style={{
            display: "grid",
            gap: "50px",
          }}
        >
          {/* Left: Education & Certifications */}
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                education<span className="dot">.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginBottom: "42px" }}>
              {education.map((edu) => (
                <div key={edu.school} className="editorial-card" style={{ padding: "24px 26px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: "inline-block",
                          background: edu.badgeBg,
                          color: "#ffffff",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          padding: "3px 12px",
                          borderRadius: "var(--radius-full)",
                          marginBottom: "8px",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {edu.badge}
                      </span>
                      <h3 style={{ fontSize: "1.18rem", fontWeight: 800 }}>
                        {edu.school}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.92rem",
                          color: "var(--text-secondary)",
                          fontWeight: 600,
                          marginTop: "3px",
                        }}
                      >
                        {edu.degree}
                      </p>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "2px" }}>
                        {edu.location}
                      </p>
                    </div>

                    <div
                      style={{
                        display: "inline-block",
                        background: edu.pillBg,
                        color: edu.pillColor,
                        border: `1.5px solid ${edu.pillBorder}`,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        padding: "4px 11px",
                        borderRadius: "9px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {edu.period}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800 }}>
                  Certifications (3)
                </h3>
                <button
                  onClick={onOpenResume}
                  className="btn-outline"
                  style={{ padding: "7px 14px", fontSize: "0.82rem" }}
                >
                  <FileText size={14} />
                  <span>View in Resume</span>
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    style={{
                      background: "#FFFFFF",
                      border: "2px solid var(--border-dark)",
                      borderRadius: "var(--radius-md)",
                      padding: "16px 20px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      boxShadow: "var(--shadow-pop-sm)",
                    }}
                  >
                    <div style={{ flex: 1, minWidth: "220px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: cert.tagColor,
                            background: cert.tagBg,
                            padding: "2px 9px",
                            borderRadius: "5px",
                          }}
                        >
                          {cert.tag}
                        </span>
                        <span style={{ fontSize: "0.76rem", color: "var(--text-muted)", fontWeight: 600 }}>
                          {cert.period}
                        </span>
                      </div>
                      <h4 style={{ fontSize: "1rem", fontWeight: 700 }}>
                        {cert.title}
                      </h4>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                        {cert.issuer}
                      </p>
                    </div>
                    <BadgeCheck size={22} color="#2447D6" style={{ flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Awards, Leadership & Extra-Curricular */}
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                awards &amp; life<span className="dot">.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "34px" }}>
              {/* School Captain */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 22px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Flag size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      School Captain
                    </h4>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--accent-primary)",
                        background: "var(--accent-primary-light)",
                        padding: "2px 9px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      2021 – 2022
                    </span>
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    DAV • Student Leadership
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.52 }}>
                    Served as School Captain, representing students and supporting discipline, coordination, and school-wide activities.
                  </p>
                </div>
              </div>

              {/* Group Singing */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 22px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-marigold-bg)",
                    color: "#9A6200",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Trophy size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      Inter-House Group Singing
                    </h4>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#9A6200",
                        background: "var(--accent-marigold-bg)",
                        padding: "2px 9px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      2nd Position
                    </span>
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    Aug 2021 • Performing Arts
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.52 }}>
                    Secured 2nd position in the inter-house group singing competition through teamwork and creative collaboration.
                  </p>
                </div>
              </div>

              {/* Calligraphy */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 22px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-tangerine-bg)",
                    color: "var(--accent-tangerine)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      School-Level Calligraphy
                    </h4>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--accent-tangerine)",
                        background: "var(--accent-tangerine-bg)",
                        padding: "2px 9px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      2nd Position
                    </span>
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    Sep 2021 • Craft &amp; Detail
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.52 }}>
                    Achieved 2nd position in the school-level calligraphy competition — precision and visual flair in action.
                  </p>
                </div>
              </div>

              {/* Inter House Sports */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 22px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-mint-bg)",
                    color: "var(--accent-mint)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      Inter-House Sports Competition
                    </h4>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--accent-mint)",
                        background: "var(--accent-mint-bg)",
                        padding: "2px 9px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      2020 – 2021
                    </span>
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    SJS • Co-Curricular Participation
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.52 }}>
                    Actively participated in the Inter-House Sports Competition, building resilience and house spirit.
                  </p>
                </div>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div
              style={{
                position: "relative",
                background: "var(--accent-primary-light)",
                border: "2.5px solid var(--border-dark)",
                borderRadius: "var(--radius-lg)",
                padding: "24px",
                boxShadow: "var(--shadow-pop)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: "1.2rem",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Let&apos;s Connect on LinkedIn
                </div>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Follow my finance research, certifications, and MBA journey.
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/ritambhara-singh"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
                style={{
                  padding: "10px 20px",
                  fontSize: "0.9rem",
                  gap: "8px",
                  textDecoration: "none",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5A623"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>Open LinkedIn</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
