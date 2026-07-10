import React, { useState, useEffect } from "react";
import { FileText, ArrowRight, BrainCircuit } from "lucide-react";
import portraitImg from "../assets/advait_portrait.jpg";

const Github = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const titles = [
    "an AI Engineer",
    "a Gen AI Developer",
    "a ML Developer",
    "a Software Dev.",
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = titles[titleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(70);

        if (currentText === fullText) {
          // Pause at end
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === "") {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "120px",
        paddingBottom: "60px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Hero Left Content */}
        <div style={{ zIndex: 10 }}>
          {/* <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 182, 212, 0.08)',
            border: '1px solid rgba(6, 182, 212, 0.2)',
            borderRadius: '20px',
            padding: '6px 16px',
            marginBottom: '24px'
          }}>
            <BrainCircuit size={16} className="grad-text-ai" style={{ color: 'var(--accent-cyan)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: '600', letterSpacing: '0.5px' }}>
              INTELLIGENT SYSTEMS & AI PRODUCTS
            </span>
          </div> */}

          <h1
            style={{
              fontSize: "3.8rem",
              lineHeight: "1.1",
              fontWeight: "800",
              marginBottom: "16px",
            }}
            className="hero-name"
          >
            Hi, I'm <br />
            <span
              className="gradient-text grad-text-ai"
              style={{ position: "relative" }}
            >
              Advait Mhalungekar
            </span>
          </h1>

          <h2
            style={{
              fontSize: "2rem",
              height: "50px",
              marginBottom: "24px",
              fontWeight: "500",
              color: "var(--text-secondary)",
            }}
          >
            I am {" "}
            <span
              className="cursor-blink"
              style={{ color: "#fff", fontWeight: "700" }}
            >
              {currentText}
            </span>
          </h2>

          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              marginBottom: "40px",
              maxWidth: "500px",
            }}
          >
            I build practical AI applications, large language model systems,
            agentic solutions, and intelligent automated software designed to
            solve complex real-world problems.
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              marginBottom: "48px",
            }}
          >
            <button
              onClick={handleScrollToProjects}
              className="btn btn-primary"
            >
              View AI Systems <ArrowRight size={18} />
            </button>
            <a
              href="https://drive.google.com/file/d/1IgReK-DNN9IGC00sz9mk43OuPnQy_ICJ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Resume <FileText size={18} />
            </a>
          </div>

          {/* Social Links & Resume Access */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span
              style={{
                fontSize: "0.85rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Connect & Access
            </span>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(255, 255, 255, 0.1)",
              }}
            />
            <div style={{ display: "flex", gap: "16px" }}>
              <a
                href="https://github.com/AdvaitMhalungekar"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                title="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/advait-mhalungekar"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                title="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Right - Circular Portrait Image */}
        <div
          style={{ display: "flex", justifyContent: "center" }}
          className="portrait-container"
        >
          <div className="hero-portrait-circle-wrapper">
            <img
              src={portraitImg}
              alt="Advait Mhalungekar Portrait"
              className="hero-portrait-circle-img"
            />
          </div>
        </div>
      </div>

      <style>{`
        .social-icon-btn {
          color: var(--text-secondary);
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
        }
        .social-icon-btn:hover {
          color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.08);
          border-color: rgba(6, 182, 212, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(6, 182, 212, 0.15);
        }
        
        .hero-portrait-circle-wrapper {
          width: 320px;
          height: 320px;
          border-radius: 50%;
          border: 3px solid var(--accent-cyan);
          box-shadow: 0 0 25px rgba(6, 182, 212, 0.45);
          overflow: hidden;
          background: rgba(8, 20, 32, 0.45);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }
        .hero-portrait-circle-wrapper:hover {
          border-color: #fff;
          box-shadow: 0 0 35px rgba(6, 182, 212, 0.75);
          transform: scale(1.03) translateY(-4px);
        }
        .hero-portrait-circle-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: var(--transition-smooth);
        }
        .hero-portrait-circle-wrapper:hover .hero-portrait-circle-img {
          transform: scale(1.08);
        }
        
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 60px !important;
            text-align: center;
          }
          .hero-name {
            font-size: 3rem !important;
          }
          .hero-graphic-container {
            order: -1;
          }
          .hero-grid > div {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .portrait-container {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .hero-portrait-circle-wrapper {
            width: 260px !important;
            height: 260px !important;
          }
        }
      `}</style>
    </section>
  );
}
