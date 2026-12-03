import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileCallBar from '@/components/MobileCallBar';
import { site } from '@/lib/site';

const inter = localFont({
  src: [
    { path: './fonts/Inter-Regular.otf', weight: '400' },
    { path: './fonts/Inter-Medium.otf', weight: '500' },
    { path: './fonts/Inter-SemiBold.otf', weight: '600' },
    { path: './fonts/Inter-Bold.otf', weight: '700' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

const display = localFont({
  src: [
    { path: './fonts/InterDisplay-Bold.otf', weight: '700' },
    { path: './fonts/InterDisplay-ExtraBold.otf', weight: '800' },
    { path: './fonts/InterDisplay-Black.otf', weight: '900' },
  ],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Trident Glass Services | 24/7 Glazier & Glass Repairs Sydney',
    template: '%s | Trident Glass Services',
  },
  description:
    'Sydney glaziers for emergency glass repairs, glass replacement, shower screens, sliding doors, office partitions and pool fencing. 24/7 call-outs, same-day response, free quotes.',
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_AU',
    images: ['/projects/partition-7.jpg'],
  },
};

export const viewport: Viewport = { themeColor: '#001736' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.legalName,
  url: site.url,
  telephone: '+61 2 8605 3794',
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit 7, 3 Tollis Place',
    addressLocality: 'Seven Hills',
    addressRegion: 'NSW',
    postalCode: '2147',
    addressCountry: 'AU',
  },
  areaServed: 'Sydney NSW',
  openingHours: 'Mo-Su 00:00-23:59',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${display.variable}`}>
      <body id="top" className={`${inter.variable} ${display.variable} font-sans`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
