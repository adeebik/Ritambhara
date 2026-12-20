"use client";

import React from "react";
import { X, Printer, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay resume-print-root" onClick={onClose}>
      <div
        className="modal-content editorial-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "880px",
          width: "100%",
          padding: "32px",
          maxHeight: "92vh",
          overflowY: "auto",
          position: "relative",
          border: "2.5px solid var(--border-dark)",
          boxShadow: "0 25px 60px rgba(22, 31, 54, 0.4)",
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* Modal Header Actions */}
        <div
          className="no-print"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
            paddingBottom: "16px",
            borderBottom: "2px solid var(--border-color)",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 800 }}>
              Ritambhara Singh — Resume
            </h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
              MBA (LPU) • BBA Finance (CCSU) • Auditing • Excel &amp; Power BI
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={handlePrint}
              className="btn-primary"
              style={{ padding: "8px 18px", fontSize: "0.85rem" }}
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                backgroundColor: "var(--bg-canvas)",
                border: "2px solid var(--border-dark)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "var(--shadow-pop-sm)",
                cursor: "pointer",
              }}
              aria-label="Close resume modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div
          className="resume-sheet"
          style={{
            background: "#FFFFFF",
            border: "1.5px solid var(--border-color)",
            borderRadius: "var(--radius-md)",
            padding: "28px",
            color: "var(--text-primary)",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          {/* Header */}
          <div style={{ borderBottom: "2px solid var(--border-dark)", paddingBottom: "14px" }}>
            <h2 style={{ fontSize: "1.95rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Ritambhara Singh
            </h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                marginTop: "8px",
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                fontWeight: 600,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <MapPin size={14} color="#2447D6" /> Phagwara, Punjab
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Phone size={14} color="#2447D6" /> 7898948102
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Mail size={14} color="#2447D6" /> sritambhara05@gmail.com
              </span>
              <a
                href="https://www.linkedin.com/in/ritambhara-singh"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "var(--accent-primary)" }}
              >
                <ExternalLink size={14} /> linkedin.com/in/ritambhara-singh
              </a>
            </div>
          </div>

          {/* Internships */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Internships
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
              <strong style={{ fontSize: "0.96rem" }}>Macs and Co. – Chartered Accountant Firm | Pune | Remote</strong>
              <span style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>May 2024 – Jul 2024</span>
            </div>
            <div style={{ fontSize: "0.88rem", fontStyle: "italic", color: "var(--text-secondary)", marginBottom: "6px" }}>
              Finance Intern
            </div>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "5px", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              <li>Strengthened audit readiness by examining financial statements and supporting documents to verify accuracy and compliance.</li>
              <li>Identified discrepancies in financial records and invoices by reconciling them against source documents, reducing the risk of reporting errors.</li>
              <li>Applied financial analysis and documentation practices to build a working understanding of accounting and compliance procedures.</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Skills learned:</strong> Basic Auditing &amp; Financial Analysis, Financial documentation, Analytical Thinking.</li>
            </ul>
          </div>

          {/* Projects / Live Projects */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Projects / Live Projects
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <strong style={{ color: "var(--text-primary)" }}>BNY Spectrum Programme | BNY, 4-Day Workshop</strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>Sep 2026</span>
                </div>
                <ul style={{ paddingLeft: "18px", marginTop: "4px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <li>Completed a 4-day BNY workshop covering mutual funds, private equity, NAV, real estate, financial statement analysis and AI applications in finance.</li>
                  <li>Built a working understanding of how mutual funds and private equity are structured, including NAV calculation.</li>
                  <li>Gained exposure to financial statement analysis and how AI is applied within BNY&apos;s operations.</li>
                </ul>
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <strong style={{ color: "var(--text-primary)" }}>Animora Creations: Anime Merchandise Brand | LPU</strong>
                  <span style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>Sep 2026</span>
                </div>
                <ul style={{ paddingLeft: "18px", marginTop: "4px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <li>Generated ₹21,459 in revenue by launching an anime merchandise brand for students aged 15–30, priced from ₹10 to ₹449.</li>
                  <li>Earned a ₹12,164 profit (~57% margin) on ₹9,295 in costs through budget-friendly pricing.</li>
                  <li>Built a consistent brand identity and Instagram presence across posts, reels and stories, using the tagline &quot;From Screen To Your World&quot;.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Research Work / Publications */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Research Work / Publications
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "0.88rem" }}>
              <strong>Published a Book Chapter – Capital Structure Efficiency and Cost of Capital</strong>
              <span style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>Nov 2026</span>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "3px" }}>
              Co-authored the chapter “Capital Structure Efficiency and Cost of Capital – a five year study of Blue Star Limited” in the book <em>Corporate Finance 360: Real-Time Perspectives and Applications</em> achieving 92% accuracy.
            </p>
          </div>

          {/* Certifications */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Certifications
            </h4>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "0.87rem", color: "var(--text-secondary)" }}>
              <li><strong style={{ color: "var(--text-primary)" }}>Microsoft Excel and Power Bi</strong> – Lovely Professional University (Nov 2026 – Dec 2026)</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Corporate Financial Statement Analysis</strong> – LinkedIn Learning (Nov 2026 – Dec 2026)</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Artificial Intelligence Literacy</strong> – EY (Ernst &amp; Young) (Nov 2026 – Dec 2026)</li>
            </ul>
          </div>

          {/* Voluntary Experience */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Voluntary Experience
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "0.88rem" }}>
              <strong>Finance Club – FinEdge | CCSU</strong>
              <span style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>Jun 2024 – Aug 2025</span>
            </div>
            <ul style={{ paddingLeft: "18px", marginTop: "4px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "0.87rem", color: "var(--text-secondary)" }}>
              <li>Coordinated finance-related events, workshops and interactive sessions, facilitating student engagement and financial literacy initiatives.</li>
              <li>Collaborated with club members in organizing competitions and participating in financial activities, strengthening event management, teamwork and leadership skills.</li>
            </ul>
          </div>

          {/* Awards & Extra-Curricular */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
            <div>
              <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
                Awards &amp; Achievements
              </h4>
              <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                <li>2nd position — Inter-house group singing competition (Aug 2021)</li>
                <li>2nd position — School-level calligraphy competition (Sep 2021)</li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
                Extra-Curricular
              </h4>
              <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                <li>School Captain | DAV (2021 – 2022)</li>
                <li>Inter House Sports Competition | SJS (2020 – 2021)</li>
              </ul>
            </div>
          </div>

          {/* Skills Summary */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Skills Summary
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              <div><strong style={{ color: "var(--text-primary)" }}>Tools/Platforms:</strong> MS-Office, MS-Excel, PowerPoint, Google Sheets, Canva, Power BI</div>
              <div><strong style={{ color: "var(--text-primary)" }}>Power Skills:</strong> Leadership, Adaptability &amp; Time Management, Analytical &amp; Decision Making</div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 style={{ fontSize: "0.88rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Education
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.88rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <span><strong>Lovely Professional University</strong>, Phagwara, Punjab — MBA</span>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Aug 2026 – May 2028</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <span><strong>CCS University</strong>, Greater Noida, UP — BBA (Finance); 75%</span>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Jul 2022 – Apr 2025</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <span><strong>D.A.V Public School</strong>, Nigahi, MP — Intermediate; 87.8%</span>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Jun 2021 – May 2022</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
