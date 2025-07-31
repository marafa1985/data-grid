"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Download, Upload, RotateCcw, RotateCw } from "lucide-react"

interface Column {
  key: string
  title: string
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect"
}

interface FilterSummaryPanelProps {
  filters: Record<string, any>
  columns: Column[]
  onClearFilter: (key: string) => void
  onClearAllFilters: () => void
  onExportFilters: () => void
  onImportFilters: () => void
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
  filterOperator: "AND" | "OR"
  onFilterOperatorChange: (operator: "AND" | "OR") => void
}

export function FilterSummaryPanel({
  filters,
  columns,
  onClearFilter,
  onClearAllFilters,
  onExportFilters,
  onImportFilters,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  filterOperator,
  onFilterOperatorChange,
}: FilterSummaryPanelProps) {
  const activeFilters = Object.entries(filters).filter(([_, value]) => value !== null && value !== undefined)

  if (activeFilters.length === 0) return null

  const formatFilterValue = (key: string, value: any) => {
    const column = columns.find((col) => col.key === key)
    if (!column) return String(value)

    switch (column.filterType) {
      case "dateRange":
        if (value.from && value.to) {
          return `${new Date(value.from).toLocaleDateString()} - ${new Date(value.to).toLocaleDateString()}`
        } else if (value.from) {
          return `From ${new Date(value.from).toLocaleDateString()}`
        } else if (value.to) {
          return `Until ${new Date(value.to).toLocaleDateString()}`
        }
        break
      case "numberRange":
        if (value.min !== undefined && value.max !== undefined) {
          return `$${value.min.toLocaleString()} - $${value.max.toLocaleString()}`
        } else if (value.min !== undefined) {
          return `≥ $${value.min.toLocaleString()}`
        } else if (value.max !== undefined) {
          return `≤ $${value.max.toLocaleString()}`
        }
        break
      case "multiSelect":
        return Array.isArray(value) ? `${value.length} selected` : String(value)
      default:
        return String(value)
    }
    return String(value)
  }

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Active Filters</CardTitle>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs">
              <span>Logic:</span>
              <Button
                variant={filterOperator === "AND" ? "default" : "outline"}
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => onFilterOperatorChange("AND")}
              >
                AND
              </Button>
              <Button
                variant={filterOperator === "OR" ? "default" : "outline"}
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => onFilterOperatorChange("OR")}
              >
                OR
              </Button>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={onUndo} disabled={!canUndo} title="Undo">
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onRedo} disabled={!canRedo} title="Redo">
                <RotateCw className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onExportFilters} title="Export Filters">
                <Download className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onImportFilters} title="Import Filters">
                <Upload className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onClearAllFilters} title="Clear All">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-2">
          {activeFilters.map(([key, value]) => {
            const column = columns.find((col) => col.key === key)
            return (
              <Badge key={key} variant="secondary" className="flex items-center gap-1">
                <span className="font-medium">{column?.title || key}:</span>
                <span>{formatFilterValue(key, value)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0 ml-1 hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => onClearFilter(key)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
