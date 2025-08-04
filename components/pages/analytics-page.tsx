"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, Users, Target } from "lucide-react"

export function AnalyticsPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient flex items-center space-x-3">
          <BarChart3 className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <span>Advanced Analytics</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
          Deep dive into your marketing performance with advanced analytics, custom reports, and predictive insights.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card hover-lift border-0 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Performance Metrics</span>
            </CardTitle>
            <CardDescription>Detailed performance analysis and trends</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Advanced performance tracking coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <span>User Behavior</span>
            </CardTitle>
            <CardDescription>User journey and behavior analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">User behavior insights coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>Goal Tracking</span>
            </CardTitle>
            <CardDescription>Track and analyze your marketing goals</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Goal tracking features coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
