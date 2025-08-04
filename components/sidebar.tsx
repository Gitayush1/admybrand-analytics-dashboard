"use client"

import { Fragment } from "react"
import { Dialog, Transition } from "@headlessui/react"
import { X, BarChart3, Users, TrendingUp, Settings, Home, FileText, Calendar, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Overview", href: "/", icon: Home },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Campaigns", href: "/campaigns", icon: TrendingUp },
  { name: "Audience", href: "/audience", icon: Users },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "Settings", href: "/settings", icon: Settings },
]

interface SidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentPage: string
  onPageChange: (page: string) => void
}

export function Sidebar({ open, onOpenChange, currentPage, onPageChange }: SidebarProps) {
  const handleNavigation = (itemName: string) => {
    onPageChange(itemName)
    onOpenChange(false)
  }

  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={onOpenChange}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onOpenChange(false)}
                    className="text-white hover:text-white hover:bg-white/10 glass"
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                <div className="flex grow flex-col gap-y-5 overflow-y-auto glass-card px-6 pb-4">
                  <div className="flex h-16 shrink-0 items-center">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-xl gradient-primary p-0.5">
                        <div className="h-full w-full rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <div>
                        <span className="text-xl font-bold text-gradient">ADmyBRAND</span>
                        <div className="text-xs text-muted-foreground">Insights</div>
                      </div>
                    </div>
                  </div>
                  <nav className="flex flex-1 flex-col">
                    <ul role="list" className="flex flex-1 flex-col gap-y-7">
                      <li>
                        <ul role="list" className="-mx-2 space-y-2">
                          {navigation.map((item, index) => (
                            <li key={item.name}>
                              <button
                                onClick={() => handleNavigation(item.name)}
                                className={cn(
                                  currentPage === item.name
                                    ? "gradient-primary text-white shadow-lg shadow-primary/25"
                                    : "text-muted-foreground hover:text-foreground hover:bg-white/50 dark:hover:bg-slate-800/50",
                                  "group flex gap-x-3 rounded-xl p-3 text-sm leading-6 font-semibold transition-all duration-200 hover-lift relative overflow-hidden w-full text-left",
                                )}
                              >
                                <item.icon className="h-5 w-5 shrink-0" />
                                {item.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Static sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto glass-card border-r border-white/20 dark:border-slate-700/50 px-6 pb-4">
          <div className="flex h-16 shrink-0 items-center">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-xl gradient-primary p-0.5 animate-pulse-glow">
                <div className="h-full w-full rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div>
                <span className="text-xl font-bold text-gradient">ADmyBRAND</span>
                <div className="text-xs text-muted-foreground">Insights</div>
              </div>
            </div>
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-2">
                  {navigation.map((item, index) => (
                    <li key={item.name} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                      <button
                        onClick={() => handleNavigation(item.name)}
                        className={cn(
                          currentPage === item.name
                            ? "gradient-primary text-white shadow-lg shadow-primary/25"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/50 dark:hover:bg-slate-800/50",
                          "group flex gap-x-3 rounded-xl p-3 text-sm leading-6 font-semibold transition-all duration-200 hover-lift relative overflow-hidden w-full text-left",
                        )}
                      >
                        <item.icon className="h-5 w-5 shrink-0 relative z-10" />
                        <span className="relative z-10">{item.name}</span>
                        {currentPage === item.name && (
                          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-50" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
