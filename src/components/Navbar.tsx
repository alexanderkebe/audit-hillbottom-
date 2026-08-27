'use client';

import React, { useState, useEffect } from 'react';
import { ShieldAlert, Sun, Moon, Building2, Menu, X } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, setTheme }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['overview', 'executive', 'security', 'fixes', 'projects', 'modernize', 'maintenance', 'beyond', 'roadmap', 'evidence'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const primaryNavLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'security', label: 'Security & Server' },
    { id: 'fixes', label: 'Fixes' },
    { id: 'projects', label: 'Projects' },
  ];

  const secondaryNavLinks = [
    { id: 'modernize', label: 'Modernize' },
    { id: 'maintenance', label: 'Maintenance' },
    { id: 'beyond', label: 'Beyond the Brief' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'evidence', label: 'Evidence Log' },
  ];

  const allNavLinks = [...primaryNavLinks, ...secondaryNavLinks];
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  return (
    <header className={`sticky-nav ${scrolled ? 'scrolled' : ''}`}>

      <div className="container">
        <div className="nav-inner">
          <a href="#overview" className="brand" onClick={() => setMobileMenuOpen(false)}>
            <img
              src={theme === 'dark' ? '/dar mode logo.png' : '/Hillbottom-Logo-02-copy-2048x679.avif'}
              alt="Hill Bottom Properties"
              className="brand-logo-img"
            />
            <span className="brand-badge-sub">REDESIGN</span>
          </a>

          <nav className="nav-items desktop-nav">
            {primaryNavLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}

            <div
              className="nav-dropdown-container"
              onMouseEnter={() => setMoreDropdownOpen(true)}
              onMouseLeave={() => setMoreDropdownOpen(false)}
            >
              <button className="nav-link dropdown-toggle-btn">
                <span>More Sections</span>
                <span style={{ fontSize: '0.65rem', marginLeft: '3px' }}>▼</span>
              </button>

              {moreDropdownOpen && (
                <div className="dropdown-menu">
                  {secondaryNavLinks.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      className={`dropdown-item ${activeSection === link.id ? 'active' : ''}`}
                      onClick={() => setMoreDropdownOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="controls">
            <div className="emergency-chip" title="Active compromise found on legacy site">
              <ShieldAlert size={14} />
              <span>Security Alert</span>
            </div>

            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="icon-btn"
              title="Toggle Light / Dark Mode"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="icon-btn menu-toggle-btn"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          {allNavLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{link.label}</span>
              {activeSection === link.id && <span style={{ color: 'var(--accent-primary)' }}>●</span>}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
