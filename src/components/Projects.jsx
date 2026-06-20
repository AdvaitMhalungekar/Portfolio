import React, { useState } from "react";
import { ExternalLink, Search, BookOpen } from "lucide-react";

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

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const projects = [
    {
      name: "SkillTrax",
      description:
        "AI-powered learning pathway generator with an integrated AI interviewer conducting custom mock evaluations based on generated skill roadmaps.",
      technologies: [
        "LangChain",
        "LLaMA",
        "Python",
        "Flask",
        "OpenCV",
        "Librosa",
      ],
      highlights: [
        "Skill Gap Analysis",
        "AI Interviewer",
        "Job description based roadmaps",
      ],
      github: "https://github.com/AdvaitMhalungekar/SkillTraxx_For_Interviews",
      demo: "https://huggingface.co/spaces/advait09/SkillTrax",
      published: true,
      category: "Generative AI",
    },
    {
      name: "RAGForge",
      description:
        " Production-grade Research Paper Q&A system with 4 extractor PDF pipeline, with quality-gated fallback chain",
      technologies: [
        "Python",
        "LangGraph",
        "FAISS",
        "BM25",
        "FastAPI",
        "Streamlit",
        "RAGAS",
      ],
      highlights: [
        "Hybrid retrieval (FAISS + BM25 + RRF)",
        "HyDE query rewriting",
        "Guardrails and RAGAS evaluation",
      ],
      github: "https://github.com/AdvaitMhalungekar/RAGForge",
      demo: "https://huggingface.co/spaces/Purva09/RAGForge",
      published: false,
      category: "Generative AI",
    },
    {
      name: "CritiqueAI",
      description:
        "Agentic GitHub PR reviewer that runs parallel specialist agents: security scanner, performance analyst, style checker, and test coverage auditor, producing a structured prioritized review with severity labels and inline fix suggestions.",
      technologies: [
        "LangGraph",
        "LangChain",
        "Python",
        "GitHub API",
        "Pydantic",
        "AST",
      ],
      highlights: [
        "Parallel multi-agent fan-out",
        "AST-based static analysis tooling",
        "Severity-routed structured critique output",
      ],
      github: "https://github.com/AdvaitMhalungekar/CritiqueAII",
      demo: "https://huggingface.co/spaces/advait09/CritiqueAI",
      published: false,
      category: "Agentic AI",
    },
    {
      name: "Keystroke-Based User Verifier",
      description:
        "Keystroke Dynamics based User Verification System using machine learning.",
      technologies: [
        "Python",
        "Scikit-learn",
        "Feature Engineering",
        "XGBoost",
      ],
      highlights: [
        "Uses XGBoost for multi-class classification",
        "Key dwell and flight-time extraction",
        "Real-time Prediction",
      ],
      github:
        "https://github.com/AdvaitMhalungekar/Keystroke-Rhythm-Based-User-Verifier",
      demo: "https://huggingface.co/spaces/advait09/keystroke-based-verifier",
      published: false,
      category: "Machine Learning",
    },
    {
      name: "Algorithm Battlefield",
      description:
        "A gamified Flask web application where two players compete by running algorithms from different categories and comparing their performance (execution time and memory usage).",
      technologies: ["HTML", "CSS", "Python", "Flask", "Gemini API"],
      highlights: [
        "34+ Algorithms across 8 categories.",
        "Real-time Performance Metrics",
        "AI-Driven Explainable Performance",
      ],
      github: "https://github.com/AdvaitMhalungekar/Algorithm-Battlefield",
      demo: "https://huggingface.co/spaces/Purva09/algorithm-battlefield",
      published: true,
      category: "Software Development",
    },
    {
      name: "CommIntell",
      description:
        "AI-powered YouTube comment analyzer that classifies comments as suggestive or non-suggestive and generates summaries of viewer feedback, improvements, content requests & audience preferences.",
      technologies: ["Python", "Scikit-learn", "NLTK", "Joblib", "Flask"],
      highlights: [
        "AI-Powered Suggestive Comment Detection",
        "Viewer Feedback & Content Idea Extraction",
        "Actionable Insights for Content Creators",
      ],
      github: "https://github.com/AdvaitMhalungekar/CommIntel",
      demo: "",
      published: false,
      category: "Machine Learning",
    },
  ];

  const categories = [
    "All",
    "Generative AI",
    "Machine Learning",
    "Software Development",
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = filter === "All" || project.category === filter;
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects">
      <div className="section-title-wrapper">
        <span className="section-subtitle">05 / Works</span>
        <h2 className="section-title">AI Systems Showcase</h2>
      </div>

      {/* Filter and Search Bar */}
      <div
        className="filter-wrapper"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "24px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        {/* Category Tabs */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setFilter(cat)}
              className={`btn btn-sm ${filter === cat ? "btn-primary" : "btn-secondary"}`}
              style={{ borderRadius: "20px" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div
          style={{ position: "relative", minWidth: "260px" }}
          className="search-container"
        >
          <Search
            size={18}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }}
          />
          <input
            type="text"
            placeholder="Search systems or tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-control"
            style={{
              paddingLeft: "38px",
              paddingTop: "10px",
              paddingBottom: "10px",
              borderRadius: "20px",
              fontSize: "0.9rem",
            }}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: "32px",
        }}
        className="projects-grid"
      >
        {filteredProjects.map((project, index) => (
          <div
            key={index}
            className="glass-panel project-card"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              padding: "30px",
            }}
          >
            {/* Project Details */}
            <div>
              {/* Header: Title and Publication Badge */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "16px",
                  gap: "12px",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: "700",
                    lineHeight: "1.2",
                  }}
                >
                  {project.name}
                </h3>

                {project.published && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(16, 185, 129, 0.12)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      color: "var(--accent-teal)",
                      borderRadius: "20px",
                      padding: "4px 10px",
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-mono)",
                      fontWeight: "600",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <BookOpen size={12} /> Published
                  </span>
                )}
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-secondary)",
                  marginBottom: "20px",
                  lineHeight: "1.5",
                }}
              >
                {project.description}
              </p>

              {/* Highlights */}
              <div style={{ marginBottom: "24px" }}>
                <h4
                  style={{
                    fontSize: "0.85rem",
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: "10px",
                  }}
                >
                  Key Implementations
                </h4>
                <ul
                  style={{
                    paddingLeft: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {project.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--text-secondary)",
                        listStyleType: "square",
                      }}
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer: Technologies & Links */}
            <div>
              {/* Tech list */}
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap",
                  marginBottom: "24px",
                }}
              >
                {project.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      borderRadius: "4px",
                      padding: "2px 8px",
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-mono)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                  paddingTop: "20px",
                }}
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                  }}
                >
                  <Github size={16} /> Repository
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link demo-link"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "0.9rem",
                      color: "var(--accent-cyan)",
                      textDecoration: "none",
                    }}
                  >
                    <ExternalLink size={16} /> Live Space
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .project-card {
          transition: var(--transition-smooth);
        }
        .project-link {
          transition: var(--transition-fast);
        }
        .project-link:hover {
          color: #fff !important;
        }
        .demo-link:hover {
          color: var(--accent-teal) !important;
          text-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
        }
        
        @media (max-width: 480px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
