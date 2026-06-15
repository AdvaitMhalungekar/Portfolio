import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: "c601c99e-d3e1-4dc7-af29-c1c3b7431886", // Replace with your free key
        name: formData.name,
        email: formData.email,
        subject: formData.subject || "Portfolio Contact Request",
        message: formData.message
      })
    })
      .then(() => {
        setStatus({ submitting: false, success: true, error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
      });
  };


  const socialLinks = [
    { name: 'GitHub', icon: <Github size={20} />, url: 'https://github.com/AdvaitMhalungekar' },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, url: 'https://linkedin.com/in/advait-mhalungekar' }
  ];

  return (
    <section id="contact" style={{ paddingBottom: '140px' }}>
      <div className="section-title-wrapper">
        <span className="section-subtitle">08 / Connection</span>
        <h2 className="section-title">Get In Touch</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '48px', alignItems: 'stretch' }} className="contact-grid">
        {/* Contact info details */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '32px' }} className="contact-info-panel">
          <div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px' }}>Let's discuss opportunities.</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.02rem' }}>
              Open for discussions regarding internship options, freelance contracts, startup collaborations, or full-time roles in artificial intelligence.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Primary Email */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{
                  padding: '12px',
                  background: 'rgba(6, 182, 212, 0.08)',
                  border: '1px solid rgba(6, 182, 212, 0.15)',
                  color: 'var(--accent-cyan)',
                  borderRadius: '10px'
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>Email</h4>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=advaitmhalungekar74775@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.95rem'
                    }}
                    className="hover-accent"
                  >
                    advaitmhalungekar74775@gmail.com
                  </a>
                </div>
              </div>

              {/* Alt Email */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{
                  padding: '12px',
                  background: 'rgba(168, 85, 247, 0.08)',
                  border: '1px solid rgba(168, 85, 247, 0.15)',
                  color: 'var(--accent-purple)',
                  borderRadius: '10px'
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>University Email</h4>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=advait.mhalungekar24@vit.edu"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.95rem'
                    }}
                    className="hover-accent"
                  >
                    advait.mhalungekar24@vit.edu
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{
                  padding: '12px',
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.15)',
                  color: 'var(--accent-teal)',
                  borderRadius: '10px'
                }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>Phone</h4>
                  <a href="tel:+919529404484" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.95rem' }} className="hover-accent">
                    +91 9529404484
                  </a>
                </div>
              </div>

              {/* Location */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  color: 'var(--text-secondary)',
                  borderRadius: '10px'
                }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>Location</h4>
                  <span style={{ fontSize: '0.95rem' }}>Pune, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '12px' }}>Social Gateways</h4>
            <div style={{ display: 'flex', gap: '12px' }}>
              {socialLinks.map((social, sIdx) => (
                <a
                  key={sIdx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '44px',
                    height: '44px',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    color: 'var(--text-secondary)',
                    transition: 'var(--transition-smooth)'
                  }}
                  className="social-btn"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="glass-panel" style={{ padding: '40px' }}>
          {status.success ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              padding: '20px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: 'var(--accent-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                animation: 'pulseGlow 2s infinite'
              }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '8px' }}>Transmission Successful</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '300px' }}>
                Thank you. Your message has been routed and logged. Advait will get back to you shortly.
              </p>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setStatus({ submitting: false, success: false, error: null })}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Collaboration"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Describe your project or role details..."
                  className="form-control"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status.submitting}
                style={{ width: '100%', marginTop: '10px' }}
              >
                {status.submitting ? 'Transmitting...' : 'Send Message'} <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .hover-accent:hover {
          color: var(--accent-cyan) !important;
        }
        .social-btn:hover {
          color: var(--accent-cyan) !important;
          border-color: var(--accent-cyan) !important;
          background: rgba(6, 182, 212, 0.08) !important;
          transform: translateY(-2px);
        }
        
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
