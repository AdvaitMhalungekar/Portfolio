import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import logoWhite from "../assets/logo_white.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    // { label: 'Education', id: 'education' },
    { label: "Achievements", id: "achievements" },
    { label: "Publications", id: "publications" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // ScrollSpy Logic
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // Navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav className={`navbar-container ${isScrolled ? "scrolled" : ""}`}>
        {/* Logo */}
        <div
          onClick={() => handleNavClick("home")}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <img
            src={logoWhite}
            alt="Advait Logo"
            style={{
              width: "30px",
              height: "30px",
              objectFit: "contain",
              paddingRight: "10px",
              // borderRadius: '8px',
              // boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)',
            }}
          />
          {/* <span style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: 'var(--accent-cyan)',
            boxShadow: '0 0 10px var(--accent-cyan)',
          }} /> */}
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontWeight: "700",
              letterSpacing: "1px",
              fontSize: "1.1rem",
            }}
          >
            ADVAIT.M
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="nav-links">
          {navItems.map((item) => (
            <span
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${activeSection === item.id ? "active" : ""}`}
            >
              {item.label}
            </span>
          ))}
        </div>

        {/* Resume CTA */}
        <a
          href="https://drive.google.com/file/d/1tFPAEaDc1AQ47ZjROQT3KQoGMsFEpyME/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            borderRadius: "20px",
            textDecoration: "none",
          }}
        >
          Resume <FileText size={14} />
        </a>

        {/* Mobile menu toggle */}
        <div
          style={{ display: "none", cursor: "pointer" }}
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: "90px",
            left: "20px",
            width: "calc(100% - 40px)",
            background: "rgba(9, 13, 26, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            zIndex: "99",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.8)",
          }}
        >
          {navItems.map((item) => (
            <span
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                fontSize: "1.1rem",
                fontWeight: "600",
                padding: "8px 0",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                color:
                  activeSection === item.id
                    ? "var(--accent-cyan)"
                    : "var(--text-secondary)",
                cursor: "pointer",
              }}
            >
              {item.label}
            </span>
          ))}
        </div>
      )}

      {/* Adjusting styles dynamic injector for mobile menu */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
          .navbar-container button {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
