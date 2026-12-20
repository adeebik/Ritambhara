"use client";

import React from "react";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        backgroundColor: "var(--bg-dark)",
        color: "#ffffff",
        borderTop: "3px solid var(--accent-marigold)",
        padding: "60px 0 36px 0",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "36px",
            paddingBottom: "46px",
            borderBottom: "1px solid #2A3859",
          }}
        >
          {/* Bio Column */}
          <div style={{ maxWidth: "430px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "14px",
                  border: "2px solid var(--accent-marigold)",
                  backgroundColor: "#2447D6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "1.05rem",
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                RS
              </div>
              <div>
                <h3 style={{ fontSize: "1.22rem", fontWeight: 800, color: "#ffffff" }}>
                  Ritambhara Singh
                </h3>
                <p style={{ fontSize: "0.8rem", color: "#B0BDD6" }}>
                  Finance • Research • Brand Strategy
                </p>
              </div>
            </div>

            <p style={{ fontSize: "0.92rem", color: "#A2B1CE", lineHeight: 1.62 }}>
              MBA candidate at Lovely Professional University, former Finance Intern at Macs and Co., published corporate finance author, and founder of Animora Creations.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffffff", marginBottom: "14px" }}>
                Navigation
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "0.88rem",
                  color: "#B0BDD6",
                }}
              >
                <li><a href="#about" className="footer-link">About</a></li>
                <li><a href="#experience" className="footer-link">Experience</a></li>
                <li><a href="#skills" className="footer-link">Skills</a></li>
                <li><a href="#projects" className="footer-link">Projects</a></li>
                <li><a href="#education" className="footer-link">Education</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffffff", marginBottom: "14px" }}>
                Connect
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "0.88rem",
                  color: "#B0BDD6",
                }}
              >
                <li>
                  <a
                    href="https://www.linkedin.com/in/ritambhara-singh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    <svg
                      width="14"
                      height="14"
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
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:sritambhara05@gmail.com" className="footer-link">
                    <Mail size={14} color="#93C5FD" />
                    <span>sritambhara05@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+917898948102" className="footer-link">
                    <Phone size={14} color="#6EE7B7" />
                    <span>+91 7898948102</span>
                  </a>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <MapPin size={14} color="#E86438" />
                  <span>Phagwara, Punjab • India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Back to Top */}
          <div>
            <button
              onClick={scrollToTop}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "#1F2A47",
                color: "#F5A623",
                border: "2px solid #3C4D75",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              aria-label="Back to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "14px",
            marginTop: "24px",
            fontSize: "0.82rem",
            color: "#8090B0",
          }}
        >
          <div>© {new Date().getFullYear()} Ritambhara Singh. All rights reserved.</div>
          <div>Finance, Research &amp; Brand Portfolio • India</div>
        </div>
      </div>
    </footer>
  );
}
