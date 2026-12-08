import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { ThemeProvider } from 'next-themes';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { absoluteUrl, personId, site, websiteId } from '@/lib/site';
import './globals.css';

import { Roboto, Nunito } from 'next/font/google';

const headingFont = Roboto({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-opensans',
  weight: 'variable',
  preload: true,
});

const bodyFont = Nunito({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
  weight: 'variable',
  preload: true,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0d0d' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: `${site.shortName} — Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: `${site.shortName} — Portfolio`,
    images: [
      {
        url: site.ogImage,
        width: site.ogImageWidth,
        height: site.ogImageHeight,
        alt: `${site.name}, software engineer`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    creator: '@markom',
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const personJsonLd = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  image: absoluteUrl('/about_me.png'),
  email: `mailto:${site.email}`,
  jobTitle: site.jobTitle,
  worksFor: {
    '@type': 'Organization',
    name: site.company.name,
    url: site.company.url,
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: site.location.country,
  },
  sameAs: [site.socials.github, site.socials.linkedin],
  knowsAbout: [
    'Distributed systems',
    'Cloud-native architecture',
    'Frontend engineering',
    'Product design',
    'Developer tools',
    'Web performance',
  ],
};

const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: site.url,
  name: `${site.shortName} — Portfolio`,
  description: site.description,
  inLanguage: 'en-US',
  publisher: { '@id': personId },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [websiteJsonLd, personJsonLd],
            }),
          }}
        />
        <meta
          name="google-site-verification"
          content="-Wbx_OEy17NJU0dkV8SRLQdpT9jxB3DnjJNycmurlIU"
        />
        {gtmId && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
      </head>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} antialiased min-h-screen flex flex-col`}
      >
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-foreground/20"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          <div id="main-content" className="flex-grow pt-16">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
