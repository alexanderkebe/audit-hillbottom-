'use client';

import React from 'react';
import { Globe2, Eye, MessageSquare, Calculator, FileDown, Award, Code2, Image, Accessibility } from 'lucide-react';

export const ModernizationFeatures: React.FC = () => {
  const features = [
    { num: '01', title: 'Bilingual Amharic / English toggle', icon: <Globe2 size={20} />, desc: 'The core market is Addis Ababa with a diaspora audience abroad; the site is currently English-only.' },
    { num: '02', title: 'A real virtual tour', icon: <Eye size={20} />, desc: 'Matterport, Kuula, or 360° photo embeds — to replace what\'s currently a hijacked placeholder and was meant to be a signature feature.' },
    { num: '03', title: 'WhatsApp / Telegram click-to-chat', icon: <MessageSquare size={20} />, desc: 'The channel diaspora and local buyers actually use far more than a contact form.' },
    { num: '04', title: 'A payment-plan / ROI calculator', icon: <Calculator size={20} />, desc: 'For diaspora investors comparing developments like Kazanchis vs. Ayat side by side.' },
    { num: '05', title: 'Downloadable brochures and spec sheets', icon: <FileDown size={20} />, desc: 'A PDF per development for buyers sharing details with family or financing partners.' },
    { num: '06', title: 'Trust signals', icon: <Award size={20} />, desc: 'Business registration/license number, press mentions or awards, and an actual years-in-business figure — right now that exact counter sits blank, undercutting the "established business" positioning being asked for.' },
    { num: '07', title: 'Structured data', icon: <Code2 size={20} />, desc: 'schema.org Organization and RealEstateListing markup so Google can show price, location, and images directly in search results.' },
    { num: '08', title: 'Image optimization pass', icon: <Image size={20} />, desc: 'WebP/AVIF plus a lazy-loading audit — real-estate photography is usually the single biggest page-weight driver and deserves its own dedicated pass.' },
    { num: '09', title: 'Accessibility pass', icon: <Accessibility size={20} />, desc: 'Alt text, color contrast, and keyboard navigation — currently unverified and commonly overlooked on icon-heavy Elementor builds.' },
  ];

  return (
    <section className="section" id="modernize">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            04 / Modernize &amp; rebuild
          </span>
          <h2 className="section-title">
            Modernize &amp; rebuild
          </h2>
          <p className="section-desc">
            The client&rsquo;s item 4, and the general sense that the current design isn&rsquo;t modern, simple, or expressive enough.
          </p>
        </div>

        {/* Diagnosis */}
        <div className="finding-card" style={{ marginBottom: '2rem' }}>
          <div className="finding-accent warning" />
          <div className="finding-body">
            <div className="finding-head">
              <span className="badge badge-warning">DIAGNOSIS</span>
              <h3 className="finding-title">Three overlapping page-builder kits, stacked</h3>
            </div>
            <p className="finding-desc">
              The current build layers three separate Elementor add-on libraries &mdash; BDThemes Element Pack Lite, ElementsKit Lite, and Royal Elementor Addons &mdash; on top of the Kadence theme. Each ships its own CSS, JS, and icon set. That overlap is a common cause of both the generic &ldquo;every other Elementor site&rdquo; look and the page weight: the homepage alone is roughly 208KB of HTML and 84-plus separate asset requests before images are even counted, consistent with the 1.9s response time in Section 01.
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.7, marginTop: '0.75rem' }}>
              <strong>Recommendation:</strong> keep WordPress/Elementor as the foundation &mdash; your team can keep editing it &mdash; but rebuild on one deliberately chosen design system instead of three stacked add-on kits. That alone should cut load weight substantially and let an actual visual identity emerge instead of template defaults.
            </p>
          </div>
        </div>

        {/* Feature Ideas */}
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
          Feature ideas worth building in
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {features.map((f) => (
            <div key={f.num} className="card-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)', background: 'var(--bg-inset)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                  {f.num}
                </span>
                <div className="text-accent">{f.icon}</div>
              </div>
              <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem 0' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
