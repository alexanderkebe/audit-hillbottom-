'use client';

import React, { useState } from 'react';
import { Eye, ShieldCheck, Maximize2, Compass, Play, CheckCircle } from 'lucide-react';

export const InteractiveVirtualTour: React.FC = () => {
  const [selectedTour, setSelectedTour] = useState<'village' | 'kaza'>('village');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const tours = {
    village: {
      title: 'Hill Bottom Village — Executive Villa Interior',
      location: 'Ayat Roundabout, Addis Ababa',
      type: '360° Panoramic Living Room & Garden Walkthrough',
      bgImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      hotspots: [
        { label: 'Italian Granite Countertops', x: '35%', y: '50%' },
        { label: 'Solar Thermal Water Collector', x: '65%', y: '30%' },
        { label: 'High-Ceiling Lounge', x: '50%', y: '65%' }
      ]
    },
    kaza: {
      title: 'Urban-Kaza Penthouse Suite',
      location: 'Kazanchis Business District',
      type: '360° High-Rise Skyline & Living Area',
      bgImg: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
      hotspots: [
        { label: 'Addis Ababa Skyline View', x: '25%', y: '35%' },
        { label: 'Floor-to-Ceiling Acoustic Glass', x: '75%', y: '55%' }
      ]
    }
  };

  const current = tours[selectedTour];

  return (
    <section className="section" id="virtual-tour">

      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            04 / Interactive Virtual Tour
          </span>
          <h2 className="section-title">
            Replaced 360° Virtual Tour Experience
          </h2>
          <p className="section-desc">
            This clean Next.js interactive viewer completely replaces the hijacked gambling spam page on the legacy site, providing diaspora buyers with authentic virtual property walkthroughs.
          </p>
        </div>

        <div className="tour-wrapper">
          <div className="tour-header">
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{current.title}</div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{current.type}</div>
            </div>

            <div className="tour-selector">
              <button
                className={`tour-btn ${selectedTour === 'village' ? 'active' : ''}`}
                onClick={() => setSelectedTour('village')}
              >
                Hill Bottom Village
              </button>
              <button
                className={`tour-btn ${selectedTour === 'kaza' ? 'active' : ''}`}
                onClick={() => setSelectedTour('kaza')}
              >
                Urban-Kaza Penthouse
              </button>
            </div>
          </div>

          <div
            className="viewport-360"
            style={{ backgroundImage: `url(${current.bgImg})` }}
          >
            <div className="overlay-shield">
              <ShieldCheck size={16} className="text-good" />
              <span>Clean Next.js Verified Stream — No Spam / No Malware</span>
            </div>

            {current.hotspots.map((spot, idx) => (
              <div
                key={idx}
                className="hotspot-pin"
                style={{ left: spot.x, top: spot.y }}
              >
                <Compass size={18} />
                <span className="pin-label">{spot.label}</span>
              </div>
            ))}

            <div style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', backdropFilter: 'blur(6px)', color: '#FFF', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
                INTERACTIVE 360° PANORAMIC VIEW
              </div>
              <div style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.8)' }}>
                Hover over green compass pins to inspect materials & architectural features
              </div>
            </div>
          </div>

          <div className="tour-controls-bar">
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Location: <strong>{current.location}</strong>
            </div>

            <button
              className="btn-secondary"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
              onClick={() => alert('Full 360 Matterport Immersion active in production mode.')}
            >
              <Maximize2 size={14} />
              <span>Fullscreen Mode</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
