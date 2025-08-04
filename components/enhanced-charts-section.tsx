"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import { TrendingUp, Calendar, Download, RefreshCw, Monitor, Smartphone, Tablet, Laptop } from "lucide-react"

// Enhanced data with more realistic trends
const generateLineChartData = () => [
  { name: "Jan", revenue: 4000, users: 2400, previousRevenue: 3200, previousUsers: 2100 },
  { name: "Feb", revenue: 3000, users: 1398, previousRevenue: 2800, previousUsers: 1200 },
  { name: "Mar", revenue: 2000, users: 9800, previousRevenue: 1800, previousUsers: 8900 },
  { name: "Apr", revenue: 2780, users: 3908, previousRevenue: 2400, previousUsers: 3500 },
  { name: "May", revenue: 1890, users: 4800, previousRevenue: 1650, previousUsers: 4200 },
  { name: "Jun", revenue: 2390, users: 3800, previousRevenue: 2100, previousUsers: 3300 },
  { name: "Jul", revenue: 3490, users: 4300, previousRevenue: 3100, previousUsers: 3900 },
]

const deviceData = [
  { name: "Desktop", value: 45.2, users: 18420, color: "#667eea", trend: "+12.5%", icon: Monitor },
  { name: "Mobile", value: 38.7, users: 15780, color: "#764ba2", trend: "+8.2%", icon: Smartphone },
  { name: "Tablet", value: 12.1, users: 4920, color: "#f093fb", trend: "-2.1%", icon: Tablet },
  { name: "Other", value: 4.0, users: 1630, color: "#4facfe", trend: "+15.3%", icon: Laptop },
]

const timeRanges = [
  { label: "7D", value: "7d" },
  { label: "30D", value: "30d" },
  { label: "90D", value: "90d" },
  { label: "1Y", value: "1y" },
]

