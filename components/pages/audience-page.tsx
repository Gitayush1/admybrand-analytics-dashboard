"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, Globe, Smartphone } from "lucide-react"

export function AudiencePage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient flex items-center space-x-3">
          <Users className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <span>Audience Insights</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
          Understand your audience better with detailed demographics, behavior patterns, and engagement metrics.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card hover-lift border-0 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserCheck className="h-5 w-5 text-primary" />
              <span>Demographics</span>
            </CardTitle>
            <CardDescription>Age, gender, and location insights</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Demographic analysis coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-primary" />
              <span>Geographic Data</span>
            </CardTitle>
            <CardDescription>Location-based audience insights</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Geographic insights coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5 text-primary" />
              <span>Device Preferences</span>
            </CardTitle>
            <CardDescription>Device and platform usage patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Device analytics coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
