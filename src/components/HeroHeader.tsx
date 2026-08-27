'use client';

import React from 'react';
import { ShieldAlert, Server, Zap, BookOpen, ArrowRight, Download, Sparkles } from 'lucide-react';

export const HeroHeader: React.FC = () => {
  return (
    <header className="hero" id="overview">

      <div className="container">
        <div className="eyebrow-wrapper">
          <Sparkles size={16} className="text-accent" />
          <span className="eyebrow">
            HILL BOTTOM / SITE AUDIT & DEVELOPMENT PROPOSAL
          </span>
        </div>

        <h1 className="hero-title">
          hillbottom<span className="text-gold">properties.com</span> Audit & Redesign
        </h1>

        <p className="hero-sub">
          A technical and content review prepared for Hill Bottom Properties, covering the three items raised by IT, the client's own priorities, and a longer list of gaps worth fixing while the site is being rebuilt.
        </p>

        <div className="meta-row">
          <div className="meta-item">
            <span><b>Audit date:</b> 27 Aug 2026</span>
          </div>
          <div className="meta-item">
            <span><b>Prepared by:</b> Hill Bottom Design Studio</span>
          </div>
          <div className="meta-item">
            <span><b>Method:</b> external, non-invasive — no login or destructive testing performed</span>
          </div>
        </div>

        <div className="chips-grid">
          <div className="chip-card chip-crit">
            <div className="chip-icon">
              <ShieldAlert size={20} />
            </div>
            <div className="chip-content">
              <span className="chip-label">Security</span>
              <span className="chip-val">active compromise found</span>
            </div>
          </div>

          <div className="chip-card chip-info">
            <div className="chip-icon">
              <Server size={20} />
            </div>
            <div className="chip-content">
              <span className="chip-label">Server</span>
              <span className="chip-val">England, UK, not Indonesia</span>
            </div>
          </div>

          <div className="chip-card chip-warn">
            <div className="chip-icon">
              <Zap size={20} />
            </div>
            <div className="chip-content">
              <span className="chip-label">Performance</span>
              <span className="chip-val">1.9s time-to-first-byte</span>
            </div>
          </div>

          <div className="chip-card chip-good">
            <div className="chip-icon">
              <BookOpen size={20} />
            </div>
            <div className="chip-content">
              <span className="chip-label">Content</span>
              <span className="chip-val">50+ blog posts exist, unorganized</span>
            </div>
          </div>
        </div>

        <div className="cta-row">
          <a href="#security" className="btn-pill">
            <span>Security Assessment</span>
            <span className="btn-pill-icon">↗</span>
          </a>

          <a href="#roadmap" className="btn-pill">
            <span>View Roadmap</span>
            <span className="btn-pill-icon">↗</span>
          </a>

          <a href="#evidence" className="btn-secondary">
            <span>Evidence Log</span>
          </a>
        </div>
      </div>
    </header>
  );
};
