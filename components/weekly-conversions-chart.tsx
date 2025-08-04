"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { TrendingUp, RefreshCw, Target, Award, Activity } from "lucide-react"

const initialBarChartData = [
  { name: "Mon", conversions: 120, target: 150, previous: 110 },
  { name: "Tue", conversions: 190, target: 180, previous: 165 },
  { name: "Wed", conversions: 300, target: 250, previous: 280 },
  { name: "Thu", conversions: 500, target: 400, previous: 420 },
  { name: "Fri", conversions: 200, target: 300, previous: 180 },
  { name: "Sat", conversions: 300, target: 280, previous: 290 },
  { name: "Sun", conversions: 200, target: 200, previous: 185 },
]

export function WeeklyConversionsChart() {
  const [barData, setBarData] = useState(initialBarChartData)
  const [selectedWeek, setSelectedWeek] = useState("current")
  const [hoveredBar, setHoveredBar] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const refreshData = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setBarData((prev) =>
      prev.map((item) => ({
        ...item,
        conversions: Math.floor(Math.random() * 400) + 100,
      })),
    )
    setIsLoading(false)
  }

  const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="glass-card p-4 border-0 shadow-2xl rounded-xl">
          <p className="font-semibold text-foreground mb-3 text-center">{label}</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Conversions:</span>
              <span className="font-bold text-gradient">{data.conversions}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Target:</span>
              <span className="font-bold text-gradient">{data.target}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Previous Week:</span>
              <span className="font-bold text-gradient">{data.previous}</span>
            </div>
            <div className="pt-2 border-t border-white/10 text-center">
              <Badge
                variant={data.conversions >= data.target ? "default" : "destructive"}
                className={data.conversions >= data.target ? "gradient-success text-white" : ""}
              >
                {data.conversions >= data.target ? "🎯 Target Met" : "📈 Below Target"}
              </Badge>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  const getBarColor = (day: string, value: number, target: number) => {
    if (hoveredBar === day) return "#f093fb"
    return value >= target ? "#667eea" : "#764ba2"
  }

  const totalConversions = barData.reduce((acc, item) => acc + item.conversions, 0)
  const totalTarget = barData.reduce((acc, item) => acc + item.target, 0)
  const performancePercentage = ((totalConversions / totalTarget) * 100).toFixed(1)
  const targetsMetCount = barData.filter((item) => item.conversions >= item.target).length

  return (
    <Card
      className="glass-card hover-lift col-span-1 lg:col-span-3 border-0 animate-slide-up overflow-hidden"
      style={{ animationDelay: "400ms" }}
    >
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/5 to-transparent rounded-full -translate-y-20 translate-x-20" />

      <CardHeader className="pb-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
          <div className="space-y-2">
            <CardTitle className="text-2xl lg:text-3xl font-bold text-gradient flex items-center space-x-2">
              <Activity className="h-6 w-6 text-primary" />
              <span>Weekly Conversions</span>
            </CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              Daily conversion performance with intelligent target tracking and insights
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select value={selectedWeek} onValueChange={setSelectedWeek}>
              <SelectTrigger className="w-[140px] glass border-white/30 dark:border-slate-700/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass">
                <SelectItem value="current">This Week</SelectItem>
                <SelectItem value="previous">Last Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={refreshData}
              disabled={isLoading}
              className="glass border-white/30 dark:border-slate-700/50 bg-transparent hover:bg-white/10"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>

        {/* Performance Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="glass p-4 rounded-xl hover-lift">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Conversions</p>
                <p className="text-2xl font-bold text-gradient">{totalConversions}</p>
              </div>
              <div className="p-2 rounded-lg gradient-primary">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <div className="glass p-4 rounded-xl hover-lift">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Weekly Target</p>
                <p className="text-2xl font-bold text-gradient">{totalTarget}</p>
              </div>
              <div className="p-2 rounded-lg gradient-secondary">
                <Target className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <div className="glass p-4 rounded-xl hover-lift">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Performance</p>
                <p className="text-2xl font-bold text-gradient">{performancePercentage}%</p>
              </div>
              <Badge
                className={
                  Number.parseFloat(performancePercentage) >= 100
                    ? "gradient-success text-white"
                    : Number.parseFloat(performancePercentage) >= 80
                      ? "gradient-warning text-white"
                      : "bg-red-500 text-white"
                }
              >
                {Number.parseFloat(performancePercentage) >= 100
                  ? "Excellent"
                  : Number.parseFloat(performancePercentage) >= 80
                    ? "Good"
                    : "Needs Work"}
              </Badge>
            </div>
          </div>

          <div className="glass p-4 rounded-xl hover-lift">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Targets Met</p>
                <p className="text-2xl font-bold text-gradient">{targetsMetCount}/7</p>
              </div>
              <div className="p-2 rounded-lg gradient-success">
                <Award className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-0">
        <div className="glass rounded-xl p-6 mb-6">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="successGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={1} />
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0.8} />
                </linearGradient>
                <linearGradient id="warningGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#764ba2" stopOpacity={1} />
                  <stop offset="95%" stopColor="#764ba2" stopOpacity={0.8} />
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
              <Tooltip content={<CustomBarTooltip />} />
              <Bar
                dataKey="conversions"
                radius={[8, 8, 0, 0]}
                maxBarSize={60}
                onMouseEnter={(data) => setHoveredBar(data.name)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {barData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getBarColor(entry.name, entry.conversions, entry.target)}
                    style={{
                      filter:
                        hoveredBar === entry.name
                          ? "brightness(1.2) drop-shadow(0 4px 8px rgba(102, 126, 234, 0.3))"
                          : "none",
                      transition: "all 0.3s ease-in-out",
                    }}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Daily Performance Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {barData.map((day, index) => (
            <div
              key={day.name}
              className={`p-4 rounded-xl text-center transition-all duration-300 cursor-pointer ${
                hoveredBar === day.name
                  ? "glass border border-white/30 dark:border-slate-700/50 scale-105 shadow-lg"
                  : "hover:bg-white/5 hover:scale-102"
              }`}
              onMouseEnter={() => setHoveredBar(day.name)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <p className="text-xs text-muted-foreground font-medium mb-1">{day.name}</p>
              <p className="text-lg font-bold text-gradient mb-2">{day.conversions}</p>
              <div className="flex items-center justify-center space-x-1">
                <div
                  className={`w-2 h-2 rounded-full ${
                    day.conversions >= day.target ? "bg-emerald-500" : "bg-yellow-500"
                  }`}
                />
                <span className="text-xs text-muted-foreground">
                  {((day.conversions / day.target) * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
