import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dashboard E-commerce - Gestion des Commandes | Void",
    template: "%s | Dashboard E-commerce Void"
  },
  description: "Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales. Interface moderne et intuitive pour optimiser votre business en ligne.",
  keywords: [
    "dashboard e-commerce",
    "gestion des commandes",
    "analyse des ventes",
    "tableau de bord commercial",
    "gestion des clients",
    "analytics e-commerce",
    "suivi des performances",
    "gestion des produits",
    "statistiques de vente",
    "administration e-commerce"
  ],
  authors: [{ name: "Void Team" }],
  creator: "Void",
  publisher: "Void",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://void-ecommerce.com'),
  alternates: {
    canonical: '/',
    languages: {
      'fr': '/fr',
      'en': '/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://void-ecommerce.com',
    siteName: 'Dashboard E-commerce Void',
    title: 'Dashboard E-commerce - Gestion des Commandes',
    description: 'Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dashboard E-commerce Void - Interface de gestion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dashboard E-commerce - Gestion des Commandes',
    description: 'Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales.',
    images: ['/twitter-image.png'],
    creator: '@void_ecommerce',
    site: '@void_ecommerce',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // verification: {
  //   google: 'your-google-verification-code',
  //   yandex: 'your-yandex-verification-code',
  //   yahoo: 'your-yahoo-verification-code',
  // },
  category: 'e-commerce',
  classification: 'business',
  other: {
    'theme-color': '#000000',
    'msapplication-TileColor': '#000000',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'Dashboard E-commerce',
    'application-name': 'Dashboard E-commerce Void',
    'msapplication-config': '/browserconfig.xml',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Dashboard E-commerce" />
        <meta name="application-name" content="Dashboard E-commerce Void" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        
        {/* Structured Data for E-commerce */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Dashboard E-commerce Void",
              "description": "Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales.",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "EUR"
              },
              "author": {
                "@type": "Organization",
                "name": "Void"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Void"
              }
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
