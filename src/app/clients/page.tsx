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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { IconPlus, IconUsers, IconTrendingUp, IconStar, IconMapPin, IconMail, IconPhone } from "@tabler/icons-react"
import { ClientsTable, clientSchema } from "@/components/clients-table"
import { z } from "zod"

const clients: z.infer<typeof clientSchema>[] = [
  {
    id: 1,
    name: "Ahmed Benali",
    email: "ahmed.benali@email.com",
    phone: "+212 6 12 34 56 78",
    city: "Casablanca",
    country: "Maroc",
    totalOrders: 15,
    totalSpent: "45,999.00",
    lastOrder: "2024-01-15",
    status: "Actif",
    avatar: "/avatars/ahmed.jpg"
  },
  {
    id: 2,
    name: "Fatima Zahra",
    email: "fatima.zahra@email.com",
    phone: "+212 6 23 45 67 89",
    city: "Rabat",
    country: "Maroc",
    totalOrders: 8,
    totalSpent: "28,499.00",
    lastOrder: "2024-01-16",
    status: "Actif",
    avatar: "/avatars/fatima.jpg"
  },
  {
    id: 3,
    name: "Youssef El Amrani",
    email: "youssef.elamrani@email.com",
    phone: "+212 6 34 56 78 90",
    city: "Marrakech",
    country: "Maroc",
    totalOrders: 12,
    totalSpent: "32,999.00",
    lastOrder: "2024-01-17",
    status: "Actif",
    avatar: "/avatars/youssef.jpg"
  },
  {
    id: 4,
    name: "Amina Tazi",
    email: "amina.tazi@email.com",
    phone: "+212 6 45 67 89 01",
    city: "Fès",
    country: "Maroc",
    totalOrders: 6,
    totalSpent: "18,999.00",
    lastOrder: "2024-01-18",
    status: "Actif",
    avatar: "/avatars/amina.jpg"
  },
  {
    id: 5,
    name: "Karim Mansouri",
    email: "karim.mansouri@email.com",
    phone: "+212 6 56 78 90 12",
    city: "Agadir",
    country: "Maroc",
    totalOrders: 20,
    totalSpent: "67,499.00",
    lastOrder: "2024-01-19",
    status: "VIP",
    avatar: "/avatars/karim.jpg"
  },
  {
    id: 6,
    name: "Nadia Berrada",
    email: "nadia.berrada@email.com",
    phone: "+212 6 67 89 01 23",
    city: "Tanger",
    country: "Maroc",
    totalOrders: 3,
    totalSpent: "9,999.00",
    lastOrder: "2024-01-20",
    status: "Nouveau",
    avatar: "/avatars/nadia.jpg"
  },
  {
    id: 7,
    name: "Hassan El Fassi",
    email: "hassan.elfassi@email.com",
    phone: "+212 6 78 90 12 34",
    city: "Casablanca",
    country: "Maroc",
    totalOrders: 25,
    totalSpent: "89,999.00",
    lastOrder: "2024-01-21",
    status: "VIP",
    avatar: "/avatars/hassan.jpg"
  },
  {
    id: 8,
    name: "Leila Benjelloun",
    email: "leila.benjelloun@email.com",
    phone: "+212 6 89 01 23 45",
    city: "Rabat",
    country: "Maroc",
    totalOrders: 18,
    totalSpent: "52,999.00",
    lastOrder: "2024-01-22",
    status: "Actif",
    avatar: "/avatars/leila.jpg"
  }
]

export default function ClientsPage() {
  return (
    <>
      <SEOHead 
        title="Clients - Dashboard E-commerce"
        description="Gérez votre base de clients, suivez leurs commandes et analysez leur comportement d'achat."
        keywords={[
          "gestion des clients",
          "base de clients",
          "analyse client",
          "fidélisation",
          "clients"
        ]}
        url="/clients"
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
                  <PageBreadcrumb pageName="Clients" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight">Clients</h1>
                      <p className="text-muted-foreground">
                        Gérez votre base de clients et suivez leur fidélité
                      </p>
                    </div>
                    {/* <Button>
                      <IconPlus className="mr-2 h-4 w-4" />
                      Ajouter un client
                    </Button> */}
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 px-4 lg:px-6 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
                      <IconUsers className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{clients.length}</div>
                      <p className="text-xs text-muted-foreground">
                        Clients actifs
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Clients VIP</CardTitle>
                      <IconStar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {clients.filter(c => c.status === "VIP").length}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Clients fidèles
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Commandes Totales</CardTitle>
                      <IconTrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {clients.reduce((sum, client) => sum + client.totalOrders, 0).toLocaleString()}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Commandes passées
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
                        {clients.reduce((sum, client) => sum + parseFloat(client.totalSpent.replace(/,/g, '')), 0).toLocaleString()} DH
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Revenus totaux
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Clients Table */}
                <div className="px-4 lg:px-6">
                  <ClientsTable data={clients} />
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  )
}
