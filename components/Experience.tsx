"use client";

import React from "react";
import { FileText, Calendar, MapPin } from "lucide-react";

interface ExpItem {
  id: string;
  initials: string;
  badgeBg: string;
  kindLabel: string;
  kindBg: string;
  kindColor: string;
  role: string;
  company: string;
  location: string;
  period: string;
  kpis: { value: string; label: string }[];
  bullets: string[];
  tags: string[];
}

const experiences: ExpItem[] = [
  {
    id: "macs-and-co",
    initials: "MC",
    badgeBg: "#2447D6",
    kindLabel: "Internship",
    kindBg: "var(--accent-primary-light)",
    kindColor: "var(--accent-primary)",
    role: "Finance Intern",
    company: "Macs and Co. – Chartered Accountant Firm",
    location: "Pune • Remote",
    period: "May 2024 – Jul 2024",
    kpis: [
      { value: "Audit", label: "Readiness & Compliance" },
      { value: "Invoices", label: "Source Reconciliation" },
      { value: "3 Months", label: "Remote CA Firm Tenure" },
    ],
    bullets: [
      "Strengthened audit readiness by examining financial statements and supporting documents to verify accuracy and compliance.",
      "Identified discrepancies in financial records and invoices by reconciling them against source documents, reducing the risk of reporting errors.",
      "Applied financial analysis and documentation practices to build a working understanding of accounting and compliance procedures.",
    ],
    tags: [
      "Basic Auditing",
      "Financial Analysis",
      "Financial Documentation",
      "Invoice Reconciliation",
      "Analytical Thinking",
    ],
  },
  {
    id: "finedge-ccsu",
    initials: "FE",
    badgeBg: "#E86438",
    kindLabel: "Voluntary & Community",
    kindBg: "var(--accent-tangerine-bg)",
    kindColor: "var(--accent-tangerine)",
    role: "Student Coordinator",
    company: "Finance Club – FinEdge | CCSU",
    location: "Greater Noida, UP",
    period: "Jun 2024 – Aug 2025",
    kpis: [
      { value: "14+ Mo", label: "Active Club Tenure" },
      { value: "Workshops", label: "Financial Literacy Drives" },
      { value: "Events", label: "Competitions & Sessions" },
    ],
    bullets: [
      "Coordinated finance-related events, workshops, and interactive sessions, facilitating student engagement and financial literacy initiatives.",
      "Collaborated with club members in organizing competitions and participating in financial activities, strengthening event management, teamwork, and leadership skills.",
    ],
    tags: [
      "Financial Literacy",
      "Event Management",
      "Teamwork",
      "Leadership",
      "Community Building",
    ],
  },
];

interface ExperienceProps {
  onOpenResume: () => void;
}

export default function Experience({ onOpenResume }: ExperienceProps) {
  return (
    <section id="experience" style={{ padding: "70px 0 90px 0" }}>
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "38px",
          }}
        >
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            experience &amp; community<span className="dot">.</span>
          </h2>

          <button
            onClick={onOpenResume}
            className="btn-outline"
            style={{
              fontSize: "0.88rem",
              padding: "9px 20px",
              borderRadius: "var(--radius-full)",
            }}
          >
            <FileText size={15} />
            <span>View Full Resume</span>
          </button>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: "42px" }}>
          <div
            style={{
              position: "absolute",
              left: "16px",
              top: "20px",
              bottom: "20px",
              width: "3px",
              background: "linear-gradient(180deg, #2447D6 0%, #E86438 100%)",
              borderRadius: "2px",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {experiences.map((exp) => (
              <div key={exp.id} style={{ position: "relative" }}>
                {/* Initials badge on timeline */}
                <div
                  style={{
                    position: "absolute",
                    left: "-42px",
                    top: "6px",
                    width: "36px",
                    height: "36px",
                    borderRadius: "11px",
                    backgroundColor: exp.badgeBg,
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: "0.85rem",
                    boxShadow: "0 4px 12px rgba(22, 31, 54, 0.2)",
                    border: "2.5px solid #FBF8F3",
                    zIndex: 2,
                  }}
                >
                  {exp.initials}
                </div>

                {/* Card */}
                <div
                  className="editorial-card"
                  style={{
                    padding: "30px 32px",
                    border: "2px solid var(--border-dark)",
                    boxShadow: "var(--shadow-pop)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "18px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          background: exp.kindBg,
                          color: exp.kindColor,
                          padding: "4px 12px",
                          borderRadius: "var(--radius-full)",
                          marginBottom: "8px",
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {exp.kindLabel}
                      </span>
                      <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)" }}>
                        {exp.role}
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: "10px",
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          color: "var(--accent-primary)",
                          marginTop: "4px",
                        }}
                      >
                        <span>{exp.company}</span>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: "var(--text-muted)",
                          }}
                        >
                          <MapPin size={13} color="#E86438" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "var(--bg-canvas)",
                        border: "1.5px solid var(--border-dark)",
                        padding: "6px 14px",
                        borderRadius: "var(--radius-full)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                      }}
                    >
                      <Calendar size={13} color="#2447D6" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Quick Scope Strip */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                      gap: "10px",
                      marginBottom: "20px",
                    }}
                  >
                    {exp.kpis.map((kpi, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: "var(--bg-canvas)",
                          border: "1.5px solid var(--border-color)",
                          borderRadius: "var(--radius-md)",
                          padding: "11px 14px",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "1.22rem",
                            fontWeight: 800,
                            color: "var(--text-primary)",
                            lineHeight: 1.15,
                          }}
                        >
                          {kpi.value}
                        </div>
                        <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "var(--text-muted)", marginTop: "2px" }}>
                          {kpi.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bullets */}
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "16px 0",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {exp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          fontSize: "0.96rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.6,
                        }}
                      >
                        <span
                          style={{
                            color: exp.badgeBg,
                            marginTop: "1px",
                            flexShrink: 0,
                            fontWeight: 900,
                          }}
                        >
                          ✦
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginTop: "18px",
                      paddingTop: "14px",
                      borderTop: "1.5px dashed var(--border-color)",
                    }}
                  >
                    {exp.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          background: "var(--bg-canvas)",
                          color: "var(--text-primary)",
                          border: "1px solid var(--border-color)",
                          padding: "4px 11px",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
