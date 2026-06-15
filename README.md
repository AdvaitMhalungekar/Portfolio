# Advait Mhalungekar | AI Engineer & Generative AI Developer Portfolio

A personal portfolio website showcasing professional experience, academic research, achievements, and development systems in Artificial Intelligence, Machine Learning, and Generative AI.

Built from scratch using **React**, **Vite**, and **Vanilla CSS** with a modern, high-contrast glassmorphic design system.

---

## 🚀 Key Features

- **AI Systems Showcase**: Filterable and searchable grid of custom development projects (e.g. `SkillTrax`, `RAGForge`, `Keystroke Rhythm-Based Verifier`) with concise detail descriptions, implementation highlights, and live project space links.
- **Capabilities Section**: Compact, interactive technical capabilities grid categorized into:
  - _All Capabilities_ (Aggregated view)
  - _Generative AI & LLMs_
  - _Machine Learning & AI_
  - _Programming Languages_
  - _Frameworks & Tools_
- **High-Contrast Brand Icon System**: Clean visual icons loaded in their native brand colors via Devicon and Simple Icons, featuring white high-contrast fallback badges for dark-colored logos (e.g. Ollama, Flask, LangChain) so they look outstanding against the dark glass background.
- **Custom Pinecone SVG**: Inline customized green/brown Pinecone database logo to prevent 404 CDN dependencies.
- **Interactive Timeline**: Clean centered vertical timeline detailing professional internship tenures (IIIT Dharwad, Anulom Technologies) and freelance projects.
- **Achievements Showcase**: Highlight cards for Morpheus Hack 2026 (Women Safety Domain Winner) and AI Hack (International Finalist) incorporating ceremony photos.
- **Peer-Reviewed Publications**: Citation cards linking directly to Springer-published research chapters.
- **Responsive Layouts**: Designed mobile-first with spy-scrolling floating glass navbar.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (CSS variables, Custom radial-gradients, and Glassmorphism effects)
- **Icons**: [Lucide React](https://lucide.dev/), [Devicon](https://devicon.dev/), and [Simple Icons](https://simpleicons.org/)
- **Hosting / Delivery**: Ready for deployment to platforms like Netlify, Vercel, or GitHub Pages.

---

## 💻 Local Development

Follow these steps to run the portfolio locally:

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16.x or higher) installed.

### 2. Installation

Clone the repository and install dependencies:

```bash
# Clone the repository
git clone https://github.com/AdvaitMhalungekar/Portfolio.git

# Navigate into the project folder
cd Portfolio

# Install dependencies
npm install
```

### 3. Run Development Server

Start the local Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser to view the portfolio.

### 4. Build for Production

Generate optimized static bundle assets in the `/dist` directory:

```bash
npm run build
```

---

## ✉️ Contact Form Setup

The contact section includes a frontend form. You can choose between two methods to deliver emails sent through it:

### Method A: Web3Forms (Silent Background Delivery)

1. Get a free access key at [web3forms.com](https://web3forms.com/) (no registration password needed).
2. Open `src/components/Contact.jsx`.
3. Locate the `handleSubmit` method and replace the placeholder text with your access key:
   ```javascript
   body: JSON.stringify({
     access_key: "YOUR_WEB3FORMS_ACCESS_KEY", // Replace with your real key
     ...
   })
   ```
4. Form submissions will automatically deliver formatted HTML emails to your mailbox.

### Method B: Prefilled Mailto (Reverted Default)

The current script falls back to opening the visitor's local mail client pre-filled with the message details to send directly to `advaitmhalungekar74775@gmail.com`.
