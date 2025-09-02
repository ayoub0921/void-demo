"use client"

import Link from 'next/link'
import { IconChevronRight, IconHome } from '@tabler/icons-react'
import { BreadcrumbStructuredData } from './structured-data'

interface BreadcrumbItem {
  name: string
  url: string
  current?: boolean
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[]
  className?: string
}

export function BreadcrumbNav({ items, className = '' }: BreadcrumbNavProps) {
  const allItems = [
    { name: 'Accueil', url: '/' },
    ...items
  ]

  return (
    <>
      <BreadcrumbStructuredData items={allItems} />
      
      <nav className={`flex ${className}`} aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          {allItems.map((item, index) => (
            <li key={`${item.url}-${index}`} className="flex items-center">
              {index > 0 && (
                <IconChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
              )}
              
              {item.current ? (
                <span 
                  className="text-sm font-medium text-foreground"
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {index === 0 ? (
                    <IconHome className="h-4 w-4" />
                  ) : (
                    item.name
                  )}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

// Composant breadcrumb simplifié pour les pages spécifiques
export function PageBreadcrumb({ 
  pageName, 
  parentPage = 'Dashboard',
  parentUrl = '/'
}: {
  pageName: string
  parentPage?: string
  parentUrl?: string
}) {
  return (
    <BreadcrumbNav
      items={[
        { name: parentPage, url: parentUrl },
        { name: pageName, url: '#', current: true }
      ]}
      className="mb-4"
    />
  )
}
