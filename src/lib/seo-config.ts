export const seoConfig = {
  // Site Configuration
  site: {
    name: "Dashboard E-commerce Void",
    url: "https://ecomerce-dashboard.netlify.app/",
    description: "Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales",
    logo: "/logo.png",
    favicon: "/favicon.ico",
    themeColor: "#000000",
  },

  // Default Meta Tags
  defaultMeta: {
    title: "Dashboard E-commerce - Gestion des Commandes | Void",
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
    author: "Void Team",
    creator: "Void",
    publisher: "Void",
  },

  // Open Graph Configuration
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Dashboard E-commerce Void",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dashboard E-commerce Void - Interface de gestion",
      },
    ],
  },

  // Twitter Configuration
  twitter: {
    card: "summary_large_image",
    site: "@void_ecommerce",
    creator: "@void_ecommerce",
    images: ["/twitter-image.png"],
  },

  // Robots Configuration
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Verification Codes
  verification: {
    google: "google-verification-code",
    yandex: "yandex-verification-code",
    yahoo: "yahoo-verification-code",
    bing: "bing-verification-code",
  },

  // Social Media Links
  social: {
    twitter: "https://twitter.com/void_ecommerce",
    facebook: "https://facebook.com/void.ecommerce",
    linkedin: "https://linkedin.com/company/void-ecommerce",
    instagram: "https://instagram.com/void_ecommerce",
  },

  // Contact Information
  contact: {
    email: "contact@ecomerce-dashboard.netlify.app",
    phone: "+212-5-22-22-22-22",
    address: {
      street: "123 Rue Hassan II",
      city: "Casablanca",
      region: "Casablanca-Settat",
      country: "Maroc",
      postalCode: "20000"
    }
  },

  // Analytics Configuration
  analytics: {
    googleAnalytics: "G-XXXXXXXXXX",
    googleTagManager: "GTM-XXXXXXX",
    facebookPixel: "XXXXXXXXXX",
  },

  // Performance Configuration
  performance: {
    preconnect: [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
      "https://www.google-analytics.com",
      "https://www.googletagmanager.com"
    ],
    dnsPrefetch: [
      "//www.google-analytics.com",
      "//www.googletagmanager.com",
      "//www.facebook.com",
      "//www.linkedin.com"
    ]
  },

  // Sitemap Configuration
  sitemap: {
    baseUrl: "https://ecomerce-dashboard.netlify.app/",
    routes: [
      { path: "/", priority: 1.0, changeFreq: "daily" },
      { path: "/dashboard", priority: 0.9, changeFreq: "daily" },
      { path: "/orders", priority: 0.8, changeFreq: "hourly" },
      { path: "/products", priority: 0.8, changeFreq: "daily" },
      { path: "/customers", priority: 0.7, changeFreq: "daily" },
      { path: "/analytics", priority: 0.7, changeFreq: "daily" },
    ]
  }
}

// Helper function to get full URL
export function getFullUrl(path: string): string {
  return `${seoConfig.site.url}${path}`
}

// Helper function to get page title
export function getPageTitle(pageTitle?: string): string {
  if (pageTitle) {
    return `${pageTitle} | ${seoConfig.site.name}`
  }
  return seoConfig.defaultMeta.title
}

// Helper function to get page description
export function getPageDescription(description?: string): string {
  return description || seoConfig.defaultMeta.description
}

// Helper function to get page keywords
export function getPageKeywords(additionalKeywords: string[] = []): string[] {
  return [...seoConfig.defaultMeta.keywords, ...additionalKeywords]
}
