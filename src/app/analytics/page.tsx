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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IconTrendingUp, IconTrendingDown, IconUsers, IconShoppingCart, IconCurrencyDollar, IconPackage, IconCalendar, IconChartBar, IconChartPie, IconActivity } from "@tabler/icons-react"

const analyticsData = {
  overview: {
    totalRevenue: "2,847,392.00",
    totalOrders: 1247,
    totalCustomers: 892,
    averageOrderValue: "2,283.00",
    revenueGrowth: 12.5,
    ordersGrowth: 8.3,
    customersGrowth: 15.7,
    aovGrowth: 3.2
  },
  monthlyData: [
    { month: "Jan", revenue: 245000, orders: 98, customers: 67 },
    { month: "Fév", revenue: 238000, orders: 94, customers: 71 },
    { month: "Mar", revenue: 252000, orders: 101, customers: 73 },
    { month: "Avr", revenue: 248000, orders: 99, customers: 69 },
    { month: "Mai", revenue: 265000, orders: 108, customers: 78 },
    { month: "Juin", revenue: 271000, orders: 112, customers: 82 },
    { month: "Juil", revenue: 268000, orders: 110, customers: 79 },
    { month: "Août", revenue: 275000, orders: 115, customers: 85 },
    { month: "Sep", revenue: 289000, orders: 121, customers: 89 },
    { month: "Oct", revenue: 298000, orders: 125, customers: 92 },
    { month: "Nov", revenue: 312000, orders: 132, customers: 98 },
    { month: "Déc", revenue: 325000, orders: 138, customers: 103 }
  ],
  topProducts: [
    { name: "iPhone 15 Pro", sales: 128, revenue: "1,663,872.00", growth: 15.2 },
    { name: "MacBook Air M2", sales: 89, revenue: "1,646,411.00", growth: 8.7 },
    { name: "AirPods Pro", sales: 234, revenue: "701,766.00", growth: 22.1 },
    { name: "iPad Air", sales: 156, revenue: "1,403,844.00", growth: 12.3 },
    { name: "Apple Watch Series 9", sales: 98, revenue: "440,902.00", growth: 18.9 }
  ],
  topCategories: [
    { name: "Smartphones", revenue: "3,742,683.00", percentage: 32.1, growth: 14.2 },
    { name: "Ordinateurs", revenue: "3,321,344.00", percentage: 28.5, growth: 9.8 },
    { name: "Audio", revenue: "1,157,690.00", percentage: 9.9, growth: 21.5 },
    { name: "Tablettes", revenue: "1,403,844.00", percentage: 12.1, growth: 11.7 },
    { name: "Montres connectées", revenue: "440,902.00", percentage: 3.8, growth: 18.9 }
  ],
  customerSegments: [
    { segment: "Nouveaux clients", count: 234, percentage: 26.2, revenue: "456,789.00" },
    { segment: "Clients actifs", count: 456, percentage: 51.1, revenue: "1,234,567.00" },
    { segment: "Clients VIP", count: 202, percentage: 22.7, revenue: "1,156,036.00" }
  ]
}

