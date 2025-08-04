"use client";

import { MetricsCards } from "@/components/metrics-cards";
import { EnhancedChartsSection } from "@/components/enhanced-charts-section";
import { WeeklyConversionsChart } from "@/components/weekly-conversions-chart";
import { DataTableSection } from "@/components/data-table-section";
import { RealtimeUpdates } from "@/components/realtime-updates";
import { ExportFunctionality } from "@/components/export-functionality";
import { AdvancedFilters } from "@/components/advanced-filters";
import { AnalyticsPage } from "@/components/pages/analytics-page";
import { CampaignsPage } from "@/components/pages/campaigns-page";
import { AudiencePage } from "@/components/pages/audience-page";
import { ReportsPage } from "@/components/pages/reports-page";
import { CalendarPage } from "@/components/pages/calendar-page";
import { SettingsPage } from "@/components/pages/settings-page";

interface DashboardContentProps {
  currentPage?: string;
}

export function DashboardContent({
  currentPage = "Overview",
}: DashboardContentProps) {
  const renderPageContent = () => {
    switch (currentPage) {
      case "Analytics":
        return <AnalyticsPage />;
      case "Campaigns":
        return <CampaignsPage />;
      case "Audience":
        return <AudiencePage />;
      case "Reports":
        return <ReportsPage />;
      case "Calendar":
        return <CalendarPage />;
      case "Settings":
        return <SettingsPage />;
      default:
        return (
          <div className="space-y-6 sm:space-y-8">
            <div className="flex flex-col space-y-3 sm:space-y-4 animate-slide-up">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient">
                Analytics Overview
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg max-w-3xl">
                Welcome to ADmyBRAND Insights - Your comprehensive digital
                marketing analytics hub with real-time data visualization and
                advanced reporting capabilities.
              </p>
            </div>

            <RealtimeUpdates />
            <MetricsCards />
            <EnhancedChartsSection />
            <WeeklyConversionsChart />
            <DataTableSection />

            {/* Bonus Features */}
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
              <ExportFunctionality
                data={[
                  {
                    campaign: "Summer Sale",
                    revenue: 1234.56,
                    conversions: 89,
                  },
                  {
                    campaign: "Brand Awareness",
                    revenue: 2345.67,
                    conversions: 156,
                  },
                  {
                    campaign: "Product Launch",
                    revenue: 3456.78,
                    conversions: 234,
                  },
                ]}
                filename="admybrand-campaigns"
              />
              <AdvancedFilters />
            </div>
          </div>
        );
    }
  };

  return renderPageContent();
}
