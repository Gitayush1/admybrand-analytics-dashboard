"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Bell, Users } from "lucide-react"

export function CalendarPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient flex items-center space-x-3">
          <Calendar className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <span>Marketing Calendar</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
          Plan, schedule, and track your marketing activities with our comprehensive calendar management system.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card hover-lift border-0 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>Campaign Schedule</span>
            </CardTitle>
            <CardDescription>Schedule and manage campaign timelines</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Campaign scheduling coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-primary" />
              <span>Reminders</span>
            </CardTitle>
            <CardDescription>Set up automated reminders and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Reminder system coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <span>Team Collaboration</span>
            </CardTitle>
            <CardDescription>Collaborate with team members on schedules</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Team features coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
