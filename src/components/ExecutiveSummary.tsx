'use client';

import React from 'react';
import { AlertTriangle, CheckCircle, HelpCircle, Layers } from 'lucide-react';

export const ExecutiveSummary: React.FC = () => {
  return (
    <section className="section" id="executive">

      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            00 / Executive summary
          </span>
          <h2 className="section-title">
            Executive summary
          </h2>
          <p className="section-desc">
            Two things came out of this review that matter more than anything on the original list. First: the site is currently compromised. Second: none of this took specialized tools to find.
          </p>
        </div>

        <div className="grid-summary">
          <div className="summary-card">
            <div className="card-header">
              <div className="icon-badge icon-crit">
                <AlertTriangle size={22} />
              </div>
              <h3 className="card-title">
                Active Compromise Found
              </h3>
            </div>
            <div className="card-body">
              <p>
                The Virtual Tour page — the one your team asked us to "check out" — has been overwritten with Indonesian-language online gambling spam, and the login page silently redirects every visitor to a domain used in known credential-theft campaigns. This is very likely also the source of the "server is in Indonesia" impression: the content on that hijacked page is Indonesian, but the server itself is in Fareham, England. Both are separate, fixable facts, detailed in Section 01.
              </p>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-header">
              <div className="icon-badge icon-info">
                <HelpCircle size={22} />
              </div>
              <h3 className="card-title">
                Public Inspection Insights
              </h3>
            </div>
            <div className="card-body">
              <p>
                None of this took specialized tools to find. It took under an hour of publicly visible inspection — headers, DNS, and the pages themselves. That, on its own, is a reason to treat the current hosting setup as something to move away from rather than patch in place.
              </p>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-header">
              <div className="icon-badge icon-good">
                <CheckCircle size={22} />
              </div>
              <h3 className="card-title">
                Real Bones & Assets
              </h3>
            </div>
            <div className="card-body">
              <p>
                Beyond the incident, the site has real bones — 50-plus genuinely useful blog posts, two live project pages, working (if under-styled) infrastructure — but it undersells an active developer with real projects underway. Sections 02–06 cover the client's five original points in order, plus a longer list of enhancements worth doing at the same time, since a rebuild is the right moment to fix more than what made the original list.
              </p>
            </div>
          </div>
        </div>

        <div className="highlight-box">
          <div className="highlight-title">
            <Layers size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
            Rebuild Strategy: Next.js + Design System
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Instead of stacking three overlapping Elementor page-builder kits (BDThemes, ElementsKit, Royal Addons), migrating to Next.js produces sub-200ms page loads, clean security headers, and an elegant responsive experience for buyers in Addis Ababa and the global Ethiopian diaspora.
          </p>
        </div>
      </div>
    </section>
  );
};
