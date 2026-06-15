import React from 'react';
import freelanceWorkImg from '../assets/freelance_work.jpg';
import { Award, GraduationCap, Code2, Cpu } from 'lucide-react';

export default function About() {
  return (
    <section id="about">
      <div className="section-title-wrapper">
        <span className="section-subtitle">01 / Profile</span>
        <h2 className="section-title">About Me</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px', alignItems: 'center' }} className="about-grid">
        {/* About Left Text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={{ fontSize: '1.8rem', fontWeight: '600', lineHeight: '1.3' }}>
            A passionate engineer focused on <span className="gradient-text grad-text-ai">building practical intelligent applications</span>.
          </h3>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            My journey began with a Diploma in Information Technology where I built solid foundations in core software engineering. Driven by the massive shift in intelligence, I transitioned to a B.Tech in Artificial Intelligence & Data Science at the Vishwakarma Institute of Technology (VIT), Pune.
          </p>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            I focus entirely on execution and product engineering. Instead of purely theoretical research, I build software that implements Large Language Models (LLMs), Retrieval-Augmented Generation (RAG) pipelines, Agentic AI architectures, Computer Vision, Speech Processing, and Intelligent Automation workflows to solve practical bottlenecks.
          </p>

        </div>

        {/* About Right Image with Custom Glow */}
        <div style={{ display: 'flex', justifyContent: 'center' }} className="portrait-container">
          <div className="about-image-frame">
            <div className="about-frame-glow-bg"></div>
            <div className="about-frame-inner">
              <img
                src={freelanceWorkImg}
                alt="Advait at Work"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  position: 'relative',
                  zIndex: 2,
                  transition: 'var(--transition-smooth)',
                }}
                className="about-portrait-img"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-image-frame {
          position: relative;
          width: 100%;
          max-width: 440px;
          height: auto;
          background: rgba(8, 20, 32, 0.65);
          border: 1.5px solid rgba(6, 182, 212, 0.35);
          border-radius: 20px;
          padding: 0;
          overflow: hidden;
          transition: var(--transition-smooth);
        }
        .about-frame-glow-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, rgba(6, 182, 212, 0.35) 0%, rgba(16, 185, 129, 0.1) 50%, transparent 75%);
          filter: blur(25px);
          opacity: 0.6;
          z-index: 0;
          transition: var(--transition-smooth);
        }
        .about-frame-inner {
          position: relative;
          background: linear-gradient(135deg, rgba(8, 20, 32, 0.9) 0%, rgba(4, 8, 14, 0.95) 100%);
          border-radius: 18px;
          overflow: hidden;
          z-index: 1;
        }
        .about-image-frame:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: rgba(6, 182, 212, 0.7);
          box-shadow: 0 20px 45px -10px rgba(6, 182, 212, 0.4);
        }
        .about-image-frame:hover .about-frame-glow-bg {
          opacity: 0.9;
          transform: scale(1.1);
        }
        .about-image-frame:hover .about-portrait-img {
          transform: scale(1.05);
        }
        
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .portrait-container {
            justify-content: center;
          }
        }
        
        @media (max-width: 480px) {
          .about-image-frame {
            max-width: 300px;
          }
        }
      `}</style>
    </section>
  );
}
