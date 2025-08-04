"use client"

import React from "react"
import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ThemeProvider } from "@/components/theme-provider"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState("Overview")

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
        <Sidebar
          open={sidebarOpen}
          onOpenChange={setSidebarOpen}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <div className="lg:pl-72 transition-all duration-300">
          <Header onMenuClick={() => setSidebarOpen(true)} currentPage={currentPage} />
          <main className="py-4 sm:py-6 lg:py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
              {React.cloneElement(children as React.ReactElement, { currentPage })}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}
