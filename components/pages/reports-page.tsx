"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Download, Calendar, BarChart } from "lucide-react"

export function ReportsPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient flex items-center space-x-3">
          <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <span>Reports & Analytics</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
          Generate comprehensive reports and export your data for deeper analysis and stakeholder presentations.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card hover-lift border-0 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Download className="h-5 w-5 text-primary" />
              <span>Export Data</span>
            </CardTitle>
            <CardDescription>Download reports in various formats</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Data export features coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Scheduled Reports</span>
            </CardTitle>
            <CardDescription>Automated report generation</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Scheduled reporting coming soon...</p>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift border-0 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart className="h-5 w-5 text-primary" />
              <span>Custom Reports</span>
            </CardTitle>
            <CardDescription>Build custom analytics reports</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Custom report builder coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
