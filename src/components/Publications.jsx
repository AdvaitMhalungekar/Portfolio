import React from 'react';
import { BookOpen, ExternalLink, Award } from 'lucide-react';

export default function Publications() {
  const publications = [
    {
      title: 'SkillTrax: Personalized AI-Based Learning Pathway Generator',
      link: 'https://link.springer.com/chapter/10.1007/978-3-032-06703-6_38',
      project: 'SkillTrax',
      publisher: 'Springer Lecture Notes',
      summary: 'Outlines the design and validation of an intelligent learning pathway system that customizes roadmaps to address individual developer skill gaps.'
    },
    {
      title: 'Improving Algorithmic Grasping using Sustainable and Explainable Gamified Performance Metrics',
      link: 'https://link.springer.com/chapter/10.1007/978-3-032-27160-0_15',
      project: 'Algorithm Battlefield',
      publisher: 'Springer Lecture Notes',
      summary: 'Details how gamified metrics and explainable ML scoring structures enhance complex algorithmic education and code benchmark visualization.'
    }
  ];

  return (
    <section id="publications">
      <div className="section-title-wrapper">
        <span className="section-subtitle">07 / Validation</span>
        <h2 className="section-title">Academic Publications</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }} className="publications-grid">
        {publications.map((pub, index) => (
          <div key={index} className="glass-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '32px',
            position: 'relative'
          }}>
            {/* Top Area */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  color: 'var(--accent-purple)',
                  background: 'rgba(168, 85, 247, 0.08)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  border: '1px solid rgba(168, 85, 247, 0.2)'
                }}>
                  {pub.publisher}
                </span>

                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)'
                }}>
                  Linked Project: <strong style={{ color: 'var(--accent-cyan)' }}>{pub.project}</strong>
                </span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', lineHeight: '1.4', marginBottom: '12px' }}>
                {pub.title}
              </h3>

              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.5' }}>
                {pub.summary}
              </p>
            </div>

            {/* Bottom Citation Verification */}
            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Award size={14} style={{ color: 'var(--accent-cyan)' }} /> Peer Reviewed
              </span>
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ borderRadius: '20px', display: 'inline-flex', gap: '6px', padding: '6px 14px' }}
              >
                Springer Link <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .publications-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
