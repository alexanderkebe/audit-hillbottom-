export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  status: 'Completed' | 'Under Construction' | 'Upcoming';
  progressPercentage: number;
  type: string;
  unitsCount: string;
  description: string;
  image: string;
  features: string[];
  priceRange: string;
  completionDate: string;
}

export interface SecurityFinding {
  id: string;
  severity: 'critical' | 'warning' | 'good' | 'info';
  title: string;
  subtitle: string;
  description: string;
  evidence: string;
  impact: string;
  recommendation: string;
}

export interface SecurityHeader {
  header: string;
  status: 'Missing' | 'Configured' | 'Partial';
  impact: string;
  recommendation: string;
}

export interface MaintenanceItem {
  area: string;
  details: string;
  cadence: string;
}

export interface BlogCategory {
  id: string;
  nameEn: string;
  nameAm: string;
  count: number;
  featuredArticle: string;
  snippet: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'hill-bottom-village',
    name: 'Hill Bottom Village',
    location: 'Ayat Roundabout, Addis Ababa',
    status: 'Completed',
    progressPercentage: 100,
    type: 'Ethiopolitan Luxury Gated Enclave',
    unitsCount: '48 Gated Villas & Townhouses',
    description: 'A benchmark in luxury Ethiopolitan residential living, blending modern international engineering with traditional Ethiopian cultural hosting spaces, perimeter security, and green courtyards.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    features: ['24/7 Gated Security', 'Solar Water Heating', 'Private Gardens', 'Backup Generators'],
    priceRange: '$180,000 – $320,000 USD',
    completionDate: 'Q4 2025'
  },
  {
    id: 'urban-kaza-apartments',
    name: 'Urban-Kaza Apartments',
    location: 'Kazanchis District (Next to Addis Sport Park)',
    status: 'Under Construction',
    progressPercentage: 65,
    type: '16-Floor Luxury Apartment Tower',
    unitsCount: '98 Executive Residences',
    description: '16-floor architectural masterpiece in Kazanchis next to Addis Sport Park. Designed for executives and diaspora investors seeking premium Ethiopolitan living and high rental yield.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    features: ['High-speed Elevators', 'Underground Parking', 'Addis Sport Park View', 'Smart Access Control'],
    priceRange: '$110,000 – $210,000 USD',
    completionDate: 'Early 2026'
  },
  {
    id: 'the-switch-addis',
    name: 'The Switch Addis Ababa',
    location: 'Bole / Kazanchis Corridor, Addis Ababa',
    status: 'Upcoming',
    progressPercentage: 20,
    type: 'Mixed-Use Commercial & Live/Work',
    unitsCount: '60 Luxury Suites + 15 Retail Shops',
    description: 'A revolutionary hybrid concept combining ground-floor boutique retail with ultra-modern Ethiopolitan live/work executive suites.',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
    features: ['Retail Concourse', 'Co-working Lounge', 'EV Charging Hub', 'Fiber Optic Ready'],
    priceRange: '$130,000 – $250,000 USD',
    completionDate: 'Q2 2028'
  },
  {
    id: 'recreation-hub-project',
    name: 'Recreation Hub Project',
    location: 'Hill Bottom Estate Grounds (Est. 2007)',
    status: 'Upcoming',
    progressPercentage: 10,
    type: 'Community Wellness Center',
    unitsCount: 'Sport & Relaxation Complex',
    description: 'Expanding the original 2007 Hillbottom Recreation Center roots into a state-of-the-art sport, wellness, and relaxation sanctuary.',
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
    features: ['Heated Pool', 'Gym & Wellness Spa', 'Tennis Courts', 'Organic Café'],
    priceRange: 'Community Exclusive Access',
    completionDate: 'Q4 2028'
  }
];

export const SECURITY_FINDINGS: SecurityFinding[] = [
  {
    id: 'gambling-spam',
    severity: 'critical',
    title: 'Virtual Tour Page Compromise (SEO Spam Injection)',
    subtitle: 'Page overwritten with Indonesian online gambling spam',
    description: 'The "/index.php/virtual-tour/" URL has been overwritten by an automated WordPress SEO injection attack (APIDEWA slot gambling text). This is likely the origin of the "server is in Indonesia" confusion.',
    evidence: `GET https://hillbottomproperties.com/index.php/virtual-tour/
-> HTTP/1.1 200 OK
<title>APIDEWA - Lapak VIP Ekosistem Permainan Berkecepatan Tinggi 2026</title>`,
    impact: 'Domain risk of Google Search Console manual penalties and loss of organic traffic trust.',
    recommendation: 'Isolate site in maintenance mode, run full malware cleanup, rotate credentials, and re-index clean URLs.'
  },
  {
    id: 'login-redirect',
    severity: 'critical',
    title: 'Credential Theft Redirect on Login Page',
    subtitle: 'Silent redirect to recaptcha.cloud malware domain',
    description: 'Every visit to /wp-login.php receives a 307 Temporary Redirect to recaptcha.cloud (Hetzner IP 91.204.209.24) matching known "ClickFix" malicious social-engineering scripts.',
    evidence: `GET https://hillbottomproperties.com/wp-login.php
-> HTTP/1.1 307 Temporary Redirect
Location: https://recaptcha.cloud/?template=cpg&server=91.204.209.24...`,
    impact: 'High risk of credential theft and system compromise for site administrators.',
    recommendation: 'Remove malicious redirect rules in .htaccess/PHP headers, lock admin access by IP allowlist.'
  },
  {
    id: 'server-location',
    severity: 'info',
    title: 'Server Geolocation Clarification',
    subtitle: 'Origin server located in England, UK (not Indonesia)',
    description: 'IP 91.204.209.24 resolves directly to Fareham / Portsmouth, England (AS52148 Enix Ltd). The Indonesian content was strictly injected page text.',
    evidence: `IP: 91.204.209.24 -> Country: United Kingdom (GB)
Reverse DNS: godfather.hostns.io
SSL Cert: Shared AutoSSL cpanel.hillbottomproperties.com`,
    impact: 'Clears confusion regarding server hosting location and DNS provider setup.',
    recommendation: 'Migrate to a dedicated managed Next.js/WordPress host with edge CDN (Cloudflare) for low latency globally.'
  },
  {
    id: 'slow-ttfb',
    severity: 'warning',
    title: '1.9s Time-To-First-Byte (TTFB) Latency',
    subtitle: 'Shared hosting server resource contention',
    description: 'Response time on clean homepage requests averaged 1.899s before DOM processing, caused by shared server load and injected attacker background processes.',
    evidence: `TTFB: 1.899s | Connect: 0.125s | TLS: 0.269s | Size: 208,317 bytes`,
    impact: 'Hurts mobile performance and Google Core Web Vitals rankings.',
    recommendation: 'Rebuild on Next.js serverless/edge deployment (Vercel/Cloudflare Pages) for sub-200ms TTFB globally.'
  }
];