export default function AnalyticsPage() {
  const getGrowthIcon = (growth: number) => {
    if (growth > 0) {
      return <IconTrendingUp className="h-4 w-4 text-green-500" />;
    } else {
      return <IconTrendingDown className="h-4 w-4 text-red-500" />;
    }
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) {
      return "text-green-600 dark:text-green-400";
    } else {
      return "text-red-600 dark:text-red-400";
    }
  };

  return (
    <>
      <SEOHead 
        title="Analytics - Dashboard E-commerce"
        description="Analysez vos performances commerciales, suivez les tendances et prenez des décisions éclairées pour votre business e-commerce."
        keywords={[
          "analytics e-commerce",
          "analyse des performances",
          "statistiques commerciales",
          "métriques de vente",
          "tableau de bord analytique"
        ]}
        url="/analytics"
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
                  <PageBreadcrumb pageName="Analytics" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
                      <p className="text-muted-foreground">
                        Analysez vos performances et prenez des décisions éclairées
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline">
                        <IconCalendar className="mr-2 h-4 w-4" />
                        Période
                      </Button>
                      <Button variant="outline">
                        <IconChartBar className="mr-2 h-4 w-4" />
                        Exporter
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Overview Stats */}
                <div className="grid gap-4 px-4 lg:px-6 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Chiffre d'Affaires</CardTitle>
                      {/* <span className="text-muted-foreground">DH</span> */}
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{analyticsData.overview.totalRevenue} DH</div>
                      <div className="flex items-center gap-1 text-xs">
                        {getGrowthIcon(analyticsData.overview.revenueGrowth)}
                        <span className={getGrowthColor(analyticsData.overview.revenueGrowth)}>
                          +{analyticsData.overview.revenueGrowth}%
                        </span>
                        <span className="text-muted-foreground">vs mois dernier</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Commandes</CardTitle>
                      <IconShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{analyticsData.overview.totalOrders.toLocaleString()}</div>
                      <div className="flex items-center gap-1 text-xs">
                        {getGrowthIcon(analyticsData.overview.ordersGrowth)}
                        <span className={getGrowthColor(analyticsData.overview.ordersGrowth)}>
                          +{analyticsData.overview.ordersGrowth}%
                        </span>
                        <span className="text-muted-foreground">vs mois dernier</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Clients</CardTitle>
                      <IconUsers className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{analyticsData.overview.totalCustomers.toLocaleString()}</div>
                      <div className="flex items-center gap-1 text-xs">
                        {getGrowthIcon(analyticsData.overview.customersGrowth)}
                        <span className={getGrowthColor(analyticsData.overview.customersGrowth)}>
                          +{analyticsData.overview.customersGrowth}%
                        </span>
                        <span className="text-muted-foreground">vs mois dernier</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Panier Moyen</CardTitle>
                      <IconPackage className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{analyticsData.overview.averageOrderValue} DH</div>
                      <div className="flex items-center gap-1 text-xs">
                        {getGrowthIcon(analyticsData.overview.aovGrowth)}
                        <span className={getGrowthColor(analyticsData.overview.aovGrowth)}>
                          +{analyticsData.overview.aovGrowth}%
                        </span>
                        <span className="text-muted-foreground">vs mois dernier</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Analytics Tabs */}
                <div className="px-4 lg:px-6">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
                      <TabsTrigger value="products">Produits</TabsTrigger>
                      <TabsTrigger value="categories">Catégories</TabsTrigger>
                      <TabsTrigger value="customers">Clients</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                              <IconActivity className="h-5 w-5" />
                              Évolution des ventes
                            </CardTitle>
                            <CardDescription>
                              Performance mensuelle des ventes
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {analyticsData.monthlyData.slice(-6).map((data, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-sm font-medium">{data.month}</span>
                                  <div className="flex items-center gap-4">
                                    <span className="text-sm text-muted-foreground">
                                      {data.orders} commandes
                                    </span>
                                    <span className="text-sm font-semibold">
                                      {data.revenue.toLocaleString()} DH
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                              <IconChartPie className="h-5 w-5" />
                              Répartition des clients
                            </CardTitle>
                            <CardDescription>
                              Segmentation de votre base clients
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {analyticsData.customerSegments.map((segment, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-sm font-medium">{segment.segment}</span>
                                  <div className="flex items-center gap-4">
                                    <Badge variant="outline">{segment.count}</Badge>
                                    <span className="text-sm text-muted-foreground">
                                      {segment.percentage}%
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    <TabsContent value="products" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Top Produits</CardTitle>
                          <CardDescription>
                            Produits les plus vendus par revenus
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {analyticsData.topProducts.map((product, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                  <Badge variant="outline" className="w-8 h-8 flex items-center justify-center">
                                    {index + 1}
                                  </Badge>
                                  <div>
                                    <div className="font-medium">{product.name}</div>
                                    <div className="text-sm text-muted-foreground">
                                      {product.sales} ventes
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-semibold">{product.revenue} DH</div>
                                  <div className="flex items-center gap-1 text-sm">
                                    {getGrowthIcon(product.growth)}
                                    <span className={getGrowthColor(product.growth)}>
                                      +{product.growth}%
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="categories" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Performance par Catégorie</CardTitle>
                          <CardDescription>
                            Analyse des revenus par catégorie de produits
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {analyticsData.topCategories.map((category, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                  <Badge variant="outline" className="w-8 h-8 flex items-center justify-center">
                                    {index + 1}
                                  </Badge>
                                  <div>
                                    <div className="font-medium">{category.name}</div>
                                    <div className="text-sm text-muted-foreground">
                                      {category.percentage}% du total
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-semibold">{category.revenue} DH</div>
                                  <div className="flex items-center gap-1 text-sm">
                                    {getGrowthIcon(category.growth)}
                                    <span className={getGrowthColor(category.growth)}>
                                      +{category.growth}%
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="customers" className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                          <CardHeader>
                            <CardTitle>Segmentation Clients</CardTitle>
                            <CardDescription>
                              Répartition de votre base clients
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {analyticsData.customerSegments.map((segment, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span>{segment.segment}</span>
                                    <span className="font-medium">{segment.count} clients</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-primary h-2 rounded-full" 
                                      style={{ width: `${segment.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {segment.revenue} DH de revenus
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle>Métriques Clients</CardTitle>
                            <CardDescription>
                              Indicateurs clés de performance
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Taux de conversion</span>
                                <Badge variant="outline">3.2%</Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Taux de rétention</span>
                                <Badge variant="outline">78.5%</Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Lifetime Value</span>
                                <Badge variant="outline">3,189 DH</Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Temps moyen entre commandes</span>
                                <Badge variant="outline">45 jours</Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  )
}
