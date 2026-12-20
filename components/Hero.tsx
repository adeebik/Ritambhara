"use client";

import React from "react";
import Image from "next/image";
import { CircleCheck, BookOpen, MapPin, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        paddingTop: "42px",
        paddingBottom: "38px",
        overflow: "visible",
        zIndex: 10,
        width: "100%",
      }}
    >
      <div className="container" style={{ position: "relative", textAlign: "center" }}>
        {/* Location & Role Pill with Playful Spark Rays */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "20px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              style={{
                position: "absolute",
                left: "-34px",
                top: "-8px",
                transform: "rotate(-14deg)",
              }}
              aria-hidden="true"
            >
              <path
                d="M6 16L1 14M10 8L6 3M16 6L16 1"
                stroke="#2447D6"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>

            <div
              style={{
                border: "2px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                padding: "7px 20px",
                backgroundColor: "#FFFFFF",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "0.94rem",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <MapPin size={15} color="#E86438" />
              <span>Phagwara, India • MBA Candidate in Finance</span>
            </div>

            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              style={{
                position: "absolute",
                right: "-34px",
                top: "-8px",
                transform: "rotate(14deg)",
              }}
              aria-hidden="true"
            >
              <path
                d="M26 16L31 14M22 8L26 3M16 6L16 1"
                stroke="#F5A623"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Main Headline */}
        <h1
          style={{
            fontSize: "clamp(2.35rem, 4.8vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
            maxWidth: "940px",
            margin: "0 auto 16px auto",
            textAlign: "center",
          }}
        >
          Hi, I&apos;m{" "}
          <span
            style={{
              color: "var(--accent-primary)",
              position: "relative",
              display: "inline-block",
            }}
          >
            Ritambhara Singh
            <svg
              viewBox="0 0 300 20"
              fill="none"
              style={{
                position: "absolute",
                left: 0,
                bottom: "-10px",
                width: "100%",
                height: "15px",
              }}
              aria-hidden="true"
            >
              <path
                d="M3 13C75 3 225 4 297 12"
                stroke="#F5A623"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M12 16C90 9 205 9 282 15"
                stroke="#E86438"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          <span className="wave-hand" role="img" aria-label="waving hand">👋</span>
          <br />
          <span style={{ color: "var(--bg-dark)" }}>Numbers, Audits &amp; </span>
          <span style={{ color: "var(--accent-tangerine)", fontStyle: "italic", fontWeight: 700 }}>
            Bold Ideas
          </span>
        </h1>

        <p
          style={{
            fontSize: "clamp(1.02rem, 1.8vw, 1.18rem)",
            color: "var(--text-secondary)",
            maxWidth: "740px",
            margin: "0 auto 42px auto",
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          Finance-focused MBA candidate blending{" "}
          <strong style={{ color: "var(--text-primary)" }}>audit accuracy</strong>,{" "}
          <strong style={{ color: "var(--text-primary)" }}>corporate finance research</strong>, and{" "}
          <strong style={{ color: "var(--text-primary)" }}>Excel &amp; Power BI</strong> — with an entrepreneurial streak that turned anime passion into a{" "}
          <strong style={{ color: "var(--accent-tangerine)" }}>~57% margin brand</strong>.
        </p>

        {/* Hero 3-Column Stage */}
        <div
          className="hero-stage"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1160px",
            margin: "0 auto",
            minHeight: "430px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left Summary Quote Card */}
          <div
            className="hero-side-card hero-left-card"
            style={{
              width: "285px",
              textAlign: "left",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: "3.2rem",
                color: "var(--accent-tangerine)",
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                lineHeight: 0.72,
                marginBottom: "8px",
              }}
            >
              “
            </div>
            <p
              style={{
                fontSize: "0.96rem",
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                fontStyle: "italic",
                marginBottom: "14px",
              }}
            >
              From reconciling invoices at a CA firm to co-authoring a five-year study of Blue Star Limited — I enjoy making financial stories crystal clear and genuinely useful.
            </p>
            <div
              className="hero-left-meta"
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  background: "var(--accent-primary)",
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                <CircleCheck size={13} strokeWidth={2.6} />
              </span>
              <span
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                Ex-Finance Intern, Macs and Co.
              </span>
            </div>
          </div>

          {/* Center Cutout Portrait Stage */}
          <div
            className="hero-portrait-stage"
            style={{
              position: "relative",
              width: "390px",
              height: "430px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* Playful offset backdrop shape */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "326px",
                height: "392px",
                borderRadius: "165px 165px 32px 32px",
                background: "var(--accent-marigold)",
                border: "2.5px solid var(--border-dark)",
                transform: "translate(10px, -6px) rotate(2.5deg)",
                zIndex: 0,
              }}
            />

            {/* Main Arched Portrait Card */}
            <div
              style={{
                position: "relative",
                width: "328px",
                height: "392px",
                borderRadius: "165px 165px 30px 30px",
                background: "linear-gradient(155deg, #2447D6 0%, #1F358F 52%, #161F36 100%)",
                border: "2.5px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                zIndex: 2,
                overflow: "hidden",
              }}
            >
              {/* Subtle graph paper pattern */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                  pointerEvents: "none",
                }}
              />

              {/* Warm halo circle behind shoulders */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "38px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "225px",
                  height: "225px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(245, 166, 35, 0.36) 0%, rgba(232, 100, 56, 0.14) 55%, transparent 74%)",
                  pointerEvents: "none",
                }}
              />

              {/* Rotating tiny sparkle mark */}
              <div
                aria-hidden="true"
                className="spin-slow"
                style={{
                  position: "absolute",
                  top: "26px",
                  right: "34px",
                  color: "#F5A623",
                  zIndex: 3,
                }}
              >
                <svg width="26" height="26" viewBox="0 0 40 40" fill="currentColor">
                  <path d="M20 0L24 16L40 20L24 24L20 40L16 24L0 20L16 16L20 0Z" />
                </svg>
              </div>

              {/* Ritambhara's Cutout Portrait */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  zIndex: 4,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                }}
              >
                <Image
                  src="/ritambhara.png"
                  alt="Ritambhara Singh portrait in blazer"
                  width={1024}
                  height={977}
                  preload
                  style={{
                    width: "110%",
                    maxWidth: "none",
                    height: "auto",
                    objectFit: "contain",
                    objectPosition: "bottom center",
                    transform: "translateY(8px)",
                    filter: "drop-shadow(0 14px 24px rgba(10, 15, 30, 0.38))",
                  }}
                />
              </div>
            </div>

            {/* 4 Floating Sticker Pills */}
            <div
              className="sticker-pill float-badge"
              style={{
                position: "absolute",
                top: "52px",
                left: "-12px",
                zIndex: 15,
                backgroundColor: "#FEF6E4",
                ["--tilt" as string]: "-6deg",
                transform: "rotate(-6deg)",
                animationDelay: "0s",
              }}
            >
              <span>📊</span>
              <span>Excel &amp; Power BI</span>
            </div>

            <div
              className="sticker-pill dark float-badge"
              style={{
                position: "absolute",
                top: "82px",
                right: "-16px",
                zIndex: 15,
                ["--tilt" as string]: "6deg",
                transform: "rotate(6deg)",
                animationDelay: "0.7s",
              }}
            >
              <span>🧾</span>
              <span>Audit &amp; Finance</span>
            </div>

            <div
              className="sticker-pill tangerine float-badge"
              style={{
                position: "absolute",
                bottom: "112px",
                left: "-20px",
                zIndex: 15,
                ["--tilt" as string]: "4deg",
                transform: "rotate(4deg)",
                animationDelay: "1.4s",
              }}
            >
              <span>✨</span>
              <span>Animora Brand</span>
            </div>

            <div
              className="sticker-pill float-badge"
              style={{
                position: "absolute",
                bottom: "98px",
                right: "-22px",
                zIndex: 15,
                backgroundColor: "#EBF0FF",
                ["--tilt" as string]: "-5deg",
                transform: "rotate(-5deg)",
                animationDelay: "2s",
              }}
            >
              <span>🤖</span>
              <span>AI Literacy (EY)</span>
            </div>

            {/* Floating Action Pill Bar */}
            <div
              style={{
                position: "absolute",
                bottom: "-10px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 25,
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(22, 31, 54, 0.96)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "2px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                padding: "5px",
                boxShadow: "0 10px 28px rgba(22, 31, 54, 0.3)",
                whiteSpace: "nowrap",
              }}
            >
              <a
                href="#projects"
                style={{
                  background: "var(--accent-tangerine)",
                  color: "#FFFFFF",
                  padding: "8px 20px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  textDecoration: "none",
                }}
              >
                <span>Explore Work</span>
                <span style={{ fontSize: "0.95rem" }}>↗</span>
              </a>
              <a
                href="#contact"
                style={{
                  color: "#FBF8F3",
                  padding: "8px 18px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                Connect
              </a>
            </div>
          </div>

          {/* Right Credentials & Highlights Card */}
          <div
            className="hero-side-card hero-right-card"
            style={{
              width: "280px",
              textAlign: "right",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "10px",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                background: "var(--accent-marigold-bg)",
                color: "#9A6200",
                border: "1.5px solid var(--accent-marigold)",
                fontSize: "0.76rem",
                fontWeight: 700,
              }}
            >
              <Sparkles size={13} />
              <span>Class of 2028</span>
            </div>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.1rem, 3vw, 2.7rem)",
                fontWeight: 800,
                color: "var(--text-primary)",
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
              }}
            >
              MBA @ LPU
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--text-secondary)",
                fontWeight: 600,
                marginTop: "6px",
                lineHeight: 1.4,
              }}
            >
              BBA – Finance • CCSU (75%)
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "12px",
                padding: "6px 13px",
                borderRadius: "var(--radius-full)",
                background: "var(--accent-primary-light)",
                color: "var(--accent-primary)",
                fontSize: "0.78rem",
                fontWeight: 700,
                border: "1.5px solid rgba(36, 71, 214, 0.25)",
              }}
            >
              <BookOpen size={14} />
              <span>Published Book Chapter (2026)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
