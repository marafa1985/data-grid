"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, ChevronDown } from "lucide-react"

interface GroupRowProps {
  groupKey: string
  groupValue: string
  itemCount: number
  level: number
  isExpanded: boolean
  onToggle: () => void
  children?: React.ReactNode
  columnSpan: number
  summaryData?: {
    totalSalary?: number
    avgSalary?: number
    activeCount?: number
  }
}

export function GroupRow({
  groupKey,
  groupValue,
  itemCount,
  level,
  isExpanded,
  onToggle,
  children,
  columnSpan,
  summaryData,
}: GroupRowProps) {
  const indentLevel = level * 20

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(value)
  }

  return (
    <>
      <tr className={`bg-muted/30 hover:bg-muted/50 transition-colors ${level > 0 ? "bg-muted/20" : ""}`}>
        <td colSpan={columnSpan} className="p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2" style={{ paddingLeft: indentLevel }}>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={onToggle}>
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>

              <span className="font-medium text-sm">
                {groupKey}: <span className="font-semibold">{groupValue}</span>
              </span>

              <Badge variant="secondary" className="text-xs">
                {itemCount} item{itemCount !== 1 ? "s" : ""}
              </Badge>
            </div>

            {/* Group Summary */}
            {summaryData && (
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {summaryData.totalSalary && <span>Total: {formatCurrency(summaryData.totalSalary)}</span>}
                {summaryData.avgSalary && <span>Avg: {formatCurrency(summaryData.avgSalary)}</span>}
                {summaryData.activeCount !== undefined && <span>Active: {summaryData.activeCount}</span>}
              </div>
            )}
          </div>
        </td>
      </tr>
      {isExpanded && children}
    </>
  )
}
