"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const lineChartData = [
  { name: "Jan", revenue: 4000, users: 2400 },
  { name: "Feb", revenue: 3000, users: 1398 },
  { name: "Mar", revenue: 2000, users: 9800 },
  { name: "Apr", revenue: 2780, users: 3908 },
  { name: "May", revenue: 1890, users: 4800 },
  { name: "Jun", revenue: 2390, users: 3800 },
  { name: "Jul", revenue: 3490, users: 4300 },
]

const barChartData = [
  { name: "Mon", conversions: 120 },
  { name: "Tue", conversions: 190 },
  { name: "Wed", conversions: 300 },
  { name: "Thu", conversions: 500 },
  { name: "Fri", conversions: 200 },
  { name: "Sat", conversions: 300 },
  { name: "Sun", conversions: 200 },
]

const pieChartData = [
  { name: "Desktop", value: 400, color: "#667eea" },
  { name: "Mobile", value: 300, color: "#764ba2" },
  { name: "Tablet", value: 200, color: "#f093fb" },
  { name: "Other", value: 100, color: "#4facfe" },
]

export function ChartsSection() {
  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-3">
      <Card className="glass-card hover-lift col-span-1 lg:col-span-2 border-0 animate-slide-up">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl sm:text-2xl font-bold text-gradient">Revenue & Users Trend</CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Monthly revenue and user growth over the last 7 months
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineChartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
              <XAxis dataKey="name" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(10px)",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#667eea"
                strokeWidth={3}
                dot={{ fill: "#667eea", strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: "#667eea", strokeWidth: 2, fill: "#fff" }}
                fill="url(#revenueGradient)"
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#764ba2"
                strokeWidth={3}
                dot={{ fill: "#764ba2", strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: "#764ba2", strokeWidth: 2, fill: "#fff" }}
                fill="url(#usersGradient)"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl font-bold text-gradient">Device Usage</CardTitle>
          <CardDescription className="text-sm">Traffic distribution by device type</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <defs>
                {pieChartData.map((entry, index) => (
                  <linearGradient key={index} id={`gradient-${index}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={entry.color} stopOpacity={1} />
                    <stop offset="100%" stopColor={entry.color} stopOpacity={0.6} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(10px)",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card
        className="glass-card hover-lift col-span-1 lg:col-span-3 border-0 animate-slide-up"
        style={{ animationDelay: "400ms" }}
      >
        <CardHeader className="pb-4">
          <CardTitle className="text-xl sm:text-2xl font-bold text-gradient">Weekly Conversions</CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Daily conversion rates for the current week
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={1} />
                  <stop offset="95%" stopColor="#764ba2" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
              <XAxis dataKey="name" stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="currentColor" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(10px)",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar dataKey="conversions" fill="url(#barGradient)" radius={[8, 8, 0, 0]} maxBarSize={60} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
