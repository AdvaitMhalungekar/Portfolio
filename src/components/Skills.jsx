import React, { useState } from 'react';
import SkillIcon from './SkillIcon';
import { Cpu, Brain, Code, Settings, ChevronRight, LayoutGrid } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Generative AI & LLMs',
      icon: <Brain size={18} />,
      skills: [
        'LangChain',
        'LangGraph',
        'LLaMA',
        'Ollama',
        'Hugging Face',
        'Pinecone',
        'AstraDB',
        'Langflow',
        'RAG',
        'Evals'
      ]
    },
    {
      title: 'Machine Learning & AI',
      icon: <Cpu size={18} />,
      skills: [
        'TensorFlow',
        'Scikit-learn',
        'NLP',
        'Computer Vision',
        'YOLOv3',
        'Speech Processing',
        'Feature Engineering'
      ]
    },
    {
      title: 'Programming Languages',
      icon: <Code size={18} />,
      skills: [
        'Python',
        'Java',
        'C',
        'C++',
        'Dart',
        'PHP',
        'HTML',
        'CSS',
        'SQL'
      ]
    },
    {
      title: 'Frameworks & Tools',
      icon: <Settings size={18} />,
      skills: [
        'Flask',
        'FastAPI',
        'Flutter',
        'Git',
        'Blender',
        'VS Code',
        'Tesseract OCR',
        'YouTube Data API'
      ]
    }
  ];

  // Dynamically compile all skills for the 'All' category
  const allSkills = Array.from(new Set(skillCategories.flatMap(cat => cat.skills)));

  const displayCategories = [
    {
      title: 'All',
      icon: <LayoutGrid size={18} />,
      skills: allSkills
    },
    ...skillCategories
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  const activeData = displayCategories.find(cat => cat.title === activeCategory) || displayCategories[0];

  return (
    <section id="skills">
      <div className="section-title-wrapper">
        <span className="section-subtitle">02 / Capabilities</span>
        <h2 className="section-title">Technical Expertise</h2>
      </div>

      <div className="glass-panel" style={{ padding: '24px 28px', minHeight: '320px' }}>
        {/* Category Selection Tabs */}
        <div className="skills-tabs-container" style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          paddingBottom: '20px',
          marginBottom: '24px'
        }}>
          {displayCategories.map((category, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(category.title)}
              className={`skills-tab-btn ${activeCategory === category.title ? 'active' : ''}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '30px',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                background: activeCategory === category.title ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                border: activeCategory === category.title ? '1.5px solid var(--accent-cyan)' : '1.5px solid rgba(255, 255, 255, 0.05)',
                color: activeCategory === category.title ? 'var(--accent-cyan)' : 'var(--text-secondary)'
              }}
            >
              {category.icon}
              {category.title}
            </button>
          ))}
        </div>

        {/* Unified Category Title Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <ChevronRight size={14} style={{ color: 'var(--accent-cyan)' }} />
          <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-mono)', fontWeight: '600', color: 'var(--text-primary)' }}>
            {activeData.title} Stack
          </h3>
        </div>

        {/* Selected skills grid */}
        <div className="skills-grid">
          {activeData.skills.map((skill, skillIdx) => (
            <div
              key={skillIdx}
              className="skill-card"
              style={{
                background: 'rgba(10, 15, 30, 0.45)',
                border: '1.5px solid rgba(255, 255, 255, 0.04)'
              }}
            >
              <div className="skill-icon-wrapper" style={{
                filter: 'drop-shadow(0 2px 6px rgba(6, 182, 212, 0.08))'
              }}>
                <SkillIcon name={skill} />
              </div>
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-tab-btn:hover {
          border-color: var(--accent-cyan) !important;
          color: var(--accent-cyan) !important;
          background: rgba(6, 182, 212, 0.04) !important;
          transform: translateY(-2px);
        }
        .skills-tab-btn.active {
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.2);
        }
        
        .skill-card img {
          filter: none !important;
          transition: all 0.3s ease;
        }
        .skill-card:hover img {
          filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.2)) !important;
        }

        @media (max-width: 600px) {
          .skills-tabs-container {
            flex-direction: column;
            align-items: stretch;
          }
          .skills-tab-btn {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
