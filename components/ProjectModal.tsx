"use client";

import React from "react";
import { X, CheckCircle } from "lucide-react";

export type ProjectVisualType = "animora" | "bny-spectrum" | "research-chapter";

export interface ProjectData {
  id: string;
  num: string;
  category: string;
  filterKey: "venture" | "finance" | "research";
  period: string;
  title: string;
  subtitle: string;
  description: string;
  fullStory?: string[];
  metrics: { value: string; label: string; arrow?: boolean }[];
  highlights: string[];
  visualType: ProjectVisualType;
  tags: string[];
}

export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  if (type === "animora") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #2D1B4E 0%, #E86438 118%)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#FBD38D", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Student Brand • LPU
          </span>
          <span style={{ fontSize: "0.72rem", fontWeight: 700, background: "rgba(255,255,255,0.2)", color: "#FFFFFF", padding: "3px 10px", borderRadius: "9999px" }}>
            Sep 2026
          </span>
        </div>

        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.35rem", fontWeight: 800 }}>
            Animora Creations
          </div>
          <div style={{ fontSize: "0.84rem", color: "#FFE5D9", marginTop: "3px", fontStyle: "italic" }}>
            “From Screen To Your World”
          </div>
        </div>

        {/* Unit Economics Breakdown */}
        <div style={{ background: "rgba(22, 31, 54, 0.45)", borderRadius: "14px", padding: "14px", border: "1px solid rgba(255,255,255,0.18)" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#FDE68A", textTransform: "uppercase", marginBottom: "10px" }}>
            P&amp;L Snapshot (INR)
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.8rem", fontWeight: 700 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                <span>Revenue</span>
                <span>₹21,459</span>
              </div>
              <div style={{ height: "8px", background: "rgba(255,255,255,0.16)", borderRadius: "999px", overflow: "hidden" }}>
                <div style={{ width: "100%", height: "100%", background: "#F5A623" }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                <span>Profit (~57% Margin)</span>
                <span style={{ color: "#6EE7B7" }}>₹12,164</span>
              </div>
              <div style={{ height: "8px", background: "rgba(255,255,255,0.16)", borderRadius: "999px", overflow: "hidden" }}>
                <div style={{ width: "57%", height: "100%", background: "#34D399" }} />
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                <span>Costs</span>
                <span style={{ color: "#FCA5A5" }}>₹9,295</span>
              </div>
              <div style={{ height: "8px", background: "rgba(255,255,255,0.16)", borderRadius: "999px", overflow: "hidden" }}>
                <div style={{ width: "43%", height: "100%", background: "#FB7185" }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#FFE5D9", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.18)" }}>
          <span>Pricing: ₹10 – ₹449</span>
          <span>Target: Students 15–30</span>
        </div>
      </div>
    );
  }

  if (type === "bny-spectrum") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #101A35 0%, #1F3E9E 100%)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#93C5FD", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            BNY • 4-Day Workshop
          </span>
          <span style={{ fontSize: "0.72rem", fontWeight: 700, background: "rgba(245, 166, 35, 0.25)", color: "#FDE68A", padding: "3px 10px", borderRadius: "9999px" }}>
            Sep 2026
          </span>
        </div>

        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", fontWeight: 800 }}>
            BNY Spectrum Programme
          </div>
          <div style={{ fontSize: "0.82rem", color: "#C7D7FE", marginTop: "3px" }}>
            Asset Management • Statement Analysis • AI in Finance
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {[
            { label: "Module 01", title: "Mutual Funds & NAV", accent: "#F5A623" },
            { label: "Module 02", title: "Private Equity", accent: "#6EE7B7" },
            { label: "Module 03", title: "Real Estate & FS", accent: "#93C5FD" },
            { label: "Module 04", title: "AI in Operations", accent: "#FDBA74" },
          ].map((mod) => (
            <div
              key={mod.label}
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: "12px",
                padding: "11px 12px",
              }}
            >
              <div style={{ fontSize: "0.68rem", color: mod.accent, fontWeight: 700, textTransform: "uppercase" }}>
                {mod.label}
              </div>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "0.94rem", fontWeight: 700, marginTop: "3px" }}>
                {mod.title}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#C7D7FE", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
          <span>Live Exposure • BNY</span>
          <span>4-Day Intensive</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg, #161F36 0%, #0F4C4C 100%)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#6EE7B7", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Published Book Chapter
        </span>
        <span style={{ fontSize: "0.72rem", fontWeight: 700, background: "rgba(245, 166, 35, 0.28)", color: "#FDE68A", padding: "3px 10px", borderRadius: "9999px" }}>
          Nov 2026
        </span>
      </div>

      {/* Book Cover Card */}
      <div
        style={{
          background: "#FBF8F3",
          color: "#161F36",
          borderRadius: "14px",
          padding: "16px 18px",
          borderLeft: "8px solid #E86438",
          boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ fontSize: "0.68rem", fontWeight: 800, color: "#2447D6", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Corporate Finance 360
        </div>
        <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.08rem", fontWeight: 800, lineHeight: 1.25, marginTop: "6px" }}>
          Capital Structure Efficiency &amp; Cost of Capital
        </div>
        <div style={{ fontSize: "0.78rem", color: "#48536E", marginTop: "5px" }}>
          A five-year study of <strong>Blue Star Limited</strong>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", textAlign: "center" }}>
        <div style={{ background: "rgba(255,255,255,0.08)", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.14)" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.18rem", color: "#F5A623" }}>92%</div>
          <div style={{ fontSize: "0.7rem", color: "#C8ECE4" }}>Achieved Accuracy</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.08)", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.14)" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.18rem", color: "#6EE7B7" }}>5 Years</div>
          <div style={{ fontSize: "0.7rem", color: "#C8ECE4" }}>Empirical Study</div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", color: "#C8ECE4", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.14)" }}>
        <span>Co-Authored Chapter</span>
        <span>Real-Time Perspectives</span>
      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content editorial-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "920px",
          width: "100%",
          padding: "32px",
          maxHeight: "92vh",
          overflowY: "auto",
          position: "relative",
          border: "2.5px solid var(--border-dark)",
          boxShadow: "0 25px 60px rgba(22, 31, 54, 0.4)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "24px",
            paddingBottom: "16px",
            borderBottom: "2px solid var(--border-color)",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.05rem",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  background: "var(--accent-marigold-bg)",
                  padding: "3px 10px",
                  borderRadius: "8px",
                  border: "1.5px solid var(--border-dark)",
                }}
              >
                {project.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "var(--accent-primary)",
                  background: "var(--accent-primary-light)",
                  padding: "3px 12px",
                  borderRadius: "var(--radius-full)",
                }}
              >
                {project.category}
              </span>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)" }}>
                {project.period}
              </span>
            </div>
            <h3 style={{ fontSize: "1.6rem", fontWeight: 800, lineHeight: 1.25 }}>
              {project.title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginTop: "4px" }}>
              {project.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "var(--bg-canvas)",
              border: "2px solid var(--border-dark)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "var(--shadow-pop-sm)",
              cursor: "pointer",
              flexShrink: 0,
            }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Visual Preview */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "330px",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            border: "2px solid var(--border-dark)",
            boxShadow: "var(--shadow-pop-sm)",
            marginBottom: "28px",
          }}
        >
          <ProjectVisual type={project.visualType} />
        </div>

        {/* Metrics Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
            marginBottom: "28px",
          }}
        >
          {project.metrics.map((m, idx) => (
            <div key={idx} className="metric-box">
              <div className="metric-value">
                <span>{m.value}</span>
                {m.arrow && <span className="metric-arrow">↑</span>}
              </div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div style={{ marginBottom: "28px" }}>
          <h4 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "12px" }}>
            Overview &amp; Key Takeaways
          </h4>
          <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "14px" }}>
            {project.description}
          </p>
          {project.fullStory && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {project.fullStory.map((paragraph, idx) => (
                <p key={idx} style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.62 }}>
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Highlights */}
        <div style={{ marginBottom: "28px" }}>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: "12px" }}>
            Highlights
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "10px",
            }}
          >
            {project.highlights.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg-canvas)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-sm)",
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                <CheckCircle size={18} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "16px", borderTop: "1.5px dashed var(--border-color)" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                background: "var(--bg-canvas)",
                border: "1px solid var(--border-color)",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
