"use client"

import { useState, useEffect } from "react"
import { 
  Menu, 
  Bell, 
  Search, 
  Download, 
  Sparkles, 
  FileText, 
  FileSpreadsheet, 
  Loader2, 
  CheckCircle, 
  AlertTriangle, 
  Info,
  X,
  ChevronDown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/use-toast"
import { exportToCSV, exportToPDF } from "@/lib/export-utils"

// Define notification type
type NotificationType = 'info' | 'success' | 'warning' | 'error';

interface Notification {
  id: number;
  title: string;
  description: string;
  type: NotificationType;
  time: string;
  read: boolean;
}

// Mock notifications data
const notifications: Notification[] = [
  {
    id: 1,
    title: 'New update available',
    description: 'Version 2.0 is now available with new features',
    type: 'info',
    time: '2 minutes ago',
    read: false
  },
  {
    id: 2,
    title: 'Completed: Data export',
    description: 'Your report has been successfully exported',
    type: 'success',
    time: '1 hour ago',
    read: false
  },
  {
    id: 3,
    title: 'Warning: Storage almost full',
    description: 'Your storage is 85% full. Consider upgrading your plan.',
    type: 'warning',
    time: '3 hours ago',
    read: true
  },
  {
    id: 4,
    title: 'New message',
    description: 'You have a new message from the support team',
    type: 'info',
    time: '5 hours ago',
    read: true
  }
];

interface HeaderProps {
  onMenuClick: () => void
  currentPage: string
  exportData?: any[]
  exportElementId?: string
}

export function Header({ onMenuClick, currentPage, exportData = [], exportElementId = 'dashboard-content' }: HeaderProps) {
  const [isExporting, setIsExporting] = useState<"pdf" | "csv" | null>(null)
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(
    notifications.filter(n => !n.read).length
  );
  // Client-side only time display component
  const ClientTime = () => {
    const [currentTime, setCurrentTime] = useState('');
    
    useEffect(() => {
      // Set initial time
      const updateTime = () => {
        setCurrentTime(
          new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          })
        );
      };
      
      updateTime();
      
      // Update time every second
      const timer = setInterval(updateTime, 1000);
      
      return () => clearInterval(timer);
    }, []);
    
    return <span className="text-xs text-muted-foreground">{currentTime}</span>;
  };

  const handleExport = async (format: "pdf" | "csv") => {
    try {
      setIsExporting(format)
      const filename = `admybrand-${currentPage.toLowerCase().replace(/\s+/g, '-')}`
      
      if (format === 'pdf') {
        await exportToPDF({
          elementId: exportElementId,
          filename,
        })
      } else {
        // For CSV, if no data is provided, we'll export an empty CSV with headers
        const dataToExport = exportData && exportData.length > 0 
          ? exportData 
          : [{}] // Empty object to create headers-only CSV
        
        exportToCSV({
          data: dataToExport,
          filename,
        })
      }
      
      toast({
        title: 'Export Successful',
        description: `${format.toUpperCase()} file has been downloaded.`,
        variant: 'default',
      })
    } catch (error) {
      console.error(`Error exporting ${format}:`, error)
      toast({
        title: 'Export Failed',
        description: error instanceof Error ? error.message : 'An error occurred while exporting',
        variant: 'destructive',
      })
    } finally {
      setIsExporting(null)
    }
  }

  // Mark all notifications as read
  const markAllAsRead = () => {
    setUnreadCount(0);
    // In a real app, you would update the notifications in your state/backend
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      read: true
    }));
    // In a real app, you would update the state with updatedNotifications
  };

  // Mark a single notification as read
  const markAsRead = (id: number) => {
    if (unreadCount > 0) {
      setUnreadCount(prev => Math.max(0, prev - 1));
      // In a real app, you would update the notification in your state/backend
      // Update the notification's read status in the local state
      const updatedNotifications = notifications.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      );
      // In a real app, you would update the state with updatedNotifications
    }
  };

  // Get notification icon based on type
  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'info':
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="sticky top-0 z-50 glass-card border-b border-white/20 dark:border-slate-700/50">
      <div className="flex h-16 sm:h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left side - Menu, search, and export */}
        <div className="flex items-center gap-x-3 sm:gap-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="lg:hidden hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all duration-200"
          >
            <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
          </Button>

          <div className="h-6 w-px bg-gradient-to-b from-transparent via-border to-transparent lg:hidden" />

          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={`Search ${currentPage.toLowerCase()}...`}
              className="pl-10 glass border-white/30 dark:border-slate-700/50 focus:ring-2 focus:ring-primary/20 transition-all duration-200 w-40 sm:w-48 md:w-64"
            />
          </div>

          {/* Export */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all duration-200"
                disabled={!!isExporting}
              >
                {isExporting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">Export</span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="glass border-white/30 dark:border-slate-700/50">
              <DropdownMenuItem 
                onClick={() => handleExport('pdf')}
                disabled={!!isExporting}
                className="flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                <span>Export as PDF</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleExport('csv')}
                disabled={!!isExporting}
                className="flex items-center gap-2"
              >
                <FileSpreadsheet className="h-4 w-4" />
                <span>Export as CSV</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        {/* Right side - Profile and notifications */}
        <div className="flex items-center gap-x-3 sm:gap-x-4">
          {/* Theme Toggle */}
          <div className="h-8 w-8 flex items-center justify-center">
            <ThemeToggle />
          </div>
          
          {/* Notifications */}
          <DropdownMenu open={showNotifications} onOpenChange={setShowNotifications}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all duration-200"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs gradient-primary text-white animate-pulse-glow">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="glass w-80 p-0 overflow-hidden border-white/30 dark:border-slate-700/50"
              sideOffset={8}
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h3 className="font-semibold text-sm">Notifications</h3>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-xs h-6 px-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        markAllAsRead();
                      }}
                    >
                      Mark all as read
                    </Button>
                  )}
                  <ClientTime />
                </div>
              </div>
              
              <ScrollArea className="max-h-[400px] overflow-y-auto">
                {notifications.length > 0 ? (
                  <div className="divide-y divide-white/5">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={cn(
                          "p-4 hover:bg-white/5 transition-colors cursor-pointer",
                          !notification.read && "bg-blue-50/10 dark:bg-blue-900/10"
                        )}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {getNotificationIcon(notification.type)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-medium">{notification.title}</h4>
                              <span className="text-xs text-muted-foreground">{notification.time}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {notification.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-muted-foreground text-sm">
                    No new notifications
                  </div>
                )}
              </ScrollArea>
              
              <div className="p-2 border-t border-white/10 text-center">
                <Button variant="ghost" size="sm" className="w-full text-xs">
                  View all notifications
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile Section */}
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full gradient-primary p-0.5">
              <div className="h-full w-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold text-gradient">Jim Harley</div>
              <div className="text-xs text-muted-foreground">Admin</div>
            </div>
          </div>

          <div className="h-6 w-px bg-gradient-to-b from-transparent via-border to-transparent hidden sm:block" />


        </div>
      </div>
    </div>
  )
}
