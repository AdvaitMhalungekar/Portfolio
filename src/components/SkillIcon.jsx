import React from 'react';
import * as Icons from 'lucide-react';

export default function SkillIcon({ name }) {
  const iconStyle = {
    width: '28px',
    height: '28px',
    objectFit: 'contain',
    display: 'block',
    transition: 'all 0.3s ease',
  };

  const nameLower = name.toLowerCase().trim();

  // Custom high-fidelity inline Pinecone SVG
  if (nameLower === 'pinecone') {
    return (
      <svg viewBox="0 0 24 24" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L6 8h12L12 2z" fill="#36cc84" />
        <path d="M12 7l-7 7h14L12 7z" fill="#12b866" />
        <path d="M12 12l-8 8h16l-8-8z" fill="#0b7a43" />
        <path d="M11 20h2v3h-2v-3z" fill="#6d4c41" />
      </svg>
    );
  }

  // Devicon mappings for colored, high-contrast brand icons
  const deviconMap = {
    'python': 'python/python-original.svg',
    'java': 'java/java-original.svg',
    'c': 'c/c-original.svg',
    'c++': 'cplusplus/cplusplus-original.svg',
    'dart': 'dart/dart-original.svg',
    'php': 'php/php-original.svg',
    'html': 'html5/html5-original.svg',
    'css': 'css3/css3-original.svg',
    'sql': 'sqlite/sqlite-original.svg',
    'fastapi': 'fastapi/fastapi-original.svg',
    'flutter': 'flutter/flutter-original.svg',
    'git': 'git/git-original.svg',
    'blender': 'blender/blender-original.svg',
    'vs code': 'vscode/vscode-original.svg',
    'tensorflow': 'tensorflow/tensorflow-original.svg',
    'scikit-learn': 'scikitlearn/scikitlearn-original.svg',
  };

  // Simple Icons mappings (specifically targeting light/visible colors or forcing white fallback /fff)
  const simpleIconsMap = {
    'langchain': 'langchain/fff', // Dark brand color -> forced white
    'llama': 'meta',              // Blue color -> visible
    'ollama': 'ollama/fff',       // Black brand color -> forced white
    'hugging face': 'huggingface',// Yellow color -> visible
    'flask': 'flask/fff',         // Black brand color -> forced white
    'youtube data api': 'youtube' // Red color -> visible
  };

  // Non-brand capabilities to clean Lucide technical icons
  const lucideMap = {
    'langgraph': 'GitMerge',
    'astradb': 'Database',
    'langflow': 'GitFork',
    'rag': 'Layers',
    'nlp': 'BrainCircuit',
    'computer vision': 'Eye',
    'yolov3': 'Target',
    'speech processing': 'Volume2',
    'feature engineering': 'Activity',
    'tesseract ocr': 'ScanFace',
    'llm evaluation': 'ClipboardCheck',
    'llm eval': 'ClipboardCheck',
    'eval': 'ClipboardCheck'
  };

  // 1. Try Devicon first for full brand coloring
  if (deviconMap[nameLower]) {
    const file = deviconMap[nameLower];
    const url = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${file}`;
    return (
      <img 
        src={url} 
        alt={`${name} icon`} 
        style={iconStyle}
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    );
  }

  // 2. Try Simple Icons
  if (simpleIconsMap[nameLower]) {
    const slug = simpleIconsMap[nameLower];
    const url = `https://cdn.simpleicons.org/${slug}`;
    return (
      <img 
        src={url} 
        alt={`${name} icon`} 
        style={iconStyle}
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    );
  }

  // 3. Try Lucide Icons
  const lucideIconName = lucideMap[nameLower];
  if (lucideIconName) {
    const LucideIcon = Icons[lucideIconName];
    if (LucideIcon) {
      return <LucideIcon size={24} style={{ color: 'var(--accent-cyan)' }} />;
    }
  }

  // 4. Default fallback
  return <Icons.Cpu size={24} style={{ color: 'var(--accent-cyan)' }} />;
}

