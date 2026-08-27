'use client';

import React from 'react';
import { Search, BarChart3, MapPin, Scale, ShieldCheck, Link2 } from 'lucide-react';

export const BeyondTheBrief: React.FC = () => {
  const items = [
    {
      num: '01',
      title: 'Post-cleanup SEO recovery',
      icon: <Search size={22} className="text-accent" />,
      desc: 'Search Console re-review request, checking for spam backlinks the injection may have generated, and monitoring rankings through recovery.'
    },
    {
      num: '02',
      title: 'Analytics/conversion audit',
      icon: <BarChart3 size={22} className="text-accent" />,
      desc: "Google Analytics for WordPress (MonsterInsights) is already installed — worth confirming it's tracking actual conversions (form submissions, WhatsApp clicks), not just pageviews."
    },
    {
      num: '03',
      title: 'Local SEO',
      icon: <MapPin size={22} className="text-accent" />,
      desc: 'Google Business Profile for both the Kazanchis and Ayat Roundabout locations — worth confirming either is claimed and optimized.'
    },
    {
      num: '04',
      title: 'Legal/compliance basics',
      icon: <Scale size={22} className="text-accent" />,
      desc: 'A privacy policy and cookie notice — currently absent, and increasingly expected once diaspora (EU/US-based) visitors are part of the target audience.'
    },
    {
      num: '05',
      title: 'Domain/DNS hygiene',
      icon: <ShieldCheck size={22} className="text-accent" />,
      desc: 'DNSSEC, plus the SPF/DMARC fix from Section 01.'
    },
    {
      num: '06',
      title: 'Full broken-link and redirect audit',
      icon: <Link2 size={22} className="text-accent" />,
      desc: 'Worth doing site-wide once the rebuild is underway, given the /index.php/ permalink issue already found.'
    }
  ];

  return (
    <section className="section" id="beyond">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            06 / Beyond the Brief
          </span>
          <h2 className="section-title">
            Beyond the Brief
          </h2>
          <p className="section-desc">
            Worth doing at the same time as the rebuild, even though none of it was on the original list.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
          {items.map((item) => (
            <div key={item.num} className="card-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
                <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)', background: 'var(--bg-inset)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                  {item.num}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {item.icon}
                  <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{item.title}</h3>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
