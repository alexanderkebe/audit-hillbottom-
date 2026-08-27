'use client';

import React from 'react';
import { CheckSquare, AlertCircle, Info } from 'lucide-react';

export const FixesAndContent: React.FC = () => {
  return (
    <section className="section" id="fixes">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            02 / Fix existing issues
          </span>
          <h2 className="section-title">
            Fix existing issues
          </h2>
          <p className="section-desc">
            The client&rsquo;s item 2 &mdash; the fixed menu and the blog &mdash; plus the placeholder content sitting live on the homepage right now.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Navigation fix */}
          <div className="finding-card">
            <div className="finding-accent warning" />
            <div className="finding-body">
              <div className="finding-head">
                <span className="badge badge-warning">CONFIRMED</span>
                <h3 className="finding-title">Navigation isn&rsquo;t sticky/fixed</h3>
              </div>
              <p className="finding-desc">
                Confirmed missing &mdash; the menu scrolls away with the page instead of staying pinned. The Kadence theme this site already runs on supports a sticky header natively, so this is most likely a disabled setting or a conflict from one of the three overlapping page-builder add-ons (Section 04). It&rsquo;s a same-day fix, not a rebuild item.
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--accent-primary)', fontStyle: 'italic', marginTop: '0.5rem' }}>
                This report&rsquo;s own top bar is what a working sticky nav looks and behaves like.
              </p>
            </div>
          </div>

          {/* Blog fix */}
          <div className="finding-card">
            <div className="finding-accent info" />
            <div className="finding-body">
              <div className="finding-head">
                <span className="badge badge-info">PARTLY TRUE</span>
                <h3 className="finding-title">The blog isn&rsquo;t missing &mdash; it&rsquo;s invisible</h3>
              </div>
              <p className="finding-desc">
                There are already 50+ blog posts, and they&rsquo;re genuinely relevant &mdash; &ldquo;How to Buy Real Estate in Ethiopia,&rdquo; &ldquo;Diaspora Guide to Investing,&rdquo; &ldquo;Kazanchis vs. Ayat&rdquo; &mdash; a real content asset already sitting on the site. The problem: every single post is filed under a single &ldquo;Uncategorized&rdquo; category. There&rsquo;s no topic taxonomy (Market Insights / Diaspora Guides / Project Updates), so nothing is browsable or filterable, which reads as &ldquo;no blog&rdquo; to anyone scanning the menu rather than digging through pagination.
              </p>
            </div>
          </div>

          {/* Placeholder content */}
          <div className="finding-card">
            <div className="finding-accent warning" />
            <div className="finding-body">
              <div className="finding-head">
                <span className="badge badge-warning">CONFIRMED</span>
                <h3 className="finding-title">Placeholder content shipped live</h3>
              </div>
              <ul style={{ paddingLeft: '1.25rem', margin: '0.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  A literal <code>&ldquo;This is a title&rdquo;</code> placeholder string live in the footer.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Homepage stat counters (units finished, satisfied customers, locations, years of experience) all present but unpopulated.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  A &ldquo;What Our Residents Say&rdquo; testimonials section with no testimonials in it.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  The Virtual Tour menu link resolves to <code>/index.php/virtual-tour/</code> instead of a clean URL &mdash; a permalink/build issue, and coincidentally the exact page that&rsquo;s compromised (Section 01).
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
