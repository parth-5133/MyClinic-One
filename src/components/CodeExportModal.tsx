import React, { useState } from 'react';
import { Code, FileText, Check, Copy, X, ExternalLink } from 'lucide-react';

interface CodeExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodeExportModal: React.FC<CodeExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'css'>('html');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MyClinic One — B2B Medical Practice SaaS</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <!-- NAVBAR -->
  <header class="navbar">
    <div class="container navbar-container">
      <a href="#" class="brand-logo">
        <div class="brand-icon">✚</div>
        <span>MyClinic<span style="color: var(--primary-600)"> One</span></span>
      </a>

      <nav>
        <ul class="nav-links">
          <li><a href="#features" class="nav-link">Features</a></li>
          <li><a href="#ehr" class="nav-link">Patient EHR</a></li>
          <li><a href="#pricing" class="nav-link">Pricing</a></li>
          <li><a href="#faq" class="nav-link">FAQ</a></li>
        </ul>
      </nav>

      <div class="nav-actions">
        <button class="btn btn-outline">Sign In</button>
        <button class="btn btn-primary">Start Free Trial</button>
      </div>
    </div>
  </header>

  <main>
    <!-- HERO SECTION -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <span class="badge">⚡ Next-Gen Medical Practice Platform</span>
          <h1 class="hero-title">All-in-One Cloud SaaS for Modern <span>Medical Clinics</span></h1>
          <p class="hero-subtitle">Streamline patient check-ins, clinical documentation, digital e-prescriptions, staff RBAC permissions, and billing.</p>
          <div class="hero-buttons">
            <button class="btn btn-primary">Launch Live Interactive Demo →</button>
            <button class="btn btn-outline">Book Practice Consultation</button>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES GRID -->
    <section id="features" class="section">
      <div class="container">
        <div class="section-header">
          <span class="badge">Comprehensive Feature Suite</span>
          <h2>Designed for Every Clinical Role</h2>
        </div>
        <div class="grid-3">
          <div class="card">
            <div class="card-icon">📁</div>
            <h3 class="card-title">Patient EHR Engine</h3>
            <p class="card-text">Complete patient medical history and diagnostic uploads.</p>
          </div>
          <div class="card">
            <div class="card-icon">📅</div>
            <h3 class="card-title">Appointment Calendar</h3>
            <p class="card-text">Staff-managed queue and doctor availability schedules.</p>
          </div>
          <div class="card">
            <div class="card-icon">💊</div>
            <h3 class="card-title">E-Prescription Suite</h3>
            <p class="card-text">Standardized medication search, dosage, and PDF printing.</p>
          </div>
        </div>
      </div>
    </section>
  </main>

</body>
</html>`;

  const cssCode = `/* MyClinic One — Pure Vanilla CSS */
:root {
  --primary-50: #eff6ff;
  --primary-100: #dbeafe;
  --primary-600: #2563eb;
  --primary-700: #1d4ed8;
  --slate-50: #f8fafc;
  --slate-200: #e2e8f0;
  --slate-900: #0f172a;
  --font-main: 'Plus Jakarta Sans', system-ui, sans-serif;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-main);
  background-color: var(--slate-50);
  color: var(--slate-900);
}

.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.badge {
  display: inline-flex;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.375rem 0.875rem;
  border-radius: var(--radius-full);
  background-color: var(--primary-50);
  color: var(--primary-700);
  border: 1px solid var(--primary-100);
}

.btn-primary {
  background-color: var(--primary-600);
  color: #ffffff;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-md);
  font-weight: 700;
  border: none;
  cursor: pointer;
}

.btn-primary:hover {
  background-color: var(--primary-700);
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .grid-3 { grid-template-columns: 1fr; }
}`;

  const currentCode = activeTab === 'html' ? htmlCode : cssCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 text-slate-100 rounded-3xl border border-slate-800 shadow-2xl max-w-3xl w-full p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">
                Pure HTML & CSS Source Code
              </h3>
              <p className="text-xs text-slate-400">
                Zero dependencies • No React or Tailwind required • Ready to copy
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab & Action controls */}
        <div className="flex items-center justify-between">
          <div className="flex bg-slate-800 p-1 rounded-xl gap-1 text-xs font-bold">
            <button
              onClick={() => setActiveTab('html')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeTab === 'html' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> pure-index.html
            </button>
            <button
              onClick={() => setActiveTab('css')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeTab === 'css' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-3.5 h-3.5" /> styles.css
            </button>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/pure-index.html"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open HTML Page
            </a>

            <button
              onClick={handleCopy}
              className="text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Code'}</span>
            </button>
          </div>
        </div>

        {/* Code Editor Preview Box */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 max-h-96 overflow-y-auto leading-relaxed">
          <pre>{currentCode}</pre>
        </div>

        <div className="p-3 bg-rose-950/60 border border-rose-900/50 rounded-xl text-xs text-rose-300 flex items-center justify-between">
          <span>📁 Also saved locally in your workspace as <strong className="text-white">pure-index.html</strong> and <strong className="text-white">styles.css</strong>.</span>
        </div>

      </div>
    </div>
  );
};
