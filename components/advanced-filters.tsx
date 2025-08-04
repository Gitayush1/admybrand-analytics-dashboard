"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarIcon,
  Filter,
  X,
  RefreshCw,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface AdvancedFiltersProps {
  onFiltersChange?: (filters: FilterState) => void;
}

interface FilterState {
  dateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  metrics: string[];
  status: string[];
  minValue: string;
  maxValue: string;
  searchTerm: string;
}

export function AdvancedFilters({ onFiltersChange }: AdvancedFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    dateRange: {
      from: undefined,
      to: undefined,
    },
    metrics: [],
    status: [],
    minValue: "",
    maxValue: "",
    searchTerm: "",
  });

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFiltersChange?.(updatedFilters);
  };

  const clearFilters = () => {
    const clearedFilters: FilterState = {
      dateRange: { from: undefined, to: undefined },
      metrics: [],
      status: [],
      minValue: "",
      maxValue: "",
      searchTerm: "",
    };
    setFilters(clearedFilters);
    onFiltersChange?.(clearedFilters);
  };

  const toggleMetric = (metric: string) => {
    const newMetrics = filters.metrics.includes(metric)
      ? filters.metrics.filter((m) => m !== metric)
      : [...filters.metrics, metric];
    updateFilters({ metrics: newMetrics });
  };

  const toggleStatus = (status: string) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter((s) => s !== status)
      : [...filters.status, status];
    updateFilters({ status: newStatus });
  };

  const activeFiltersCount = [
    filters.dateRange.from || filters.dateRange.to,
    filters.metrics.length > 0,
    filters.status.length > 0,
    filters.minValue || filters.maxValue,
    filters.searchTerm,
  ].filter(Boolean).length;

  return (
    <Card className="glass-card hover-lift border-0 animate-slide-up">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-gradient flex items-center space-x-2">
              <Filter className="h-5 w-5 text-primary" />
              <span>Advanced Filters</span>
            </CardTitle>
            <CardDescription>
              Refine your data with advanced filtering options and date ranges
            </CardDescription>
          </div>
          {activeFiltersCount > 0 && (
            <Badge className="gradient-primary text-white">
              {activeFiltersCount} active
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Date Range Filter */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Date Range</h4>
          <div className="flex flex-col sm:flex-row gap-3">
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal glass border-white/30 dark:border-slate-700/50",
                    !filters.dateRange.from && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange.from ? (
                    format(filters.dateRange.from, "PPP")
                  ) : (
                    <span>Pick a start date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 glass" align="start">
                <Calendar
                  mode="single"
                  selected={filters.dateRange.from}
                  onSelect={(date) => {
                    updateFilters({
                      dateRange: { ...filters.dateRange, from: date },
                    });
                    setIsCalendarOpen(false);
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal glass border-white/30 dark:border-slate-700/50",
                    !filters.dateRange.to && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange.to ? (
                    format(filters.dateRange.to, "PPP")
                  ) : (
                    <span>Pick an end date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 glass" align="start">
                <Calendar
                  mode="single"
                  selected={filters.dateRange.to}
                  onSelect={(date) =>
                    updateFilters({
                      dateRange: { ...filters.dateRange, to: date },
                    })
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Metrics Filter */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Metrics</h4>
          <div className="flex flex-wrap gap-2">
            {[
              { key: "revenue", label: "Revenue", icon: DollarSign },
              { key: "users", label: "Users", icon: Users },
              { key: "conversions", label: "Conversions", icon: TrendingUp },
            ].map((metric) => (
              <Button
                key={metric.key}
                variant={
                  filters.metrics.includes(metric.key) ? "default" : "outline"
                }
                size="sm"
                onClick={() => toggleMetric(metric.key)}
                className={
                  filters.metrics.includes(metric.key)
                    ? "gradient-primary text-white"
                    : "glass border-white/30 dark:border-slate-700/50 hover:bg-white/10"
                }
              >
                <metric.icon className="h-3 w-3 mr-1" />
                {metric.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Status</h4>
          <div className="flex flex-wrap gap-2">
            {["active", "paused", "completed"].map((status) => (
              <Button
                key={status}
                variant={
                  filters.status.includes(status) ? "default" : "outline"
                }
                size="sm"
                onClick={() => toggleStatus(status)}
                className={
                  filters.status.includes(status)
                    ? "gradient-secondary text-white"
                    : "glass border-white/30 dark:border-slate-700/50 hover:bg-white/10"
                }
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Value Range Filter */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Value Range</h4>
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="Min value"
              value={filters.minValue}
              onChange={(e) => updateFilters({ minValue: e.target.value })}
              className="glass border-white/30 dark:border-slate-700/50"
            />
            <Input
              placeholder="Max value"
              value={filters.maxValue}
              onChange={(e) => updateFilters({ maxValue: e.target.value })}
              className="glass border-white/30 dark:border-slate-700/50"
            />
          </div>
        </div>

        {/* Search Filter */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Search</h4>
          <Input
            placeholder="Search campaigns, keywords..."
            value={filters.searchTerm}
            onChange={(e) => updateFilters({ searchTerm: e.target.value })}
            className="glass border-white/30 dark:border-slate-700/50"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10 dark:border-slate-700/30">
          <Button
            onClick={clearFilters}
            variant="outline"
            className="glass border-white/30 dark:border-slate-700/50 hover:bg-white/10"
          >
            <X className="h-4 w-4 mr-2" />
            Clear All
          </Button>
          <Button
            onClick={() => onFiltersChange?.(filters)}
            className="gradient-primary text-white"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Apply Filters
          </Button>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="pt-4 border-t border-white/10 dark:border-slate-700/30">
            <h4 className="font-semibold text-sm mb-3">Active Filters</h4>
            <div className="flex flex-wrap gap-2">
              {filters.dateRange.from && (
                <Badge
                  variant="outline"
                  className="glass border-white/30 dark:border-slate-700/50"
                >
                  From: {format(filters.dateRange.from, "MMM dd")}
                </Badge>
              )}
              {filters.dateRange.to && (
                <Badge
                  variant="outline"
                  className="glass border-white/30 dark:border-slate-700/50"
                >
                  To: {format(filters.dateRange.to, "MMM dd")}
                </Badge>
              )}
              {filters.metrics.map((metric) => (
                <Badge
                  key={metric}
                  variant="outline"
                  className="glass border-white/30 dark:border-slate-700/50"
                >
                  {metric}
                </Badge>
              ))}
              {filters.status.map((status) => (
                <Badge
                  key={status}
                  variant="outline"
                  className="glass border-white/30 dark:border-slate-700/50"
                >
                  {status}
                </Badge>
              ))}
              {filters.minValue && (
                <Badge
                  variant="outline"
                  className="glass border-white/30 dark:border-slate-700/50"
                >
                  Min: {filters.minValue}
                </Badge>
              )}
              {filters.maxValue && (
                <Badge
                  variant="outline"
                  className="glass border-white/30 dark:border-slate-700/50"
                >
                  Max: {filters.maxValue}
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
