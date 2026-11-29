import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import StructuredData from '@/components/StructuredData';
import { ThemeProvider } from '@/context/ThemeProvider';
import { AuthProvider } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';
import CookieConsent from '@/components/CookieConsent';
import SiteAnalytics from '@/components/SiteAnalytics';
import { ADSENSE_ACCOUNT, CONTACT_EMAIL, EDITORIAL_TEAM, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/site';
import { imageObject } from '@/lib/image-seo';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Say what the site offers in the title: search engines and AI answers match it against
// queries for science explainers, research analysis, and interactive learning.
const HOME_TITLE = `${SITE_NAME}: Science Articles, Research & Explainers`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  manifest: '/manifest.webmanifest',
  verification: { google: 'g28xBaYzyW1_hMXA18mGzzWoxtborfHldjqqdjZ8H7U' },
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    types: {
      'application/rss+xml': [{ url: '/feed.xml', title: `${SITE_NAME} RSS Feed` }],
    },
  },
  keywords: [
    'science', 'knowledge', 'space', 'astronomy', 'physics', 'quantum physics',
    'biology', 'artificial intelligence', 'robotics', 'science news', 'AI research',
    'technology', 'scientists', 'education',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: absoluteUrl('/og.webp'), width: 1536, height: 1024, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl('/og.webp')],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
  },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '512x512' }],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'black-translucent',
  },
  other: {
    // Pinterest domain verification.
    'p:domain_verify': '6ef2a696104cbcd2dab48f86684ea9dc',
    ...(ADSENSE_ACCOUNT ? { 'google-adsense-account': ADSENSE_ACCOUNT } : {}),
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#000814',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        logo: imageObject('/brand-logo.webp', SITE_NAME),
        publishingPrinciples: absoluteUrl('/editorial-policy'),
        knowsAbout: [
          'Space',
          'Astronomy',
          'Physics',
          'Quantum Physics',
          'Biology',
          'Artificial Intelligence',
          'Robotics',
          'History of Science',
          'Mathematics',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'editorial support',
          email: CONTACT_EMAIL,
          url: absoluteUrl('/contact'),
          availableLanguage: ['en'],
        },
        member: {
          '@type': 'Organization',
          name: EDITORIAL_TEAM.displayName,
          url: absoluteUrl(EDITORIAL_TEAM.href),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]" suppressHydrationWarning>
        <StructuredData data={structuredData} />
        <ThemeProvider>
          <AuthProvider>
            <CursorGlow />
            <Header />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
            <CookieConsent />
          </AuthProvider>
        </ThemeProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
