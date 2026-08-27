'use client';

import React from 'react';
import { Building2, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">

      <div className="container">
        <div className="footer-grid">
          <div className="brand-col">
            <div className="footer-brand-title">
              <img
                src="/Hillbottom-Logo-02-copy-2048x679.avif"
                alt="Hill Bottom Properties"
                className="footer-logo-img"
              />
            </div>
            <p style={{ maxWidth: '440px', lineHeight: '1.6' }}>
              Premier residential enclave & high-rise developer in Addis Ababa, Ethiopia. Delivering luxury gated villas, modern executive apartments, and mixed-use commercial hubs.
            </p>
            <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--text-faint)', marginTop: '0.5rem' }}>
              Addis Ababa Sales Offices: Kazanchis (Addis Sport Park) | Ayat Roundabout | Wello Sefer
            </div>
          </div>

          <div>
            <div className="col-heading">Redesign Sections</div>
            <ul className="footer-links">
              <li><a href="#overview">Overview & Brief</a></li>
              <li><a href="#security">Security Audit</a></li>
              <li><a href="#fixes">Blog Taxonomy</a></li>
              <li><a href="#projects">Property Portfolio</a></li>
              <li><a href="#virtual-tour">360° Virtual Tour</a></li>
              <li><a href="#roi-calc">ROI Calculator</a></li>
            </ul>
          </div>

          <div>
            <div className="col-heading">Direct Contact & Hotline</div>
            <ul className="footer-links">
              <li style={{ color: 'var(--accent-primary)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                <Phone size={13} style={{ display: 'inline', marginRight: '6px' }} />
                Hotline: 9508
              </li>
              <li>
                <a href="tel:+251116390420" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  +251 116 390 420 / +251 99 270 7070
                </a>
              </li>
              <li>
                <a href="mailto:info@hillbottomproperties.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  info@hillbottomproperties.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/251992707070" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  WhatsApp Desk <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://t.me/hillbottom" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  Telegram Channel <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="bottom-bar">
          <div>
            © {new Date().getFullYear()} Hill Bottom Properties. Redesigned with Next.js & React.
          </div>
          <div>
            Non-invasive technical audit & architecture proposal.
          </div>
        </div>
      </div>
    </footer>
  );
};
