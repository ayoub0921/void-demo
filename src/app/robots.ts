import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/private/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
      sitemap: 'https://ecomerce-dashboard.netlify.app/sitemap.xml',
  host: 'https://ecomerce-dashboard.netlify.app/',
  }
}
