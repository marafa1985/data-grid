"use client"

import type React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { EmptyState } from "@/components/molecules/empty-state"

interface Column {
  key: string
  title: string
  type?: "text" | "number" | "date" | "currency"
  render?: (row: any) => React.ReactNode
}

interface GroupedDataItem {
  type: "group" | "item"
  level: number
  groupKey?: string
  groupValue?: string
  itemCount?: number
  isExpanded?: boolean
  summaryData?: any
  data?: any
  groupPath?: string[]
}

interface DataTableBodyProps {
  showAllRows: boolean
  groupConfigs: any[]
  paginatedData: any[] | GroupedDataItem[]
  orderedVisibleColumns: Column[]
  allowSelection: boolean
  showRowNumbers: boolean
  selectedRows: Set<number>
  pinnedColumns: Record<string, "left" | "right">
  pinnedLeftColumns: Column[]
  pinnedRightColumns: Column[]
  leftOffsets: Record<string, number>
  rightOffsets: Record<string, number>
  compactMode: boolean
  currentPage: number
  pageSize: number
  showSummaryRow: boolean
  summaryData: any
  filteredData: any[]
  onToggleAllRows: () => void
  onRowSelect: (id: number) => void
  onToggleGroupExpansion: (groupPath: string) => void
  formatCellValue: (value: any, type?: string) => any
  renderGroupRow: (item: GroupedDataItem, index: number, columnSpan: number) => React.ReactNode
}

