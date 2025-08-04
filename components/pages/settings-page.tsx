"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, User, Shield, Palette, Database } from "lucide-react"

export function SettingsPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient flex items-center space-x-3">
          <Settings className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <span>Settings & Configuration</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
          Customize your dashboard experience, manage account settings, and configure integrations.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card hover-lift border-0 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-primary" />
              <span>Profile Settings</span>
            </CardTitle>
            <CardDescription>Manage your account and profile information</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Profile management coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Security</span>
            </CardTitle>
            <CardDescription>Security settings and permissions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Security settings coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="h-5 w-5 text-primary" />
              <span>Appearance</span>
            </CardTitle>
            <CardDescription>Customize dashboard theme and layout</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Theme customization coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "600ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-primary" />
              <span>Data Sources</span>
            </CardTitle>
            <CardDescription>Manage data connections and integrations</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Integration settings coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
