import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://traveldash.in'),
  title: 'Travel Dash – Krabi & Phuket Getaway | 4 Nights / 5 Days From Delhi',
  description:
    'Two Travellers. Two Beautiful Destinations. One Unforgettable Thailand Trip! 4 Nights / 5 Days covering Krabi (2N) & Phuket (2N). ₹1,01,000/person (₹2,02,000 for 2 travellers). Non-stop Air India flights from Delhi, 4-star hotels, Phi Phi Island & Krabi 4 Island tours with lunch. Hold seats for just ₹500!',
  keywords: [
    'Krabi Phuket tour package',
    'Thailand 4 nights 5 days from Delhi',
    'Travel Dash Krabi Phuket',
    'Phi Phi Island speedboat tour',
    'Krabi 4 Island longtail boat tour',
    'Air India Delhi to Phuket non-stop',
    'Krabi Resort',
    'Patong Bay Hill',
    'Couple Thailand holiday package',
  ],
  authors: [{ name: 'Travel Dash', url: 'https://traveldash.in' }],
  creator: 'Travel Dash',
  publisher: 'Travel Dash',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Travel Dash – Krabi & Phuket Luxury Getaway | 4 Nights / 5 Days',
    description:
      'Explore the stunning islands of Krabi and Phuket with non-stop Air India flights from Delhi, 4-star resorts, Phi Phi & Krabi 4 Island tours. ₹1,01,000/person. Hold seats for ₹500!',
    siteName: 'Travel Dash',
    images: [
      {
        url: '/images/hero-krabi-railay.jpg',
        width: 1280,
        height: 853,
        alt: 'Krabi limestone cliffs and long-tail boats at Railay Beach',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travel Dash – Krabi & Phuket | 4 Nights / 5 Days From Delhi',
    description:
      '2 Nights Krabi + 2 Nights Phuket with non-stop Air India flights & 4-star resorts. ₹1,01,000/person. Hold seats for just ₹500!',
    images: ['/images/hero-krabi-railay.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#041524',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: 'Travel Dash – Krabi & Phuket Getaway | 4 Nights / 5 Days',
    description:
      'Complete 4 Nights / 5 Days holiday covering Krabi (2N) and Phuket (2N), with non-stop return Air India flights from Delhi, 4-star resorts, Phi Phi Island Tour, Krabi 4 Island Tour, Phuket City Tour, breakfast, and SIC transfers.',
    touristType: ['Couple', 'Spouses', 'Friends', 'Two Travellers'],
    offers: {
      '@type': 'Offer',
      price: '101000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      description:
        '₹1,01,000 per person, ₹2,02,000 total for 2 travellers (23–27 Dec 2026 quoted itinerary). Hold seats for ₹500.',
    },
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: 5,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Arrive in Phuket, Transfer to Krabi' },
        { '@type': 'ListItem', position: 2, name: 'Krabi 4 Island Hopping' },
        { '@type': 'ListItem', position: 3, name: 'Krabi to Phuket with Phuket City Tour' },
        { '@type': 'ListItem', position: 4, name: 'Phi Phi Island Adventure' },
        { '@type': 'ListItem', position: 5, name: 'Farewell Thailand' },
      ],
    },
    provider: {
      '@type': 'TravelAgency',
      name: 'Travel Dash',
      telephone: '+91 90577 06333',
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏝️</text></svg>"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[#041524] text-[#FAF6EE] font-sans selection:bg-[#D4AF37] selection:text-[#041524]">
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2326806204778883&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {googleAdsId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-ads-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${googleAdsId}');
              `}
            </Script>
          </>
        ) : null}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            if (!window.__tdClarityInitialized) {
              window.__tdClarityInitialized = true;
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "zn7k2qfyyo");
            }
          `}
        </Script>
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            if (!window.__tdMetaPixelInitialized) {
              window.__tdMetaPixelInitialized = true;
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window,document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2326806204778883');
              fbq('track', 'PageView');
            }
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
