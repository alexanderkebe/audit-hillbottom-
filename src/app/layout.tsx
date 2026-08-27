import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hill Bottom Properties | Site Audit & Next.js Redesign',
  description: 'Premier residential enclave and high-rise real estate developer in Addis Ababa, Ethiopia. Technical audit, security remediation, and modern Next.js showcase.',
  keywords: ['Hill Bottom Properties', 'Addis Ababa Real Estate', 'Ethiopia Diaspora Investment', 'Kazanchis Apartments', 'Ayat Villas'],
  openGraph: {
    title: 'Hill Bottom Properties | Next.js Redesign & Audit',
    description: 'Luxury real estate developments in Addis Ababa, Ethiopia.',
    url: 'https://hillbottomproperties.com',
    siteName: 'Hill Bottom Properties',
    type: 'website'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
