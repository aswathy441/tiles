
import './globals.css';
import { SITE_URL } from '../lib/site';

const url = SITE_URL;

// Homepage SEO metadata - PDF Appendix A
const title =
  'Tiles & Sanitaryware Showrooms in Kerala | Unity Tiles';

const description =
  'Wall and floor tiles, sanitaryware, CP fittings and adhesives at Unity Tiles showrooms in Kodakara and Alathur. Call or WhatsApp us.';

export const metadata = {
  metadataBase: new URL(url),

  title,
  description,

  keywords: [
    'tiles shop Kerala',
    'best tiles showroom Kerala',
    'tiles and sanitary shop Kerala',
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title,
    description,
    url: url,
    siteName: 'Unity Tiles',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Unity Tiles showroom',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/og-image.jpg'],
  },

  icons: {
    icon: '/images/logo.png',
  },
};

// Homepage structured data - PDF Appendix B1
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${url}/#org`,
      name: 'Unity Tiles',
      url: `${url}/`,
      logo: `${url}/images/logo.png`,
      telephone: '+917907808864',
    },
    {
      '@type': 'WebSite',
      name: 'Unity Tiles',
      url: `${url}/`,
      publisher: {
        '@id': `${url}/#org`,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Homepage JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ld).replace(/</g, '\\u003c'),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
