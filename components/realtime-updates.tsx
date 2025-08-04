"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wifi, WifiOff, Activity } from "lucide-react"

export function RealtimeUpdates() {
  const [isConnected, setIsConnected] = useState(true)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
      setIsConnected(Math.random() > 0.1)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="glass-card border-dashed border-2 border-primary/20 hover-lift animate-slide-up">
      <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="relative">
            {isConnected ? <Wifi className="h-5 w-5 text-emerald-500" /> : <WifiOff className="h-5 w-5 text-red-500" />}
            {isConnected && (
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 rounded-full animate-ping" />
            )}
          </div>
          <div>
            <span className="text-sm font-semibold">
              {isConnected ? "Real-time Updates Active" : "Connection Lost"}
            </span>
            <div className="flex items-center space-x-2 mt-1">
              <Activity className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Last update: {lastUpdate.toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Badge
            variant={isConnected ? "default" : "destructive"}
            className={isConnected ? "gradient-success text-white animate-pulse" : ""}
          >
            {isConnected ? "Live" : "Offline"}
          </Badge>
          <div className="h-2 w-2 rounded-full bg-current opacity-50 animate-pulse" />
        </div>
      </CardContent>
    </Card>
  )
}
