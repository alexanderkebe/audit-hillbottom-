'use client';

import React, { useState } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';

export const EvidenceLog: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const evidenceLogs = [
    {
      id: 'geolocation',
      title: 'Server geolocation (two independent lookups)',
      code: `IP: 91.204.209.24
Lookup 1 → country: United Kingdom (GB), region: England, city: Fareham, org: AS52148 Enix Ltd
Lookup 2 → country: GB, city: Portsmouth, org: AS52148 Enix Ltd, hostname: godfather.hostns.io`
    },
    {
      id: 'tls-cert',
      title: 'TLS certificate',
      code: `subject: CN=webdisk.hillbottomproperties.com
issuer: Let's Encrypt (CN=YR1)
SAN: autoconfig., autodiscover., cpanel., cpcalendars., cpcontacts.,
     hillbottomproperties.com, mail., webdisk., webmail., www.
protocol: TLSv1.3 — cipher: TLS_AES_256_GCM_SHA384 — verify: ok`
    },
    {
      id: 'response-headers',
      title: 'Response headers, homepage',
      code: `HTTP/1.1 200 OK
Server: LiteSpeed
X-Powered-By: PHP/8.1.34
Content-Encoding: br
Link: <https://hillbottomproperties.com/wp-json/>; rel="https://api.w.org/"`
    },
    {
      id: 'timing',
      title: 'Timing, homepage (clean request)',
      code: `DNS: 0.005s   Connect: 0.125s   TLS: 0.269s
TTFB: 1.899s   Total: 2.327s   Size: 208,317 bytes`
    },
    {
      id: 'dns-records',
      title: 'DNS',
      code: `A      hillbottomproperties.com     → 91.204.209.24
MX     hillbottomproperties.com     → 91-204-209-24.cprapid.com
NS     hillbottomproperties.com     → ns1.hahucloud.com, ns2.hahucloud.com
TXT    hillbottomproperties.com     → "v=spf1 +a +mx +ip4:91.204.209.24 include:spf.hostns.io include:spf.hostns.io ~all"
TXT    _dmarc.hillbottomproperties.com → NXDOMAIN (no record)`
    },
    {
      id: 'stack-detect',
      title: 'Detected plugins & theme (from page source)',
      code: `theme:    kadence
plugins:  elementor, elementskit-lite, bdthemes-element-pack-lite,
          royal-elementor-addons, google-analytics-for-wordpress
sitemap generator: All in One SEO v5.0.1
caching:  autoptimize (active — static assets cached 12mo)`
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="section" id="evidence">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            A / Evidence log
          </span>
          <h2 className="section-title">
            Evidence log
          </h2>
          <p className="section-desc">
            Raw output for your host or IT to verify independently. Everything below was gathered externally &mdash; no login was attempted at any point.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {evidenceLogs.map((log) => (
            <div key={log.id} className="card-panel" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Terminal size={16} className="text-accent" />
                  <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{log.title}</span>
                </div>
                <button
                  onClick={() => handleCopy(log.id, log.code)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', color: copiedId === log.id ? 'var(--good)' : 'var(--text-faint)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}
                >
                  {copiedId === log.id ? <Check size={14} /> : <Copy size={14} />}
                  {copiedId === log.id ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="code-block" style={{ margin: 0, borderRadius: 0, border: 'none' }}>
                {log.code}
              </div>
            </div>
          ))}
        </div>

        {/* Methodology */}
        <div className="card-panel" style={{ marginTop: '2rem', borderLeft: '3px solid var(--accent-primary)' }}>
          <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>
            Methodology
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
            This review used only publicly accessible information: HTTP response headers, DNS records, sitemap and page content, and TLS certificate metadata. No login was attempted, nothing was modified, and no invasive or destructive testing was performed. The two active-compromise findings in Section 01 warrant a full malware and code-level sweep by the hosting provider or a WordPress security specialist &mdash; that level of access is beyond what an external review can or should attempt.
          </p>
        </div>
      </div>
    </section>
  );
};
