"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, ArrowUpDown, Filter } from "lucide-react"

interface Campaign {
  id: string
  name: string
  status: "active" | "paused" | "completed"
  clicks: number
  impressions: number
  ctr: number
  cost: number
  conversions: number
}

const campaignData: Campaign[] = [
  {
    id: "1",
    name: "Summer Sale Campaign",
    status: "active",
    clicks: 1234,
    impressions: 45678,
    ctr: 2.7,
    cost: 567.89,
    conversions: 89,
  },
  {
    id: "2",
    name: "Brand Awareness Q3",
    status: "active",
    clicks: 2345,
    impressions: 67890,
    ctr: 3.5,
    cost: 789.12,
    conversions: 156,
  },
  {
    id: "3",
    name: "Product Launch",
    status: "completed",
    clicks: 3456,
    impressions: 89012,
    ctr: 3.9,
    cost: 1234.56,
    conversions: 234,
  },
  {
    id: "4",
    name: "Holiday Special",
    status: "paused",
    clicks: 4567,
    impressions: 12345,
    ctr: 37.0,
    cost: 345.67,
    conversions: 67,
  },
  {
    id: "5",
    name: "Retargeting Campaign",
    status: "active",
    clicks: 5678,
    impressions: 23456,
    ctr: 24.2,
    cost: 456.78,
    conversions: 123,
  },
  {
    id: "6",
    name: "Mobile App Promotion",
    status: "active",
    clicks: 6789,
    impressions: 34567,
    ctr: 19.6,
    cost: 678.9,
    conversions: 189,
  },
  {
    id: "7",
    name: "Email Newsletter",
    status: "completed",
    clicks: 7890,
    impressions: 45678,
    ctr: 17.3,
    cost: 890.12,
    conversions: 267,
  },
  {
    id: "8",
    name: "Social Media Boost",
    status: "active",
    clicks: 8901,
    impressions: 56789,
    ctr: 15.7,
    cost: 123.45,
    conversions: 345,
  },
]

type SortField = keyof Campaign
type SortDirection = "asc" | "desc"

export function DataTableSection() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortField, setSortField] = useState<SortField>("name")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const itemsPerPage = 5

  const filteredAndSortedData = useMemo(() => {
    const filtered = campaignData.filter((campaign) => {
      const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || campaign.status === statusFilter
      return matchesSearch && matchesStatus
    })

    filtered.sort((a, b) => {
      const aValue = a[sortField]
      const bValue = b[sortField]

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue
      }

      return 0
    })

    return filtered
  }, [searchTerm, statusFilter, sortField, sortDirection])

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredAndSortedData, currentPage])

  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getStatusBadge = (status: Campaign["status"]) => {
    const variants = {
      active: { variant: "default" as const, className: "gradient-success text-white" },
      paused: {
        variant: "secondary" as const,
        className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      },
      completed: {
        variant: "outline" as const,
        className: "border-green-200 text-green-700 dark:border-green-800 dark:text-green-300",
      },
    }

    const config = variants[status]
    return (
      <Badge variant={config.variant} className={config.className}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  return (
    <Card className="glass-card hover-lift border-0 animate-slide-up">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl sm:text-2xl font-bold text-gradient">Campaign Performance</CardTitle>
        <CardDescription className="text-sm sm:text-base">
          Detailed view of all marketing campaigns with advanced filtering and sorting capabilities
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
          <div className="relative flex-1">
            <Input
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass border-white/30 dark:border-slate-700/50 focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px] glass border-white/30 dark:border-slate-700/50">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="glass">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/20 dark:border-slate-700/50 hover:bg-white/5">
                  <TableHead className="font-semibold">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("name")}
                      className="h-auto p-0 font-semibold hover:bg-transparent hover:text-primary transition-colors"
                    >
                      Campaign Name
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="text-right font-semibold hidden sm:table-cell">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("clicks")}
                      className="h-auto p-0 font-semibold hover:bg-transparent hover:text-primary transition-colors"
                    >
                      Clicks
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right font-semibold hidden md:table-cell">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("impressions")}
                      className="h-auto p-0 font-semibold hover:bg-transparent hover:text-primary transition-colors"
                    >
                      Impressions
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right font-semibold hidden lg:table-cell">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("ctr")}
                      className="h-auto p-0 font-semibold hover:bg-transparent hover:text-primary transition-colors"
                    >
                      CTR %
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right font-semibold">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("cost")}
                      className="h-auto p-0 font-semibold hover:bg-transparent hover:text-primary transition-colors"
                    >
                      Cost
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-right font-semibold hidden sm:table-cell">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("conversions")}
                      className="h-auto p-0 font-semibold hover:bg-transparent hover:text-primary transition-colors"
                    >
                      Conversions
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((campaign, index) => (
                  <TableRow
                    key={campaign.id}
                    className="border-white/10 dark:border-slate-700/30 hover:bg-white/5 dark:hover:bg-slate-800/50 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <TableCell className="font-medium">
                      <div className="max-w-[200px] truncate">{campaign.name}</div>
                    </TableCell>
                    <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                    <TableCell className="text-right hidden sm:table-cell font-mono">
                      {campaign.clicks.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right hidden md:table-cell font-mono">
                      {campaign.impressions.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right hidden lg:table-cell font-mono">{campaign.ctr}%</TableCell>
                    <TableCell className="text-right font-mono font-semibold">${campaign.cost.toFixed(2)}</TableCell>
                    <TableCell className="text-right hidden sm:table-cell font-mono">{campaign.conversions}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0 sm:space-x-2 pt-6">
          <div className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredAndSortedData.length)} of {filteredAndSortedData.length}{" "}
            results
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="glass border-white/30 dark:border-slate-700/50 hover:bg-white/50 dark:hover:bg-slate-800/50"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Previous</span>
            </Button>
            <div className="text-sm font-medium px-3 py-1 rounded-lg glass">
              {currentPage} of {totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="glass border-white/30 dark:border-slate-700/50 hover:bg-white/50 dark:hover:bg-slate-800/50"
            >
              <span className="hidden sm:inline mr-1">Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