export function EnhancedChartsSection() {
  const [lineData, setLineData] = useState(generateLineChartData())
  const [selectedTimeRange, setSelectedTimeRange] = useState("30d")
  const [isLoading, setIsLoading] = useState(false)
  const [selectedMetric, setSelectedMetric] = useState("both")
  const [hoveredDevice, setHoveredDevice] = useState<string | null>(null)

  // Simulate data refresh
  const refreshData = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLineData(generateLineChartData())
    setIsLoading(false)
  }

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLineData((prev) =>
        prev.map((item) => ({
          ...item,
          revenue: item.revenue + Math.floor(Math.random() * 200) - 100,
          users: item.users + Math.floor(Math.random() * 100) - 50,
        })),
      )
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 border-0 shadow-2xl rounded-xl">
          <p className="font-semibold text-foreground mb-3 text-center">{`${label} 2024`}</p>
          <div className="space-y-2">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-sm text-muted-foreground capitalize">{entry.dataKey}:</span>
                </div>
                <span className="font-bold text-gradient">
                  {entry.dataKey === "revenue" ? `$${entry.value.toLocaleString()}` : entry.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )
    }
    return null
  }

  const DeviceTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="glass-card p-4 border-0 shadow-2xl rounded-xl">
          <div className="flex items-center space-x-2 mb-3">
            <data.icon className="h-5 w-5 text-primary" />
            <p className="font-semibold text-foreground">{data.name}</p>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Percentage:</span>
              <span className="font-bold text-gradient">{data.value}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Users:</span>
              <span className="font-bold text-gradient">{data.users.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-white/10">
              <span className="text-sm text-muted-foreground">Trend:</span>
              <Badge
                variant={data.trend.startsWith("+") ? "default" : "destructive"}
                className={data.trend.startsWith("+") ? "gradient-success text-white" : ""}
              >
                {data.trend}
              </Badge>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="grid gap-6 grid-cols-1 xl:grid-cols-3">
      {/* Revenue & Users Trend Chart */}
      <Card className="glass-card hover-lift col-span-1 xl:col-span-2 border-0 animate-slide-up overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -translate-y-16 translate-x-16" />

        <CardHeader className="pb-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
            <div className="space-y-2">
              <CardTitle className="text-2xl lg:text-3xl font-bold text-gradient flex items-center space-x-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                <span>Revenue & Users Trend</span>
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Monthly performance metrics with intelligent insights and forecasting
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={refreshData}
                disabled={isLoading}
                className="glass border-white/30 dark:border-slate-700/50 bg-transparent hover:bg-white/10"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="glass border-white/30 dark:border-slate-700/50 bg-transparent hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-4">
            {timeRanges.map((range) => (
              <Button
                key={range.value}
                variant={selectedTimeRange === range.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeRange(range.value)}
                className={
                  selectedTimeRange === range.value
                    ? "gradient-primary text-white shadow-lg"
                    : "glass border-white/30 dark:border-slate-700/50 hover:bg-white/10"
                }
              >
                {range.label}
              </Button>
            ))}
          </div>
        </CardHeader>

        <CardContent className="p-6 pt-0">
          <Tabs value={selectedMetric} onValueChange={setSelectedMetric} className="mb-6">
            <TabsList className="glass border-white/30 dark:border-slate-700/50 p-1">
              <TabsTrigger value="both" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
                Both Metrics
              </TabsTrigger>
              <TabsTrigger
                value="revenue"
                className="data-[state=active]:gradient-primary data-[state=active]:text-white"
              >
                Revenue Only
              </TabsTrigger>
              <TabsTrigger
                value="users"
                className="data-[state=active]:gradient-primary data-[state=active]:text-white"
              >
                Users Only
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="glass rounded-xl p-4 mb-6">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={lineData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#764ba2" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#764ba2" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                <XAxis
                  dataKey="name"
                  stroke="currentColor"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "currentColor" }}
                />
                <YAxis
                  stroke="currentColor"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "currentColor" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />

                {(selectedMetric === "both" || selectedMetric === "revenue") && (
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#667eea"
                    strokeWidth={3}
                    fill="url(#revenueGradient)"
                    dot={{ fill: "#667eea", strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: "#667eea", strokeWidth: 2, fill: "#fff", filter: "drop-shadow(0 0 3px #667eea)" }}
                  />
                )}

                {(selectedMetric === "both" || selectedMetric === "users") && (
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="#764ba2"
                    strokeWidth={3}
                    fill="url(#usersGradient)"
                    dot={{ fill: "#764ba2", strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: "#764ba2", strokeWidth: 2, fill: "#fff", filter: "drop-shadow(0 0 3px #764ba2)" }}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                  <p className="text-2xl font-bold text-gradient">
                    ${lineData.reduce((acc, item) => acc + item.revenue, 0).toLocaleString()}
                  </p>
                </div>
                <Badge className="gradient-success text-white">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15.2%
                </Badge>
              </div>
            </div>
            <div className="glass p-4 rounded-xl hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                  <p className="text-2xl font-bold text-gradient">
                    {lineData.reduce((acc, item) => acc + item.users, 0).toLocaleString()}
                  </p>
                </div>
                <Badge className="gradient-success text-white">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +22.8%
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Device Usage Chart */}
      <Card
        className="glass-card hover-lift border-0 animate-slide-up overflow-hidden"
        style={{ animationDelay: "200ms" }}
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/10 to-transparent rounded-full -translate-y-12 translate-x-12" />

        <CardHeader className="pb-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <CardTitle className="text-xl font-bold text-gradient flex items-center space-x-2">
                <Monitor className="h-5 w-5 text-primary" />
                <span>Device Usage</span>
              </CardTitle>
              <CardDescription className="text-sm">Traffic distribution across all platforms</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="glass border-white/30 dark:border-slate-700/50 bg-transparent hover:bg-white/10"
            >
              <Calendar className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6 pt-0">
          <div className="glass rounded-xl p-4 mb-6">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                  onMouseEnter={(data) => setHoveredDevice(data.name)}
                  onMouseLeave={() => setHoveredDevice(null)}
                >
                  {deviceData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      stroke={hoveredDevice === entry.name ? "#fff" : "none"}
                      strokeWidth={hoveredDevice === entry.name ? 3 : 0}
                      style={{
                        filter:
                          hoveredDevice === entry.name
                            ? "brightness(1.2) drop-shadow(0 0 10px rgba(102, 126, 234, 0.5))"
                            : "none",
                        transform: hoveredDevice === entry.name ? "scale(1.05)" : "scale(1)",
                        transformOrigin: "center",
                        transition: "all 0.3s ease-in-out",
                      }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<DeviceTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Device Statistics */}
          <div className="space-y-3">
            {deviceData.map((device, index) => (
              <div
                key={device.name}
                className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                  hoveredDevice === device.name
                    ? "glass border border-white/30 dark:border-slate-700/50 scale-105 shadow-lg"
                    : "hover:bg-white/5 hover:scale-102"
                }`}
                onMouseEnter={() => setHoveredDevice(device.name)}
                onMouseLeave={() => setHoveredDevice(null)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: device.color }} />
                    {hoveredDevice === device.name && (
                      <div
                        className="absolute inset-0 w-4 h-4 rounded-full animate-ping"
                        style={{ backgroundColor: device.color, opacity: 0.4 }}
                      />
                    )}
                  </div>
                  <device.icon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-semibold text-sm">{device.name}</p>
                    <p className="text-xs text-muted-foreground">{device.users.toLocaleString()} users</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gradient">{device.value}%</p>
                  <Badge
                    variant={device.trend.startsWith("+") ? "default" : "destructive"}
                    className={`text-xs ${device.trend.startsWith("+") ? "gradient-success text-white" : ""}`}
                  >
                    {device.trend}
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          {/* Total Summary */}
          <div className="mt-6 pt-4 border-t border-white/10 dark:border-slate-700/30">
            <div className="glass p-4 rounded-xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-medium text-muted-foreground">Total Active Users</span>
                </div>
                <span className="text-xl font-bold text-gradient">
                  {deviceData.reduce((acc, device) => acc + device.users, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
