"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Target, Zap, BarChart } from "lucide-react"

export function CampaignsPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient flex items-center space-x-3">
          <TrendingUp className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <span>Campaign Management</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
          Create, manage, and optimize your marketing campaigns with advanced targeting and performance tracking.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card hover-lift border-0 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-primary" />
              <span>Active Campaigns</span>
            </CardTitle>
            <CardDescription>Manage your running campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Campaign management features coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>Targeting</span>
            </CardTitle>
            <CardDescription>Advanced audience targeting options</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Targeting features coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart className="h-5 w-5 text-primary" />
              <span>Performance</span>
            </CardTitle>
            <CardDescription>Campaign performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Performance tracking coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
