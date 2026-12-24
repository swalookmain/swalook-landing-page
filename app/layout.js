import Script from 'next/script';
import { DM_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SiteChrome from '@/components/SiteChrome';
import AquaMotion from '@/components/aqua/AquaMotion';
import AnalyticsPageViews from '@/components/AnalyticsPageViews';
import AdsClickConversions from '@/components/AdsClickConversions';
import { GA_MEASUREMENT_ID, AW_CONVERSION_ID, CLARITY_PROJECT_ID } from '@/lib/analytics';
import { OUTSIDE } from '@/lib/outside.mjs';

const SITE_URL = 'https://swalook.in';

// The same two typefaces as the Swalook app, served from our own domain.
const body = DM_Sans({ subsets: ['latin'], axes: ['opsz'], variable: '--font-body', display: 'swap' });
const disp = Space_Grotesk({ subsets: ['latin'], variable: '--font-disp', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://swalook.in'),
  icons: {
    // Google wants at least 48 px; favicon.ico (48 px) is added by Next itself.
    icon: [{ url: '/swalook-icon-192.png', type: 'image/png', sizes: '192x192' }],
    apple: [{ url: '/swalook-icon-180.png', sizes: '180x180' }],
  },
  title: 'Salon Management Software with Salon CRM | Swalook',
  description: 'Salon management software with CRM, appointments, billing, WhatsApp automation and marketing tools to help salons get and retain more customers.',
  keywords: [
    'salon management software',
    'salon software India',
    'salon CRM software',
    'salon CRM',
    'salon customer management software',
    'salon appointment software',
    'salon billing software',
    'WhatsApp marketing for salons',
    'salon customer retention',
    'salon customer acquisition',
  ].join(', '),
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-IN': SITE_URL,
      'x-default': SITE_URL,
    },
    types: { 'application/rss+xml': [{ title: 'Swalook Blog', url: '/feed.xml' }] },
  },
  openGraph: {
    title: 'Salon Management Software with Salon CRM | Swalook',
    description: 'Salon management software with CRM, appointments, billing, WhatsApp automation and marketing tools to help salons get and retain more customers.',
    url: SITE_URL,
    siteName: 'Swalook',
    type: 'website',
    locale: 'en_IN',
    countryName: 'India',
    images: [
      {
        url: `${SITE_URL}/swalook-share.jpg`,
        width: 1200,
        height: 630,
        alt: 'Swalook - The CRM Built to Grow Your Salon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salon Management Software with Salon CRM | Swalook',
    description: 'Salon management software with CRM, appointments, billing, WhatsApp automation and marketing tools to help salons get and retain more customers.',
    images: [`${SITE_URL}/swalook-share.jpg`],
  },
};

// Tells Google the site's name and logo (the square mark), which it uses in search results.
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Swalook',
      legalName: 'Swalook Global Pvt. Ltd.',
      url: SITE_URL,
      logo: `${SITE_URL}/swalook-icon-512.png`,
      email: 'info@swalook.in',
      telephone: '+91-98701-03761',
      sameAs: [
        OUTSIDE['/facebook'],
        OUTSIDE['/youtube'],
        OUTSIDE['/linkedin'],
        OUTSIDE['/instagram'],
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Swalook',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#software`,
      name: 'Swalook',
      operatingSystem: 'All',
      applicationCategory: 'BusinessApplication',
      url: SITE_URL,
      description:
        'Swalook is an all-in-one cloud-based Salon Management Software and Salon CRM designed to automate appointments, billing POS, inventory tracking, and marketing.',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${body.variable} ${disp.variable}`} data-scroll-behavior="smooth">
      <body>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="beforeInteractive"
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${AW_CONVERSION_ID}`}
          strategy="beforeInteractive"
        />
        <Script id="google-tag-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            gtag('config', '${AW_CONVERSION_ID}', { allow_enhanced_conversions: true });
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AnalyticsPageViews />
        <SiteChrome>{children}</SiteChrome>
        <AdsClickConversions />
        <AquaMotion />
      </body>
    </html>
  );
}
