import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SEOHead } from "@/components/seo-head"
import { PageBreadcrumb } from "@/components/breadcrumb-nav"
import { OrganizationStructuredData, WebSiteStructuredData, SoftwareApplicationStructuredData } from "@/components/structured-data"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IconPlus, IconPackage, IconTrendingUp, IconAlertCircle, IconCircleCheck } from "@tabler/icons-react"
import { ProductsTable, productSchema } from "@/components/products-table"
import { z } from "zod"

const products: z.infer<typeof productSchema>[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphones",
    price: "12,999.00",
    stock: 45,
    status: "En stock",
    sales: 128,
    revenue: "1,663,872.00"
  },
  {
    id: 2,
    name: "MacBook Air M2",
    category: "Ordinateurs",
    price: "18,499.00",
    stock: 23,
    status: "En stock",
    sales: 89,
    revenue: "1,646,411.00"
  },
  {
    id: 3,
    name: "AirPods Pro",
    category: "Audio",
    price: "2,999.00",
    stock: 67,
    status: "En stock",
    sales: 234,
    revenue: "701,766.00"
  },
  {
    id: 4,
    name: "iPad Air",
    category: "Tablettes",
    price: "8,999.00",
    stock: 34,
    status: "En stock",
    sales: 156,
    revenue: "1,403,844.00"
  },
  {
    id: 5,
    name: "Apple Watch Series 9",
    category: "Montres connectées",
    price: "4,499.00",
    stock: 12,
    status: "Stock faible",
    sales: 98,
    revenue: "440,902.00"
  },
  {
    id: 6,
    name: "MacBook Pro M3",
    category: "Ordinateurs",
    price: "24,999.00",
    stock: 8,
    status: "Stock faible",
    sales: 67,
    revenue: "1,674,933.00"
  },
  {
    id: 7,
    name: "iPhone 15",
    category: "Smartphones",
    price: "10,999.00",
    stock: 56,
    status: "En stock",
    sales: 189,
    revenue: "2,078,811.00"
  },
  {
    id: 8,
    name: "AirPods Max",
    category: "Audio",
    price: "5,999.00",
    stock: 28,
    status: "En stock",
    sales: 76,
    revenue: "455,924.00"
  }
]

export default function ProduitsPage() {
  return (
    <>
      <SEOHead 
        title="Produits - Dashboard E-commerce"
        description="Gérez votre catalogue de produits, suivez les stocks et analysez les performances de vente de vos articles."
        keywords={[
          "gestion des produits",
          "catalogue e-commerce",
          "gestion des stocks",
          "analyse des ventes",
          "produits"
        ]}
        url="/produits"
        type="website"
      />
      
      <OrganizationStructuredData />
      <WebSiteStructuredData />
      <SoftwareApplicationStructuredData />
      
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <div className="px-4 lg:px-6">
                  <PageBreadcrumb pageName="Produits" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight">Produits</h1>
                      <p className="text-muted-foreground">
                        Gérez votre catalogue de produits et suivez vos stocks
                      </p>
                    </div>
                    <Button>
                      <IconPlus className="mr-2 h-4 w-4" />
                      Ajouter un produit
                    </Button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 px-4 lg:px-6 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Produits</CardTitle>
                      <IconPackage className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{products.length}</div>
                      <p className="text-xs text-muted-foreground">
                        Produits actifs
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Ventes Totales</CardTitle>
                      <IconTrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {products.reduce((sum, product) => sum + product.sales, 0).toLocaleString()}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Unités vendues
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Chiffre d'Affaires</CardTitle>
                      <IconTrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {products.reduce((sum, product) => sum + parseFloat(product.revenue.replace(/,/g, '')), 0).toLocaleString()} DH
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Revenus totaux
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Stock Faible</CardTitle>
                      <IconAlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {products.filter(p => p.status === "Stock faible").length}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Produits à réapprovisionner
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Products Table */}
                <div className="px-4 lg:px-6">
                  <ProductsTable data={products} />
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  )
}
