"use client";

import React, { useState } from "react";
import { Mail, Phone, Copy, MessageCircle, Clock, Send } from "lucide-react";

interface ContactProps {
  onShowToast: (msg: string) => void;
}

export default function Contact({ onShowToast }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [opportunity, setOpportunity] = useState("Finance Internship / Role");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onShowToast(`Copied ${label} to clipboard!`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const subject = encodeURIComponent(`[Portfolio] ${opportunity} — from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterest: ${opportunity}\n\n${message}`);
    setTimeout(() => {
      setSubmitting(false);
      window.location.href = `mailto:sritambhara05@gmail.com?subject=${subject}&body=${body}`;
      setName("");
      setEmail("");
      setMessage("");
      onShowToast("Opening your email client to send the message!");
    }, 350);
  };

  return (
    <section id="contact" style={{ padding: "80px 0 100px 0" }}>
      <div className="container">
        {/* Title & Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div
            className="sticker-pill marigold"
            style={{
              marginBottom: "18px",
              border: "2px solid var(--border-dark)",
            }}
          >
            <span>✨</span>
            <span>Let&apos;s Connect</span>
          </div>

          <h2
            style={{
              fontSize: "clamp(2.35rem, 5vw, 3.9rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              maxWidth: "820px",
              margin: "0 auto 16px auto",
              lineHeight: 1.12,
            }}
          >
            Ready to talk{" "}
            <span style={{ color: "var(--accent-primary)" }}>finance</span>,{" "}
            <span style={{ color: "var(--accent-tangerine)", fontStyle: "italic" }}>research</span>, or big ideas?
          </h2>

          <p className="section-subtitle" style={{ margin: "0 auto", textAlign: "center" }}>
            Open for Finance &amp; Audit internships, corporate finance research collaborations, Excel &amp; Power BI projects, and exciting brand conversations.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gap: "38px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {/* Left: Contact Methods */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {/* Email Card */}
            <div
              className="editorial-card"
              style={{
                padding: "24px 26px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={23} />
                </div>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    DIRECT EMAIL
                  </div>
                  <a
                    href="mailto:sritambhara05@gmail.com"
                    style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}
                  >
                    sritambhara05@gmail.com
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy("sritambhara05@gmail.com", "Email")}
                className="btn-outline"
                style={{ padding: "8px 16px", fontSize: "0.85rem" }}
              >
                <Copy size={15} />
                <span>Copy</span>
              </button>
            </div>

            {/* Phone & WhatsApp Card */}
            <div
              className="editorial-card"
              style={{
                padding: "24px 26px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "var(--accent-mint-bg)",
                    color: "var(--accent-mint)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={23} />
                </div>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    PHONE &amp; WHATSAPP
                  </div>
                  <a
                    href="tel:+917898948102"
                    style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}
                  >
                    +91 7898948102
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <a
                  href="https://wa.me/917898948102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    padding: "8px 16px",
                    fontSize: "0.85rem",
                    backgroundColor: "#0F9473",
                    borderColor: "var(--border-dark)",
                    textDecoration: "none",
                  }}
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => handleCopy("+91 7898948102", "Phone number")}
                  className="btn-outline"
                  style={{ padding: "8px 14px", fontSize: "0.85rem" }}
                  aria-label="Copy phone number"
                >
                  <Copy size={15} />
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div
              className="editorial-card"
              style={{
                padding: "24px 26px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "var(--accent-marigold-bg)",
                    color: "#9A6200",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#9A6200"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    LINKEDIN PROFILE
                  </div>
                  <div style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                    Ritambhara Singh
                  </div>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/ritambhara-singh"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
                style={{ padding: "8px 18px", fontSize: "0.85rem", textDecoration: "none" }}
              >
                <span>Connect</span>
                <span>↗</span>
              </a>
            </div>

            {/* Location & Focus Pill */}
            <div
              style={{
                background: "var(--bg-canvas)",
                border: "1.5px dashed #C7BFA9",
                borderRadius: "var(--radius-md)",
                padding: "18px 22px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <Clock size={20} color="var(--accent-tangerine)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                <strong style={{ color: "var(--text-primary)" }}>Currently:</strong> Pursuing MBA at Lovely Professional University, Phagwara — open to remote and on-site finance roles across India.
              </div>
            </div>
          </div>

          {/* Right: Direct Message Form */}
          <div
            className="editorial-card"
            style={{
              padding: "36px",
              border: "2.5px solid var(--border-dark)",
              boxShadow: "var(--shadow-pop)",
            }}
          >
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "6px" }}>
                Send a Quick Note
              </h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "24px" }}>
                Have a role, research idea, or collaboration in mind? Drop a note below.
              </p>

              <div style={{ marginBottom: "16px" }}>
                <label
                  htmlFor="contact-name"
                  style={{
                    display: "block",
                    fontSize: "0.84rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Ananya Verma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label
                  htmlFor="contact-email"
                  style={{
                    display: "block",
                    fontSize: "0.84rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Work Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label
                  htmlFor="contact-topic"
                  style={{
                    display: "block",
                    fontSize: "0.84rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Opportunity / Topic
                </label>
                <select
                  id="contact-topic"
                  value={opportunity}
                  onChange={(e) => setOpportunity(e.target.value)}
                  className="form-input"
                >
                  <option value="Finance Internship / Role">Finance Internship / Role</option>
                  <option value="Auditing & Compliance">Auditing &amp; Compliance</option>
                  <option value="Excel & Power BI Analytics">Excel &amp; Power BI Analytics</option>
                  <option value="Corporate Finance Research">Corporate Finance Research</option>
                  <option value="Brand & Other Collaboration">Brand &amp; Other Collaboration</option>
                </select>
              </div>

              <div style={{ marginBottom: "22px" }}>
                <label
                  htmlFor="contact-message"
                  style={{
                    display: "block",
                    fontSize: "0.84rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Share role details, project goals, or a quick hello..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-input"
                  style={{ resize: "vertical" }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
                style={{ width: "100%", padding: "14px" }}
              >
                <span>{submitting ? "Preparing Email..." : "Send Message"}</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
