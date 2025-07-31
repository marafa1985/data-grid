"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Eye } from "lucide-react"

interface ShowHideDropdownProps {
  showAllRows: boolean
  showAllGroups: boolean
  showAllColumns: boolean
  showAllFilters: boolean
  compactMode: boolean
  showRowNumbers: boolean
  showSummaryRow: boolean
  hasGroups: boolean
  onToggleAllRows: () => void
  onToggleAllGroups: () => void
  onToggleAllColumns: () => void
  onToggleAllFilters: () => void
  onToggleCompactMode: () => void
  onToggleRowNumbers: () => void
  onToggleSummaryRow: () => void
}

export function ShowHideDropdown({
  showAllRows,
  showAllGroups,
  showAllColumns,
  showAllFilters,
  compactMode,
  showRowNumbers,
  showSummaryRow,
  hasGroups,
  onToggleAllRows,
  onToggleAllGroups,
  onToggleAllColumns,
  onToggleAllFilters,
  onToggleCompactMode,
  onToggleRowNumbers,
  onToggleSummaryRow,
}: ShowHideDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4 mr-2" />
          Show/Hide
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="p-2 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">All Rows</span>
            <Button
              variant={showAllRows ? "default" : "outline"}
              size="sm"
              onClick={onToggleAllRows}
              className="h-6 px-2"
            >
              {showAllRows ? "Hide" : "Show"}
            </Button>
          </div>

          {hasGroups && (
            <div className="flex items-center justify-between">
              <span className="text-sm">All Groups</span>
              <Button
                variant={showAllGroups ? "default" : "outline"}
                size="sm"
                onClick={onToggleAllGroups}
                className="h-6 px-2"
              >
                {showAllGroups ? "Collapse" : "Expand"}
              </Button>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm">All Columns</span>
            <Button
              variant={showAllColumns ? "default" : "outline"}
              size="sm"
              onClick={onToggleAllColumns}
              className="h-6 px-2"
            >
              {showAllColumns ? "Hide" : "Show"}
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">All Filters</span>
            <Button
              variant={showAllFilters ? "default" : "outline"}
              size="sm"
              onClick={onToggleAllFilters}
              className="h-6 px-2"
            >
              {showAllFilters ? "Clear" : "Restore"}
            </Button>
          </div>

          <DropdownMenuSeparator />

          <div className="flex items-center justify-between">
            <span className="text-sm">Compact Mode</span>
            <Button
              variant={compactMode ? "default" : "outline"}
              size="sm"
              onClick={onToggleCompactMode}
              className="h-6 px-2"
            >
              {compactMode ? "Off" : "On"}
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Row Numbers</span>
            <Button
              variant={showRowNumbers ? "default" : "outline"}
              size="sm"
              onClick={onToggleRowNumbers}
              className="h-6 px-2"
            >
              {showRowNumbers ? "Hide" : "Show"}
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Summary Row</span>
            <Button
              variant={showSummaryRow ? "default" : "outline"}
              size="sm"
              onClick={onToggleSummaryRow}
              className="h-6 px-2"
            >
              {showSummaryRow ? "Hide" : "Show"}
            </Button>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
