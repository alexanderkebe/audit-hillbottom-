'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroHeader } from '../components/HeroHeader';
import { ExecutiveSummary } from '../components/ExecutiveSummary';
import { SecurityAssessment } from '../components/SecurityAssessment';
import { FixesAndContent } from '../components/FixesAndContent';
import { ProjectsShowcase } from '../components/ProjectsShowcase';
import { ModernizationFeatures } from '../components/ModernizationFeatures';
import { MaintenanceSupport } from '../components/MaintenanceSupport';
import { BeyondTheBrief } from '../components/BeyondTheBrief';
import { RoadmapAndRetainer } from '../components/RoadmapAndRetainer';
import { EvidenceLog } from '../components/EvidenceLog';

export default function Home() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar theme={theme} setTheme={setTheme} />
      <HeroHeader />
      <ExecutiveSummary />
      <SecurityAssessment />
      <FixesAndContent />
      <ProjectsShowcase />
      <ModernizationFeatures />
      <MaintenanceSupport />
      <BeyondTheBrief />
      <RoadmapAndRetainer />
      <EvidenceLog />
    </main>
  );
}