export const SECURITY_HEADERS: SecurityHeader[] = [
  { header: 'Content-Security-Policy', status: 'Missing', impact: 'High', recommendation: 'The strongest available defense against injected or redirect-triggering scripts.' },
  { header: 'Strict-Transport-Security', status: 'Missing', impact: 'High', recommendation: 'Without it, visitors can be silently downgraded to plain HTTP on untrusted networks.' },
  { header: 'X-Frame-Options', status: 'Missing', impact: 'Medium', recommendation: 'Site can be embedded in an invisible iframe on another site (clickjacking).' },
  { header: 'X-Content-Type-Options', status: 'Missing', impact: 'Medium', recommendation: 'Stops browsers being tricked into executing a file as something it isn\'t.' },
  { header: 'Referrer-Policy', status: 'Missing', impact: 'Low', recommendation: 'Full URLs leak to every external link\'s destination by default.' },
  { header: 'Permissions-Policy', status: 'Missing', impact: 'Medium', recommendation: 'No limit on camera/mic/location requests from any injected script.' }
];

export const BLOG_TAXONOMY: BlogCategory[] = [
  {
    id: 'diaspora-investment',
    nameEn: 'Diaspora Investment Guides',
    nameAm: 'የዲያስፖራ ኢንቨስትመንት መመሪያዎች',
    count: 18,
    featuredArticle: 'How to Buy Real Estate in Ethiopia as a Diaspora Citizen (2026 Legal & FX Guide)',
    snippet: 'Step-by-step foreign currency accounts, land hold rights, and title deeds transfers explained.'
  },
  {
    id: 'market-analysis',
    nameEn: 'Market Insights & Valuation',
    nameAm: 'የገበያ ትንተና እና ግምገማ',
    count: 14,
    featuredArticle: 'Kazanchis vs. Ayat: Neighborhood Appreciation Rate Comparison',
    snippet: 'Analyzing rental yield potential and infrastructure expansion in central vs. eastern Addis Ababa.'
  },
  {
    id: 'construction-updates',
    nameEn: 'Project Milestones & Field Reports',
    nameAm: 'የፕሮጀክት ግንባታ ሂደቶች',
    count: 12,
    featuredArticle: 'Urban-Kaza Foundation Concrete Pour & Structural Testing Complete',
    snippet: 'Photographic breakdown and engineering audit logs for our 14-story residential tower.'
  },
  {
    id: 'homeownership',
    nameEn: 'Design, Architecture & Amenities',
    nameAm: 'የቤት ንድፍ እና አርክቴክቸር',
    count: 10,
    featuredArticle: 'Sustainable Building Materials in Modern Ethiopian Residential Enclaves',
    snippet: 'Solar water heating, rainwater harvesting, and local stone masonry integration.'
  }
];

export const MAINTENANCE_RETAINER: MaintenanceItem[] = [
  { area: 'Automated Off-site Backups', details: 'Daily snapshot backups with verified zero-downtime recovery testing', cadence: 'Daily' },
  { area: 'Core & Dependency Security Patches', details: 'Staging environment regression check before production deployment', cadence: 'Weekly' },
  { area: 'Continuous Malware & Integrity Scan', details: 'Real-time file change detection and Web Application Firewall monitoring', cadence: 'Continuous' },
  { area: 'Security Headers & SSL Maintenance', details: 'TLS 1.3 certificate renewal and CSP header policy updates', cadence: 'Quarterly Review' },
  { area: 'Global CDN & Web Vitals Audit', details: 'Edge cache hit optimization, image compression, and Core Web Vitals checks', cadence: 'Monthly' },
  { area: 'Content & Portfolio Updates', details: 'Publishing construction updates, blog formatting, and image swaps', cadence: 'As Needed (Retainer)' }
];
