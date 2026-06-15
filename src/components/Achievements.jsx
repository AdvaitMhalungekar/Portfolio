import React from 'react';
import { Trophy, Users, ExternalLink, Calendar } from 'lucide-react';
import hackathonImg from '../assets/morpheus_hack.jpg';
import aiHackImg from '../assets/ai-hack.jpeg';

export default function Achievements() {
  const achievements = [
    {
      title: 'Domain Winner – Women Safety',
      event: 'Morpheus Hack 2026',
      description: 'Won the Women Safety domain by engineering an AI-driven emergency response platform. The system integrated mobile clients, automated emergency communications, live geolocation tracking, analytical dashboards, and custom IoT-based hardware monitoring to deliver immediate responses during critical threats.',
      hasImage: true,
      image: hackathonImg,
      badge: 'First Place'
    },
    {
      title: 'International Finalist',
      event: 'AI Hack',
      description: 'Selected among approximately 100 finalist teams from over 1000 international participating teams, highlighting rigorous algorithmic design and technical execution in AI capabilities.',
      hasImage: true,
      image: aiHackImg,
      badge: 'Top 10%'
    }
  ];

  return (
    <section id="achievements">
      <div className="section-title-wrapper">
        <span className="section-subtitle">06 / Benchmarks</span>
        <h2 className="section-title">Major Achievements</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {achievements.map((ach, index) => (
          <div key={index} className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: ach.hasImage ? '1.1fr 0.9fr' : '1fr', gap: '0' }} className="achieve-grid">

              {/* Text Side */}
              <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{
                    padding: '8px',
                    background: 'rgba(250, 204, 21, 0.1)',
                    border: '1px solid rgba(250, 204, 21, 0.25)',
                    color: '#facc15',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Trophy size={20} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    color: 'var(--accent-cyan)',
                    background: 'rgba(6, 182, 212, 0.08)',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    border: '1px solid rgba(6, 182, 212, 0.2)'
                  }}>
                    {ach.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '8px', lineHeight: '1.2' }}>
                  {ach.title}
                </h3>

                <h4 style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  color: 'var(--text-secondary)',
                  fontWeight: '600',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  {ach.event}
                </h4>

                <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: ach.link ? '24px' : '0' }}>
                  {ach.description}
                </p>

                {ach.link && (
                  <div>
                    <a
                      href={ach.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ borderRadius: '20px', display: 'inline-flex', gap: '6px' }}
                    >
                      Verify Hackathon Entry <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>

              {/* Image Side (only if applicable) */}
              {ach.hasImage && (
                <div style={{ position: 'relative', overflow: 'hidden', minHeight: '300px' }} className="achieve-image-container">
                  <img
                    src={ach.image}
                    alt={`${ach.event} presentation`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      position: 'absolute',
                      top: '0',
                      left: '0'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--bg-dark) 0%, transparent 15%, transparent 85%, var(--bg-dark) 100%)',
                    pointerEvents: 'none'
                  }} className="horizontal-overlay"></div>
                </div>
              )}

            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 992px) {
          .achieve-grid {
            grid-template-columns: 1fr !important;
          }
          .achieve-image-container {
            height: 320px;
          }
          .horizontal-overlay {
            background: linear-gradient(180deg, var(--bg-dark) 0%, transparent 15%, transparent 85%, var(--bg-dark) 100%) !important;
          }
        }
      `}</style>
    </section>
  );
}
