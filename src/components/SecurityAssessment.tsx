'use client';

import React, { useState } from 'react';
import { SECURITY_HEADERS } from '../data/auditData';
import { ShieldAlert, AlertTriangle, Info, CheckCircle, Server, Mail } from 'lucide-react';

export const SecurityAssessment: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'findings' | 'headers' | 'hosting' | 'email'>('findings');

  return (
    <section className="section" id="security">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            01 / Security &amp; server assessment
          </span>
          <h2 className="section-title">
            Security &amp; server assessment
          </h2>
          <p className="section-desc">
            Covers the client&rsquo;s item 1, the Virtual Tour check, and the &ldquo;is the server in Indonesia&rdquo; question &mdash; in that order, because the answer to the third depends on the first two.
          </p>
        </div>

        <div className="tab-switcher">
          <button className={`tab-btn ${activeTab === 'findings' ? 'active' : ''}`} onClick={() => setActiveTab('findings')}>
            Active Compromise
          </button>
          <button className={`tab-btn ${activeTab === 'headers' ? 'active' : ''}`} onClick={() => setActiveTab('headers')}>
            Security Headers
          </button>
          <button className={`tab-btn ${activeTab === 'hosting' ? 'active' : ''}`} onClick={() => setActiveTab('hosting')}>
            Server &amp; Hosting
          </button>
          <button className={`tab-btn ${activeTab === 'email' ? 'active' : ''}`} onClick={() => setActiveTab('email')}>
            Email Authentication
          </button>
        </div>

        {activeTab === 'findings' && (
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--critical)', marginBottom: '1rem' }}>
              Active compromise — found live, today
            </div>

            {/* Finding 1: Gambling Spam */}
            <div className="finding-card" style={{ marginBottom: '1.5rem' }}>
              <div className="finding-accent critical" />
              <div className="finding-body">
                <div className="finding-head">
                  <span className="badge badge-critical">CRITICAL</span>
                  <h3 className="finding-title">The Virtual Tour page is serving gambling spam, not a tour</h3>
                </div>
                <p className="finding-desc">
                  The site&rsquo;s own &ldquo;Virtual Tour&rdquo; menu link leads to a page that has been overwritten by an SEO spam injection &mdash; a common WordPress compromise pattern where attackers plant pages on a hacked site to borrow its existing Google trust. There is currently no working virtual tour at all.
                </p>
                <div style={{ marginBottom: '1rem' }}>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                    Evidence — fetched 27 Aug 2026
                  </div>
                  <div className="code-block">{`GET https://hillbottomproperties.com/index.php/virtual-tour/
→ HTTP/1.1 200 OK
<title>APIDEWA - Lapak VIP Ekosistem Permainan Berkecepatan Tinggi Bebas Hambatan 2026</title>

Page text repeatedly references: APIDEWA, SLOT, GACOR, Deposit, Withdraw
— an Indonesian online-gambling ("judi slot") SEO spam page.`}</div>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  This is almost certainly where &ldquo;the server is in Indonesia&rdquo; comes from. What&rsquo;s being seen is Indonesian-language spam content on one hijacked page &mdash; the server itself is physically in the UK (see below). Two separate facts, easy to conflate when you land on that page.
                </p>
              </div>
            </div>

            {/* Finding 2: Login Redirect */}
            <div className="finding-card" style={{ marginBottom: '1.5rem' }}>
              <div className="finding-accent critical" />
              <div className="finding-body">
                <div className="finding-head">
                  <span className="badge badge-critical">CRITICAL</span>
                  <h3 className="finding-title">The login page silently redirects to a credential-theft-pattern domain</h3>
                </div>
                <p className="finding-desc">
                  Every request to the WordPress login page is being redirected &mdash; server-side, reproducible, independent of browser or device &mdash; to an external domain that is not Google reCAPTCHA despite the name, and matches a well-documented pattern used to trick visitors into infecting their own machines (sometimes called &ldquo;ClickFix&rdquo;: a fake human-verification page that asks the visitor to paste a command into Windows Run).
                </p>
                <div style={{ marginBottom: '1rem' }}>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                    Evidence — fetched 27 Aug 2026
                  </div>
                  <div className="code-block">{`GET https://hillbottomproperties.com/wp-login.php
→ HTTP/1.1 307 Temporary Redirect
Location: https://recaptcha.cloud/?template=cpg&server=91.204.209.24&host=hillbottomproperties.com&url=/wp-login.php

recaptcha.cloud resolves to Hetzner (Germany) IP addresses,
unrelated to Google or to your host.`}</div>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--critical)', fontStyle: 'italic' }}>
                  Do not open that link or follow any on-page instructions. It&rsquo;s included here only as evidence for your host/IT to act on.
                </p>
              </div>
            </div>

            {/* Context Box */}
            <div className="card-panel" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--accent-primary)' }}>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>
                Context — Why this went unnoticed
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
                Both injections are conditional &mdash; they only fire on specific URLs (the login page, the virtual-tour slug), while the homepage, About, Projects, and Blog all load completely normally. That&rsquo;s exactly the kind of hack that survives casual browsing and a quick look by IT, because nobody&rsquo;s reason to visit <code>/wp-login.php</code> or click through to a placeholder tour page during a routine check.
              </p>
            </div>

            {/* Immediate Actions */}
            <div className="card-panel">
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--critical)', marginBottom: '1rem' }}>
                Immediate actions — before anything else on this list
              </div>
              <ol style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Put the site in maintenance mode or behind an IP allowlist while cleanup happens, so it stops serving spam and malware-adjacent redirects to visitors and to Google.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Get a full malware scan and file-integrity check from the host, or engage a WordPress incident-response specialist (Sucuri and Wordfence both offer this as a paid service).
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Rotate every credential with access: WordPress admin accounts, cPanel/hosting, FTP/SFTP, database, and anything saved in a browser on a machine used to manage the site.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Update WordPress core, the Kadence theme, and every plugin (Elementor, ElementsKit, Element Pack Lite, Royal Elementor Addons, All in One SEO, MonsterInsights) &mdash; outdated page-builder add-ons are the most common entry point for this exact style of attack.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Check for unfamiliar admin users, scheduled tasks, and any <code>.php</code> files inside <code>wp-content/uploads</code> &mdash; a classic backdoor location.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Once clean, submit the site through Google Search Console&rsquo;s security review and request re-indexing &mdash; a domain serving gambling spam risks a manual Google penalty that outlasts the hack itself if left unaddressed.
                </li>
                <li style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Put a firewall in front of the site (Cloudflare or Sucuri both work, and have effective free tiers) as a stopgap while the fuller rebuild in Section 04 is underway.
                </li>
              </ol>
            </div>
          </div>
        )}

        {activeTab === 'headers' && (
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--critical)', marginBottom: '1rem' }}>
              Missing security headers
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              None of the following were present on any page checked. These are cheap to add and are the standard first line of defense against exactly the kind of injected redirect found above.
            </p>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Header</th>
                    <th>Status</th>
                    <th>Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {SECURITY_HEADERS.map((h, i) => (
                    <tr key={i}>
                      <td className="mono" style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>
                        {h.header}
                      </td>
                      <td>
                        <span className="badge badge-crit">{h.status}</span>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>
                        {h.recommendation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'hosting' && (
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
              Server &amp; hosting — where it actually is, and whether to move it
            </div>
            <div className="table-container" style={{ marginBottom: '1.5rem' }}>
              <table>
                <thead>
                  <tr>
                    <th>Check</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 600, color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>Server location</td>
                    <td style={{ color: 'var(--text-muted)' }}>Fareham / Portsmouth, England, UK — confirmed via two independent IP-geolocation lookups and reverse DNS (<code>godfather.hostns.io</code>). Not Indonesia.</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 600, color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>Host</td>
                    <td style={{ color: 'var(--text-muted)' }}>Enix Ltd (AS52148) — shared cPanel hosting. The SSL certificate itself is the tell: it&rsquo;s a shared AutoSSL certificate covering <code>cpanel.</code>, <code>webmail.</code> and <code>webdisk.</code> subdomains rather than one issued specifically for your domain — a budget shared-hosting fingerprint, not an isolated environment.</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 600, color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>Response time</td>
                    <td style={{ color: 'var(--text-muted)' }}>1.9s time-to-first-byte on a clean request. A healthy WordPress site should be well under 1s. Consistent with shared-server contention, likely worsened by attacker code executing on requests to the compromised paths.</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 600, color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>DNS</td>
                    <td style={{ color: 'var(--text-muted)' }}>Delegated to <code>ns1/ns2.hahucloud.com</code>. Confirm Hill Bottom Properties — not a former contractor — holds registrar-level access before any migration.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="card-panel">
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
                <strong>On replacing vs. moving continents:</strong> given the confirmed compromise, this is the right moment to migrate rather than clean in place — a hacked shared-hosting account shouldn&rsquo;t simply be trusted again. But the continent matters less than two other things: (1) a reputable managed-WordPress host with built-in malware scanning and daily backups, and (2) a CDN in front of it (Cloudflare&rsquo;s free tier is the standard choice) — a CDN serves cached pages from edge locations near Addis Ababa, the diaspora markets, and everywhere else at once, which does more for load time globally than relocating one origin server from the UK to elsewhere in Europe. If you&rsquo;d still like the origin itself closer to your primary audience, a managed host with an EU or US-East option paired with the CDN is reasonable — the useful move is out of unmanaged shared hosting, not specifically off the UK.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'email' && (
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '1rem' }}>
              Email authentication
            </div>
            <div className="card-panel">
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
                SPF exists but ends in a soft-fail (<code>~all</code>) with a duplicated include, and there is no DMARC record at all — <code>_dmarc.hillbottomproperties.com</code> doesn&rsquo;t resolve. In practice, it&rsquo;s easier than it should be for someone to send an email that convincingly looks like it&rsquo;s from <code>info@hillbottomproperties.com</code> — worth fixing given that real-estate clients wire deposits and are a natural phishing target. Publish a DMARC record starting at <code>p=none</code> for monitoring, then move to <code>quarantine</code>/<code>reject</code> once legitimate senders are confirmed, and tighten SPF to <code>-all</code>.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
