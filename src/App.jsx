import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Publications from './components/Publications';
import Contact from './components/Contact';

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Cyber Grid Background lines */}
      <div className="cyber-grid" />

      {/* Background Glowing Ambient Orbs */}
      <div className="glow-orb orb-1" />
      <div className="glow-orb orb-2" />
      <div className="glow-orb orb-3" />

      {/* Navigation floating menu */}
      <Navbar />

      {/* Main Content Sections */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Publications />
        <Contact />
      </main>

      {/* Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        background: 'rgba(4, 6, 11, 0.9)',
        padding: '40px 24px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            color: 'var(--accent-cyan)',
            fontWeight: '600',
            letterSpacing: '1px'
          }}>
            ADVAIT MHALUNGEKAR
          </span>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © {currentYear} Advait Mhalungekar
          </p>
          <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem' }}>
            <a href="#about" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} className="hover-accent">About</a>
            <a href="#projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} className="hover-accent">Projects</a>
            <a href="#experience" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} className="hover-accent">Experience</a>
            <a href="#contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} className="hover-accent">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
