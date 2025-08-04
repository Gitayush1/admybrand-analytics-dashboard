"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, DollarSign, MousePointer, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

interface Metric {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ElementType
  gradient: string
}

const initialMetrics: Metric[] = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
    gradient: "gradient-primary",
  },
  {
    title: "Active Users",
    value: "2,350",
    change: "+180.1%",
    trend: "up",
    icon: Users,
    gradient: "gradient-success",
  },
  {
    title: "Conversions",
    value: "12,234",
    change: "+19%",
    trend: "up",
    icon: MousePointer,
    gradient: "gradient-secondary",
  },
  {
    title: "Growth Rate",
    value: "573",
    change: "+201",
    trend: "up",
    icon: BarChart3,
    gradient: "gradient-warning",
  },
]

export function MetricsCards() {
  const [metrics, setMetrics] = useState(initialMetrics)

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) =>
        prev.map((metric) => ({
          ...metric,
          value: metric.title === "Active Users" ? `${Math.floor(Math.random() * 1000) + 2000}` : metric.value,
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <Card
          key={metric.title}
          className="glass-card hover-lift hover-glow group relative overflow-hidden animate-slide-up border-0"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-200">
              {metric.title}
            </CardTitle>
            <div className={cn("p-2 rounded-lg", metric.gradient)}>
              <metric.icon className="h-4 w-4 text-white" />
            </div>
          </CardHeader>

          <CardContent className="relative z-10">
            <div className="text-2xl sm:text-3xl font-bold mb-2 text-gradient group-hover:scale-105 transition-transform duration-200">
              {metric.value}
            </div>
            <div className="flex items-center space-x-1 text-xs">
              {metric.trend === "up" ? (
                <TrendingUp className="h-3 w-3 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={cn("font-semibold", metric.trend === "up" ? "text-emerald-500" : "text-red-500")}>
                {metric.change}
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>

          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500" />
        </Card>
      ))}
    </div>
  )
}
