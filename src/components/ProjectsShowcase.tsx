'use client';

import React from 'react';
import { Building, MapPin, Layers, Camera, AlertCircle } from 'lucide-react';

export const ProjectsShowcase: React.FC = () => {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            03 / Showcasing projects properly
          </span>
          <h2 className="section-title">
            Showcasing projects properly
          </h2>
          <p className="section-desc">
            The client&rsquo;s item 3: content and structure to show completed, ongoing, and upcoming work.
          </p>
        </div>

        {/* What's actually there today */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
            What&rsquo;s actually there today
          </div>
          <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              The homepage promotes four &ldquo;signature developments&rdquo; &mdash; Hill Bottom Village, Urban-Kaza Apartments, The Switch Addis Ababa, and Recreation Hub Project &mdash; but only two have an actual project page. The other two lead nowhere specific.
            </li>
            <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Nothing anywhere distinguishes completed, ongoing, and upcoming &mdash; which was the explicit ask, and is the single most-checked fact for a diaspora buyer evaluating a developer from abroad.
            </li>
            <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Photography lives in one generic <code>/gallery/</code> page rather than being attached to the project it belongs to.
            </li>
          </ul>
        </div>

        {/* Proposed Structure */}
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
          Proposed structure
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          <div className="card-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)', background: 'var(--bg-inset)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>01</span>
              <Building size={20} className="text-accent" />
            </div>
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem 0' }}>A real &ldquo;Projects&rdquo; content type</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
              Each development gets its own page: status badge (Completed / Under Construction / Upcoming), location pin, unit types and specs, and a price/payment-plan range.
            </p>
          </div>

          <div className="card-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)', background: 'var(--bg-inset)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>02</span>
              <Layers size={20} className="text-accent" />
            </div>
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem 0' }}>A construction-progress timeline per project</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
              A lightweight, easy-to-update post type so site visitors &mdash; especially diaspora buyers who can&rsquo;t visit in person &mdash; can see real progress without a site visit.
            </p>
          </div>

          <div className="card-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)', background: 'var(--bg-inset)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>03</span>
              <MapPin size={20} className="text-accent" />
            </div>
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem 0' }}>Filterable overview page</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
              One &ldquo;Projects&rdquo; index filterable by status and location, replacing the generic gallery, linking through to each project&rsquo;s own page.
            </p>
          </div>

          <div className="card-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-primary)', background: 'var(--bg-inset)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>04</span>
              <Camera size={20} className="text-accent" />
            </div>
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.5rem 0' }}>Photo and drone/video galleries per project</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
              Attached to the specific development, not pooled into one undifferentiated set of images.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
