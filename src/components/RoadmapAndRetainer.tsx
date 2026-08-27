'use client';

import React from 'react';
import { Calendar } from 'lucide-react';

export const RoadmapAndRetainer: React.FC = () => {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Emergency response',
      desc: 'Isolate, scan, clean, rotate credentials, patch, submit for Search Console review.',
      when: 'This week',
    },
    {
      phase: 'Phase 2',
      title: 'Quick fixes',
      desc: 'Sticky menu, blog taxonomy, placeholder content, clean permalinks, security headers.',
      when: '1–2 weeks',
    },
    {
      phase: 'Phase 3',
      title: 'Rebuild',
      desc: 'Consolidated design system, projects structure, bilingual support, new features from Section 04.',
      when: '4–8 weeks',
    },
    {
      phase: 'Phase 4',
      title: 'Ongoing retainer',
      desc: 'Backups, updates, monitoring, support.',
      when: 'Continuous',
    }
  ];

  return (
    <section className="section" id="roadmap">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            07 / Suggested sequencing
          </span>
          <h2 className="section-title">
            Suggested sequencing
          </h2>
          <p className="section-desc">
            Hours and cost to be scoped separately once priorities are confirmed &mdash; this is the order, not the invoice.
          </p>
        </div>

        <div className="phases-timeline">
          {phases.map((p, idx) => (
            <div key={idx} className="phase-row">
              <div className="phase-badge">{p.phase}</div>
              <div>
                <div className="phase-title">{p.title}</div>
                <div className="phase-desc">{p.desc}</div>
              </div>
              <div className="phase-time">{p.when}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