export function DataTableBody({
  showAllRows,
  groupConfigs,
  paginatedData,
  orderedVisibleColumns,
  allowSelection,
  showRowNumbers,
  selectedRows,
  pinnedColumns,
  pinnedLeftColumns,
  pinnedRightColumns,
  leftOffsets,
  rightOffsets,
  compactMode,
  currentPage,
  pageSize,
  showSummaryRow,
  summaryData,
  filteredData,
  onToggleAllRows,
  onRowSelect,
  onToggleGroupExpansion,
  formatCellValue,
  renderGroupRow,
}: DataTableBodyProps) {
  const columnSpan = orderedVisibleColumns.length + (allowSelection ? 1 : 0) + (showRowNumbers ? 1 : 0)

  return (
    <tbody className={compactMode ? "text-sm" : ""}>
      {!showAllRows ? (
        <tr>
          <td colSpan={columnSpan} className="p-8 text-center text-muted-foreground">
            <EmptyState title="All rows are hidden" actionLabel="Show All Rows" onAction={onToggleAllRows} />
          </td>
        </tr>
      ) : groupConfigs.length > 0 ? (
        (paginatedData as GroupedDataItem[]).map((item, index) => {
          if (item.type === "group") {
            return renderGroupRow(item, index, columnSpan)
          } else {
            // Regular data row within a group
            const row = item.data
            return (
              <tr key={`item-${row.id}-${index}`} className={`border-t hover:bg-muted/50 ${compactMode ? "h-8" : ""}`}>
                {showRowNumbers && (
                  <td
                    className="p-3 sticky left-0 z-10 bg-background text-xs text-muted-foreground"
                    style={{
                      left: allowSelection ? 48 : 0,
                      boxShadow: pinnedLeftColumns.length > 0 ? "2px 0 2px -1px rgba(0,0,0,0.1)" : "none",
                    }}
                  >
                    {(currentPage - 1) * pageSize + index + 1}
                  </td>
                )}
                {allowSelection && (
                  <td
                    className="p-3 sticky left-0 z-10 bg-background"
                    style={{
                      boxShadow: pinnedLeftColumns.length > 0 ? "2px 0 2px -1px rgba(0,0,0,0.1)" : "none",
                    }}
                  >
                    <Checkbox checked={selectedRows.has(row.id)} onCheckedChange={() => onRowSelect(row.id)} />
                  </td>
                )}
                {orderedVisibleColumns.map((column) => {
                  const isPinned = pinnedColumns[column.key]
                  const isLastLeftPinned =
                    isPinned === "left" && pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key === column.key
                  const isFirstRightPinned = isPinned === "right" && pinnedRightColumns[0]?.key === column.key
                  return (
                    <td
                      key={column.key}
                      className={`${compactMode ? "p-2" : "p-3"} border-r
                      ${isPinned ? "sticky bg-background z-10" : ""}
                      ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                      ${isFirstRightPinned ? "border-l-2 border-l-primary" : ""}`}
                      style={{
                        left: isPinned === "left" ? leftOffsets[column.key] + (showRowNumbers ? 60 : 0) : undefined,
                        right: isPinned === "right" ? rightOffsets[column.key] : undefined,
                        paddingLeft: item.level * 20 + (compactMode ? 8 : 12), // Indent grouped items
                      }}
                    >
                      {column.render ? column.render(row) : formatCellValue(row[column.key], column.type)}
                    </td>
                  )
                })}
              </tr>
            )
          }
        })
      ) : (
        (paginatedData as any[]).map((row, index) => (
          <tr key={row.id} className={`border-t hover:bg-muted/50 ${compactMode ? "h-8" : ""}`}>
            {showRowNumbers && (
              <td
                className="p-3 sticky left-0 z-10 bg-background text-xs text-muted-foreground"
                style={{
                  left: allowSelection ? 48 : 0,
                  boxShadow: pinnedLeftColumns.length > 0 ? "2px 0 2px -1px rgba(0,0,0,0.1)" : "none",
                }}
              >
                {(currentPage - 1) * pageSize + index + 1}
              </td>
            )}
            {allowSelection && (
              <td
                className="p-3 sticky left-0 z-10 bg-background"
                style={{
                  boxShadow: pinnedLeftColumns.length > 0 ? "2px 0 2px -1px rgba(0,0,0,0.1)" : "none",
                }}
              >
                <Checkbox checked={selectedRows.has(row.id)} onCheckedChange={() => onRowSelect(row.id)} />
              </td>
            )}
            {orderedVisibleColumns.map((column) => {
              const isPinned = pinnedColumns[column.key]
              const isLastLeftPinned =
                isPinned === "left" && pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key === column.key
              const isFirstRightPinned = isPinned === "right" && pinnedRightColumns[0]?.key === column.key
              return (
                <td
                  key={column.key}
                  className={`${compactMode ? "p-2" : "p-3"} border-r
                  ${isPinned ? "sticky bg-background z-10" : ""}
                  ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                  ${isFirstRightPinned ? "border-l-2 border-l-primary" : ""}`}
                  style={{
                    left: isPinned === "left" ? leftOffsets[column.key] + (showRowNumbers ? 60 : 0) : undefined,
                    right: isPinned === "right" ? rightOffsets[column.key] : undefined,
                  }}
                >
                  {column.render ? column.render(row) : formatCellValue(row[column.key], column.type)}
                </td>
              )
            })}
          </tr>
        ))
      )}

      {/* Summary Row */}
      {showSummaryRow && summaryData && (
        <tr className="bg-muted/30 border-t-2 border-primary font-medium">
          {showRowNumbers && <td className="p-3 sticky left-0 z-10 bg-muted/30 text-xs">Σ</td>}
          {allowSelection && (
            <td className="p-3 sticky left-0 z-10 bg-muted/30">
              <span className="text-xs text-muted-foreground">Summary</span>
            </td>
          )}
          {orderedVisibleColumns.map((column, index) => {
            const isPinned = pinnedColumns[column.key]
            const isLastLeftPinned =
              isPinned === "left" && pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key === column.key
            const isFirstRightPinned = isPinned === "right" && pinnedRightColumns[0]?.key === column.key

            const columnSummary = summaryData[column.key]

            return (
              <td
                key={column.key}
                className={`${compactMode ? "p-2" : "p-3"} border-r bg-muted/30
                ${isPinned ? "sticky z-10" : ""}
                ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                ${isFirstRightPinned ? "border-l-2 border-l-primary" : ""}`}
                style={{
                  left: isPinned === "left" ? leftOffsets[column.key] + (showRowNumbers ? 60 : 0) : undefined,
                  right: isPinned === "right" ? rightOffsets[column.key] : undefined,
                }}
              >
                {columnSummary ? (
                  <div className="text-xs space-y-1">
                    {column.type === "currency" ? (
                      <>
                        <div>Sum: {formatCellValue(columnSummary.sum, column.type)}</div>
                        <div>Avg: {formatCellValue(columnSummary.avg, column.type)}</div>
                      </>
                    ) : column.type === "number" ? (
                      <>
                        <div>Sum: {columnSummary.sum.toLocaleString()}</div>
                        <div>Avg: {columnSummary.avg.toFixed(1)}</div>
                      </>
                    ) : index === 0 ? (
                      <div>Count: {filteredData.length}</div>
                    ) : null}
                  </div>
                ) : index === 0 ? (
                  <div className="text-xs">Total: {filteredData.length} rows</div>
                ) : null}
              </td>
            )
          })}
        </tr>
      )}
    </tbody>
  )
}
