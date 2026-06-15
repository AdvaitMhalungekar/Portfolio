import React from 'react';
import { GraduationCap, Landmark, Calendar, Percent } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      institution: 'Vishwakarma Institute of Technology (VIT), Pune',
      degree: 'B.Tech in Artificial Intelligence & Data Science',
      period: '2024 – 2027',
      metricLabel: 'CGPA',
      metricValue: '9.04',
      badgeColor: 'rgba(6, 182, 212, 0.1)',
      badgeBorder: 'rgba(6, 182, 212, 0.25)',
      badgeTextColor: 'var(--accent-cyan)'
    },
    {
      institution: 'Government Polytechnic Kolhapur',
      degree: 'Diploma in Information Technology',
      period: '2021 – 2024',
      metricLabel: 'Percentage',
      metricValue: '93.12%',
      badgeColor: 'rgba(168, 85, 247, 0.1)',
      badgeBorder: 'rgba(168, 85, 247, 0.25)',
      badgeTextColor: 'var(--accent-purple)'
    },
    {
      institution: 'Mahaveer English School, Kolhapur',
      degree: 'Secondary School Certificate (SSC)',
      period: '2021',
      metricLabel: 'Percentage',
      metricValue: '96.00%',
      badgeColor: 'rgba(16, 185, 129, 0.1)',
      badgeBorder: 'rgba(16, 185, 129, 0.25)',
      badgeTextColor: 'var(--accent-teal)'
    }
  ];

  return (
    <section id="education">
      <div className="section-title-wrapper">
        <span className="section-subtitle">04 / Academy</span>
        <h2 className="section-title">Academic Journey</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {educationList.map((edu, index) => (
          <div key={index} className="glass-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Top Info */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: 'var(--accent-cyan)'
                }}>
                  <GraduationCap size={24} />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)'
                }}>
                  <Calendar size={14} /> {edu.period}
                </div>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', lineHeight: '1.3', marginBottom: '8px' }}>
                {edu.degree}
              </h3>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                <Landmark size={14} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem' }}>{edu.institution}</span>
              </div>
            </div>

            {/* Metric Footer */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: edu.badgeColor,
              border: `1px solid ${edu.badgeBorder}`,
              borderRadius: '8px',
              padding: '10px 16px',
              marginTop: '10px'
            }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Academic Score
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.1rem',
                fontWeight: '700',
                color: edu.badgeTextColor
              }}>
                {edu.metricLabel}: {edu.metricValue}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
