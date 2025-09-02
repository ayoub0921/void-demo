import { AppSidebar } from "@/components/app-sidebar"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import { SiteHeader } from "@/components/site-header"
import { SEOHead } from "@/components/seo-head"
import { PageBreadcrumb } from "@/components/breadcrumb-nav"
import { OrganizationStructuredData, WebSiteStructuredData, SoftwareApplicationStructuredData } from "@/components/structured-data"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import data from "./data/data.json"


export default function Home() {
  return (
    <>
      <SEOHead 
        title="Dashboard E-commerce - Gestion des Commandes"
        description="Dashboard e-commerce complet pour gérer vos commandes, suivre vos ventes et analyser vos performances commerciales. Interface moderne et intuitive pour optimiser votre business en ligne."
        keywords={[
          "dashboard e-commerce",
          "gestion des commandes", 
          "analyse des ventes",
          "tableau de bord commercial",
          "gestion des clients",
          "analytics e-commerce"
        ]}
        url="/"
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
                  <PageBreadcrumb pageName="Dashboard E-commerce" />
                  <h1 className="text-2xl font-bold tracking-tight">Dashboard E-commerce</h1>
                  <p className="text-muted-foreground">
                    Gérez vos commandes, suivez vos ventes et analysez vos performances commerciales.
                  </p>
                </div>
                <SectionCards />
                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive />
                </div>
                <DataTable data={data.slice(-10)} />
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  )
}
