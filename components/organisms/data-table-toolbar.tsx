"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Settings, Eye } from "lucide-react"
import { SearchInput } from "@/components/molecules/search-input"
import { PageSizeSelector } from "@/components/molecules/page-size-selector"
import { ShowHideDropdown } from "@/components/molecules/show-hide-dropdown"

interface DataTableToolbarProps {
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
  pageSize: number
  onPageSizeChange: (value: number) => void
  selectedRowsCount: number
  allowExport: boolean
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
  onShowColumnPanel: () => void
  onShowFilterPanel: () => void
  onExport: () => void
}

export function DataTableToolbar({
  globalFilter,
  onGlobalFilterChange,
  pageSize,
  onPageSizeChange,
  selectedRowsCount,
  allowExport,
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
  onShowColumnPanel,
  onShowFilterPanel,
  onExport,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
      <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
        <SearchInput value={globalFilter} onChange={onGlobalFilterChange} placeholder="Search all columns..." />

        <PageSizeSelector
          value={pageSize}
          onChange={(value) => {
            onPageSizeChange(value)
          }}
        />
      </div>

      <div className="flex gap-2">
        <ShowHideDropdown
          showAllRows={showAllRows}
          showAllGroups={showAllGroups}
          showAllColumns={showAllColumns}
          showAllFilters={showAllFilters}
          compactMode={compactMode}
          showRowNumbers={showRowNumbers}
          showSummaryRow={showSummaryRow}
          hasGroups={hasGroups}
          onToggleAllRows={onToggleAllRows}
          onToggleAllGroups={onToggleAllGroups}
          onToggleAllColumns={onToggleAllColumns}
          onToggleAllFilters={onToggleAllFilters}
          onToggleCompactMode={onToggleCompactMode}
          onToggleRowNumbers={onToggleRowNumbers}
          onToggleSummaryRow={onToggleSummaryRow}
        />

        <Button variant="outline" size="sm" onClick={onShowColumnPanel}>
          <Eye className="h-4 w-4 mr-2" />
          Columns
        </Button>

        <Button variant="outline" size="sm" onClick={onShowFilterPanel}>
          <Settings className="h-4 w-4 mr-2" />
          Advanced Settings
        </Button>

        {allowExport && (
          <Button variant="outline" onClick={onExport}>
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        )}

        {selectedRowsCount > 0 && <Badge variant="secondary">{selectedRowsCount} selected</Badge>}
      </div>
    </div>
  )
}
