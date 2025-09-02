import { AppSidebar } from "@/components/app-sidebar"
import { DataTable } from "@/components/data-table"
import { SiteHeader } from "@/components/site-header"
import { SEOHead } from "@/components/seo-head"
import { PageBreadcrumb } from "@/components/breadcrumb-nav"
import { OrganizationStructuredData, WebSiteStructuredData, SoftwareApplicationStructuredData } from "@/components/structured-data"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import data from "../data/data.json"

export default function CommandesPage() {
  return (
    <>
      <SEOHead 
        title="Commandes - Dashboard E-commerce"
        description="Gérez toutes vos commandes, suivez leur statut et optimisez votre processus de livraison."
        keywords={[
          "gestion des commandes",
          "suivi des commandes",
          "statut des commandes",
          "livraison",
          "commandes"
        ]}
        url="/commandes"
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
                  <PageBreadcrumb pageName="Commandes" />
                  <h1 className="text-2xl font-bold tracking-tight">Gestion des Commandes</h1>
                  <p className="text-muted-foreground">
                    Gérez toutes vos commandes et suivez leur progression
                  </p>
                </div>
                <DataTable data={data} />
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  )
}
