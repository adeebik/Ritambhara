"use client";

import React from "react";
import Image from "next/image";
import { Calculator, BookOpenCheck, Sparkles, ArrowRight, MapPin, GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" style={{ padding: "92px 0" }}>
      <div className="container">
        <div
          className="about-grid"
          style={{
            display: "grid",
            gap: "52px",
            alignItems: "center",
          }}
        >
          {/* Left: Bio & Highlights */}
          <div>
            <h2 className="section-title">
              about<span className="dot">.</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <p
                style={{
                  fontSize: "1.1rem",
                  lineHeight: 1.72,
                  color: "var(--text-secondary)",
                }}
              >
                I&apos;m <strong style={{ color: "var(--text-primary)" }}>Ritambhara Singh</strong>, an MBA candidate at{" "}
                <span
                  style={{
                    borderBottom: "3px solid var(--accent-marigold)",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  Lovely Professional University
                </span>{" "}
                (2026–2028) and a BBA – Finance graduate from CCS University (75%, 2022–2025). I love turning messy spreadsheets and financial records into stories people can act on.
              </p>

              <p
                style={{
                  fontSize: "1.1rem",
                  lineHeight: 1.72,
                  color: "var(--text-secondary)",
                }}
              >
                During my Finance Internship at{" "}
                <strong style={{ color: "var(--text-primary)" }}>Macs and Co.</strong> (Chartered Accountant Firm), I sharpened my eye for detail by examining financial statements, reconciling invoices against source documents, and strengthening audit readiness.
              </p>

              <p
                style={{
                  fontSize: "1.1rem",
                  lineHeight: 1.72,
                  color: "var(--text-secondary)",
                }}
              >
                Outside the ledger, I&apos;m equally energized by building things from scratch: co-authoring a published corporate finance chapter on{" "}
                <strong style={{ color: "var(--text-primary)" }}>Blue Star Limited</strong>, completing the{" "}
                <strong style={{ color: "var(--text-primary)" }}>BNY Spectrum Programme</strong>, and launching{" "}
                <strong style={{ color: "var(--accent-tangerine)" }}>Animora Creations</strong> — a student-focused anime merchandise brand generating ₹21,459 in revenue at a ~57% margin.
              </p>
            </div>

            {/* 3 Value Proposition Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
                marginTop: "32px",
              }}
            >
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Calculator size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    Audit &amp; Finance
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Reconciliation &amp; Statements
                  </p>
                </div>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "var(--accent-marigold-bg)",
                    color: "#B46900",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <BookOpenCheck size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    Research &amp; BI
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Excel, Power BI &amp; Papers
                  </p>
                </div>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "var(--accent-tangerine-bg)",
                    color: "var(--accent-tangerine)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    Brand &amp; Leadership
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Animora &amp; FinEdge Club
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Snapshot Card */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "410px",
                borderRadius: "var(--radius-xl)",
                border: "2.5px solid var(--border-dark)",
                backgroundColor: "#FFFFFF",
                boxShadow: "var(--shadow-pop)",
                overflow: "hidden",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {/* Location & Status Top Bar */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                <div
                  style={{
                    backgroundColor: "var(--bg-dark)",
                    color: "#ffffff",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <MapPin size={13} color="#F5A623" />
                  <span>Phagwara, Punjab</span>
                </div>

                <span
                  style={{
                    backgroundColor: "var(--accent-mint-bg)",
                    color: "var(--accent-mint)",
                    border: "1px solid rgba(15, 148, 115, 0.3)",
                    padding: "5px 12px",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                  }}
                >
                  Open to Internships
                </span>
              </div>

              {/* Portrait Banner */}
              <div
                style={{
                  borderRadius: "var(--radius-lg)",
                  border: "2px solid var(--border-dark)",
                  background: "linear-gradient(135deg, #161F36 0%, #2447D6 100%)",
                  padding: "16px 20px 0 20px",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "82px",
                    height: "88px",
                    borderRadius: "18px 18px 0 0",
                    background: "var(--accent-marigold)",
                    border: "2px solid #FFFFFF",
                    borderBottom: "none",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/ritambhara.png"
                    alt="Ritambhara Singh"
                    width={1024}
                    height={977}
                    style={{
                      width: "118%",
                      maxWidth: "none",
                      height: "auto",
                      objectFit: "contain",
                      transform: "translateY(4px)",
                    }}
                  />
                </div>
                <div style={{ paddingBottom: "16px" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.28rem", fontWeight: 800 }}>
                    Ritambhara Singh
                  </div>
                  <div style={{ fontSize: "0.83rem", color: "#DCE6FF", marginTop: "3px" }}>
                    Finance • Research • Strategy
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "#FBD38D", marginTop: "4px", fontWeight: 600 }}>
                    “From Screen To Your World”
                  </div>
                </div>
              </div>

              {/* Quick Snapshot Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div
                  style={{
                    background: "var(--accent-marigold-bg)",
                    border: "1.5px solid #F2D79B",
                    borderRadius: "var(--radius-md)",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#9A6200", textTransform: "uppercase" }}>
                    Side Venture
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.18rem", fontWeight: 800, marginTop: "4px" }}>
                    ~57% Margin
                  </div>
                  <div style={{ fontSize: "0.77rem", color: "var(--text-secondary)" }}>
                    Animora Creations
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--accent-primary-light)",
                    border: "1.5px solid #C6D4FF",
                    borderRadius: "var(--radius-md)",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent-primary)", textTransform: "uppercase" }}>
                    Publication
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.18rem", fontWeight: 800, marginTop: "4px" }}>
                    92% Accuracy
                  </div>
                  <div style={{ fontSize: "0.77rem", color: "var(--text-secondary)" }}>
                    Blue Star Ltd. Study
                  </div>
                </div>
              </div>

              {/* Education Tag */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 14px",
                  background: "var(--bg-canvas)",
                  borderRadius: "var(--radius-md)",
                  border: "1.5px solid var(--border-color)",
                  fontSize: "0.83rem",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                }}
              >
                <GraduationCap size={18} color="#2447D6" style={{ flexShrink: 0 }} />
                <span>MBA (2026–28), LPU • BBA Finance &apos;25, CCSU</span>
              </div>

              {/* Card Footer Bar */}
              <div
                style={{
                  background: "var(--bg-canvas)",
                  border: "1.5px solid var(--border-dark)",
                  borderRadius: "var(--radius-md)",
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>
                    Connect on LinkedIn
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    /in/ritambhara-singh
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/ritambhara-singh"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "0.84rem",
                    fontWeight: 700,
                    color: "var(--accent-primary)",
                  }}
                >
                  <span>Profile</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
