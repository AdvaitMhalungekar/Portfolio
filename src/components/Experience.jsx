import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Agentic AI Intern',
      company: 'AI Adventures LLP',
      period: 'July 2026 – Present',
      highlights: [
        'Building production-grade AI agents using LLMs, RAG, tool calling, and memory systems.',
        'Developing agentic workflows with Python, vector databases, and modern AI frameworks.',
        'Designing prompt engineering and evaluation pipelines for reliable AI applications.'
      ],
      type: 'internship'
    },
    {
      role: 'Freelance AI Developer',
      company: 'AI Adventures LLP',
      period: 'January 2026 – April 2026',
      highlights: [
        'Worked on an AI-powered mock interview platform.',
        'Personalized interviews based on resume profile.',
        'Evaluation based on correctness and behavioral (speech and expressions) aspects.',
      ],
      type: 'freelance'
    },
    {
      role: 'Healthcare AI Intern',
      company: 'IIIT Dharwad',
      period: 'September 2025 – February 2026',
      highlights: [
        'Built hybrid ASR (Automatic Speech Recognition) and DSP (Digital Signal Processing) pipelines.',
        'Worked with Faster-Whisper, Librosa, and Parselmouth.',
        'Extracted clinical speech biomarkers to identify vocal characteristics.',
        'Developed speech analysis workflows for Parkinson\'s disease classification.'
      ],
      type: 'internship'
    },
    {
      role: 'AI Intern – Document Intelligence',
      company: 'Anulom Technologies Pvt. Ltd.',
      period: 'September 2025 – December 2025',
      highlights: [
        'Designed a vision-based document segregation system.',
        'Automated classification of KYC and legal documents.',
        'Generated bank-wise document context using GPT Vision.',
        'Built page-level document separation workflows.'
      ],
      type: 'internship'
    }
  ];

  return (
    <section id="experience">
      <div className="section-title-wrapper">
        <span className="section-subtitle">03 / Career</span>
        <h2 className="section-title">Professional Experience</h2>
      </div>

      <div style={{ maxWidth: '850px', margin: '0 auto' }} className="exp-grid">
        {/* Timeline */}
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>

              <div className="glass-panel" style={{ padding: '28px' }}>
                <span className="timeline-date">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} /> {exp.period}
                  </span>
                </span>

                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '4px' }}>
                  {exp.role}
                </h3>

                <h4 style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.95rem',
                  color: 'var(--accent-cyan)',
                  fontWeight: '600',
                  marginBottom: '20px'
                }}>
                  {exp.company}
                </h4>

                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none' }}>
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--accent-cyan)', marginTop: '4px', flexShrink: 0 }} />
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
