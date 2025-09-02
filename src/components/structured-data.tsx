"use client"

import { useEffect } from 'react'

interface StructuredDataProps {
  type: 'Organization' | 'WebSite' | 'SoftwareApplication' | 'BreadcrumbList' | 'Product' | 'Order'
  data: Record<string, unknown>
}

export function StructuredData({ type, data }: StructuredDataProps) {
  useEffect(() => {
    // Add structured data to the page
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": type,
      ...data
    })
    
    document.head.appendChild(script)
    
    return () => {
      document.head.removeChild(script)
    }
  }, [type, data])

  return null
}

// Predefined structured data components
export function OrganizationStructuredData() {
  return (
    <StructuredData
      type="Organization"
      data={{
        name: "Void",
        url: "https://ecomerce-dashboard.netlify.app/",
        logo: "https://ecomerce-dashboard.netlify.app/logo.png",
        description: "Entreprise spécialisée dans les solutions e-commerce et tableaux de bord de gestion",
        address: {
          "@type": "PostalAddress",
          addressCountry: "MA",
          addressLocality: "Casablanca",
          addressRegion: "Casablanca-Settat"
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: "contact@ecomerce-dashboard.netlify.app"
        },
        sameAs: [
          "https://twitter.com/void_ecommerce",
          "https://linkedin.com/company/void-ecommerce",
          "https://facebook.com/void.ecommerce"
        ]
      }}
    />
  )
}

export function WebSiteStructuredData() {
  return (
    <StructuredData
      type="WebSite"
      data={{
        name: "Dashboard E-commerce Void",
        url: "https://ecomerce-dashboard.netlify.app/",
        description: "Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales",
        publisher: {
          "@type": "Organization",
          name: "Void"
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://ecomerce-dashboard.netlify.app/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }}
    />
  )
}

export function SoftwareApplicationStructuredData() {
  return (
    <StructuredData
      type="SoftwareApplication"
      data={{
        name: "Dashboard E-commerce Void",
        description: "Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web Browser",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR"
        },
        author: {
          "@type": "Organization",
          name: "Void"
        },
        publisher: {
          "@type": "Organization",
          name: "Void"
        },
        featureList: [
          "Gestion des commandes",
          "Suivi des ventes",
          "Analytics avancés",
          "Gestion des clients",
          "Gestion des produits",
          "Rapports de performance"
        ]
      }}
    />
  )
}

export function BreadcrumbStructuredData({ items }: { items: Array<{ name: string; url: string }> }) {
  return (
    <StructuredData
      type="BreadcrumbList"
      data={{
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `https://ecomerce-dashboard.netlify.app${item.url}`
        }))
      }}
    />
  )
}

export function ProductStructuredData({ product }: { product: { name: string; description: string; image: string; price: string } }) {
  return (
    <StructuredData
      type="Product"
      data={{
        name: product.name,
        description: product.description,
        image: product.image,
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "MAD",
          availability: "https://schema.org/InStock"
        },
        brand: {
          "@type": "Brand",
          name: "Void"
        }
      }}
    />
  )
}

export function OrderStructuredData({ order }: { order: { orderNumber: string; date: string; status: string; amount: string; customerName: string; email: string; product: string } }) {
  return (
    <StructuredData
      type="Order"
      data={{
        orderNumber: order.orderNumber,
        orderDate: order.date,
        orderStatus: order.status,
        price: order.amount,
        priceCurrency: "MAD",
        customer: {
          "@type": "Person",
          name: order.customerName,
          email: order.email
        },
        orderedItem: {
          "@type": "Product",
          name: order.product
        }
      }}
    />
  )
}
