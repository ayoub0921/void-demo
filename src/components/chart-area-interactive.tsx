"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "Un graphique en aires interactif"

const chartData = [
  { date: "2024-04-01", orders: 12, revenue: 95000 },
  { date: "2024-04-02", orders: 8, revenue: 65000 },
  { date: "2024-04-03", orders: 15, revenue: 120000 },
  { date: "2024-04-04", orders: 18, revenue: 145000 },
  { date: "2024-04-05", orders: 22, revenue: 180000 },
  { date: "2024-04-06", orders: 25, revenue: 200000 },
  { date: "2024-04-07", orders: 16, revenue: 130000 },
  { date: "2024-04-08", orders: 28, revenue: 225000 },
  { date: "2024-04-09", orders: 10, revenue: 80000 },
  { date: "2024-04-10", orders: 19, revenue: 155000 },
  { date: "2024-04-11", orders: 24, revenue: 195000 },
  { date: "2024-04-12", orders: 21, revenue: 170000 },
  { date: "2024-04-13", orders: 26, revenue: 210000 },
  { date: "2024-04-14", orders: 14, revenue: 115000 },
  { date: "2024-04-15", orders: 11, revenue: 90000 },
  { date: "2024-04-16", orders: 13, revenue: 105000 },
  { date: "2024-04-17", orders: 30, revenue: 240000 },
  { date: "2024-04-18", orders: 27, revenue: 220000 },
  { date: "2024-04-19", orders: 17, revenue: 140000 },
  { date: "2024-04-20", orders: 9, revenue: 75000 },
  { date: "2024-04-21", orders: 14, revenue: 115000 },
  { date: "2024-04-22", orders: 20, revenue: 160000 },
  { date: "2024-04-23", orders: 13, revenue: 105000 },
  { date: "2024-04-24", orders: 25, revenue: 200000 },
  { date: "2024-04-25", orders: 18, revenue: 145000 },
  { date: "2024-04-26", orders: 7, revenue: 60000 },
  { date: "2024-04-27", orders: 29, revenue: 235000 },
  { date: "2024-04-28", orders: 12, revenue: 95000 },
  { date: "2024-04-29", orders: 23, revenue: 185000 },
  { date: "2024-04-30", orders: 31, revenue: 250000 },
  { date: "2024-05-01", orders: 15, revenue: 120000 },
  { date: "2024-05-02", orders: 22, revenue: 175000 },
  { date: "2024-05-03", orders: 19, revenue: 155000 },
  { date: "2024-05-04", orders: 26, revenue: 210000 },
  { date: "2024-05-05", orders: 32, revenue: 260000 },
  { date: "2024-05-06", orders: 35, revenue: 285000 },
  { date: "2024-05-07", orders: 27, revenue: 220000 },
  { date: "2024-05-08", orders: 11, revenue: 90000 },
  { date: "2024-05-09", orders: 18, revenue: 145000 },
  { date: "2024-05-10", orders: 24, revenue: 195000 },
  { date: "2024-05-11", orders: 26, revenue: 210000 },
  { date: "2024-05-12", orders: 16, revenue: 130000 },
  { date: "2024-05-13", orders: 14, revenue: 115000 },
  { date: "2024-05-14", orders: 31, revenue: 250000 },
  { date: "2024-05-15", orders: 33, revenue: 270000 },
  { date: "2024-05-16", orders: 25, revenue: 200000 },
  { date: "2024-05-17", orders: 34, revenue: 275000 },
  { date: "2024-05-18", orders: 22, revenue: 175000 },
  { date: "2024-05-19", orders: 17, revenue: 140000 },
  { date: "2024-05-20", orders: 13, revenue: 105000 },
  { date: "2024-05-21", orders: 6, revenue: 50000 },
  { date: "2024-05-22", orders: 7, revenue: 60000 },
  { date: "2024-05-23", orders: 21, revenue: 170000 },
  { date: "2024-05-24", orders: 23, revenue: 185000 },
  { date: "2024-05-25", orders: 16, revenue: 130000 },
  { date: "2024-05-26", orders: 18, revenue: 145000 },
  { date: "2024-05-27", orders: 30, revenue: 240000 },
  { date: "2024-05-28", orders: 19, revenue: 155000 },
  { date: "2024-05-29", orders: 8, revenue: 65000 },
  { date: "2024-05-30", orders: 26, revenue: 210000 },
  { date: "2024-05-31", orders: 14, revenue: 115000 },
  { date: "2024-06-01", orders: 14, revenue: 115000 },
  { date: "2024-06-02", orders: 32, revenue: 260000 },
  { date: "2024-06-03", orders: 9, revenue: 75000 },
  { date: "2024-06-04", orders: 28, revenue: 225000 },
  { date: "2024-06-05", orders: 7, revenue: 60000 },
  { date: "2024-06-06", orders: 23, revenue: 185000 },
  { date: "2024-06-07", orders: 26, revenue: 210000 },
  { date: "2024-06-08", orders: 27, revenue: 220000 },
  { date: "2024-06-09", orders: 30, revenue: 240000 },
  { date: "2024-06-10", orders: 13, revenue: 105000 },
  { date: "2024-06-11", orders: 8, revenue: 65000 },
  { date: "2024-06-12", orders: 33, revenue: 270000 },
  { date: "2024-06-13", orders: 7, revenue: 60000 },
  { date: "2024-06-14", orders: 29, revenue: 235000 },
  { date: "2024-06-15", orders: 24, revenue: 195000 },
  { date: "2024-06-16", orders: 27, revenue: 220000 },
  { date: "2024-06-17", orders: 34, revenue: 275000 },
  { date: "2024-06-18", orders: 9, revenue: 75000 },
  { date: "2024-06-19", orders: 25, revenue: 200000 },
  { date: "2024-06-20", orders: 30, revenue: 240000 },
  { date: "2024-06-21", orders: 15, revenue: 120000 },
  { date: "2024-06-22", orders: 23, revenue: 185000 },
  { date: "2024-06-23", orders: 32, revenue: 260000 },
  { date: "2024-06-24", orders: 12, revenue: 95000 },
  { date: "2024-06-25", orders: 13, revenue: 105000 },
  { date: "2024-06-26", orders: 28, revenue: 225000 },
  { date: "2024-06-27", orders: 30, revenue: 240000 },
  { date: "2024-06-28", orders: 13, revenue: 105000 },
  { date: "2024-06-29", orders: 9, revenue: 75000 },
  { date: "2024-06-30", orders: 31, revenue: 250000 },
]

const chartConfig = {
  orders: {
    label: "Commandes",
  },
  revenue: {
    label: "Revenus",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState("90d")

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Commandes et Revenus</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Évolution des commandes et revenus sur 3 mois
          </span>
          <span className="@[540px]/card:hidden">3 derniers mois</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">3 derniers mois</ToggleGroupItem>
            <ToggleGroupItem value="30d">30 derniers jours</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 derniers jours</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Sélectionner une valeur"
            >
              <SelectValue placeholder="3 derniers mois" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                3 derniers mois
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                30 derniers jours
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                7 derniers jours
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillOrders" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-orders)"
                  stopOpacity={1.0}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-orders)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="orders"
              type="natural"
              fill="url(#fillOrders)"
              stroke="var(--color-orders)"
              stackId="a"
            />
            <Area
              dataKey="revenue"
              type="natural"
              fill="url(#fillRevenue)"
              stroke="var(--color-revenue)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
