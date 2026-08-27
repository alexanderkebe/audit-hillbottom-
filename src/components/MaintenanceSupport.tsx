'use client';

import React from 'react';

export const MaintenanceSupport: React.FC = () => {
  const items = [
    { area: 'Backups', details: 'Automated, stored off-server, with restores actually tested — not just confirmed to exist', cadence: 'Daily' },
    { area: 'Core / plugin / theme updates', details: 'Applied to a staging copy first, then production; security patches applied immediately', cadence: 'Weekly check' },
    { area: 'Malware & uptime monitoring', details: 'Automated scanning and alerting', cadence: 'Continuous' },
    { area: 'Security hardening', details: 'Headers, firewall rules, login protection, credential rotation policy', cadence: 'Reviewed quarterly' },
    { area: 'Performance checks', details: 'Response time, Core Web Vitals, image weight', cadence: 'Monthly' },
    { area: 'Content support', details: 'New project listings, blog publishing, image swaps', cadence: 'Retainer hours, as needed' },
    { area: 'Incident response', details: 'Defined response window if the site goes down or is compromised again', cadence: 'SLA to be agreed' },
  ];

  return (
    <section className="section" id="maintenance">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            05 / Ongoing maintenance &amp; support
          </span>
          <h2 className="section-title">
            Ongoing maintenance &amp; support
          </h2>
          <p className="section-desc">
            The client&rsquo;s item 5 &mdash; proposed as a standing retainer once the rebuild ships.
          </p>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Area</th>
                <th>What&rsquo;s included</th>
                <th>Cadence</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i}>
                  <td className="mono" style={{ fontWeight: 600, color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>
                    {item.area}
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>
                    {item.details}
                  </td>
                  <td className="mono" style={{ fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                    {item.cadence}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
