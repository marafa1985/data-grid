"use client"

import type React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { ColumnHeaderCell } from "@/components/molecules/column-header-cell"

interface Column {
  key: string
  title: string
  sortable?: boolean
  filterable?: boolean
  width?: number
  type?: "text" | "number" | "date" | "currency"
  columns?: Column[]
}

interface HeaderRow {
  cell: Column
  colSpan: number
  rowSpan: number
}

interface DataTableHeaderProps {
  headerRows: HeaderRow[][]
  showRowNumbers: boolean
  allowSelection: boolean
  selectedCount: number
  totalCount: number
  hiddenColumns: Set<string>
  pinnedColumns: Record<string, "left" | "right">
  draggedColumn: string | null
  dragOverColumn: string | null
  dragOverPosition: "left" | "right" | null
  allowColumnReorder: boolean
  allowColumnResize: boolean
  columnWidths: Record<string, number>
  leftOffsets: Record<string, number>
  rightOffsets: Record<string, number>
  pinnedLeftColumns: Column[]
  pinnedRightColumns: Column[]
  filters: Record<string, any>
  onSelectAll: () => void
  onSort: (key: string) => void
  onColumnDragStart: (e: React.DragEvent, columnKey: string) => void
  onColumnDragOver: (e: React.DragEvent, columnKey: string) => void
  onColumnDragLeave: (e: React.DragEvent) => void
  onColumnDrop: (e: React.DragEvent, columnKey: string) => void
  onColumnDragEnd: () => void
  onMouseDown: (e: React.MouseEvent, columnKey: string) => void
  renderFilter: (column: Column) => React.ReactNode
  getFlatColumns: (columns: Column[]) => Column[]
}

export function DataTableHeader({
  headerRows,
  showRowNumbers,
  allowSelection,
  selectedCount,
  totalCount,
  hiddenColumns,
  pinnedColumns,
  draggedColumn,
  dragOverColumn,
  dragOverPosition,
  allowColumnReorder,
  allowColumnResize,
  columnWidths,
  leftOffsets,
  rightOffsets,
  pinnedLeftColumns,
  pinnedRightColumns,
  filters,
  onSelectAll,
  onSort,
  onColumnDragStart,
  onColumnDragOver,
  onColumnDragLeave,
  onColumnDrop,
  onColumnDragEnd,
  onMouseDown,
  renderFilter,
  getFlatColumns,
}: DataTableHeaderProps) {
  return (
    <thead className="bg-muted/50 z-10">
      {headerRows.map((row, rowIndex) => (
        <tr key={rowIndex}>
          {rowIndex === 0 && showRowNumbers && (
            <th
              rowSpan={headerRows.length}
              className="p-3 bg-muted/50 sticky left-0 z-20"
              style={{
                width: 60,
                minWidth: 60,
                left: allowSelection ? 48 : 0,
              }}
            >
              <span className="text-xs font-medium">#</span>
            </th>
          )}

          {rowIndex === 0 && allowSelection && (
            <th
              rowSpan={headerRows.length}
              className="p-3 bg-muted/50 sticky left-0 z-20"
              style={{ width: 48, minWidth: 48 }}
            >
              <Checkbox checked={selectedCount === totalCount && totalCount > 0} onCheckedChange={onSelectAll} />
            </th>
          )}

          {row.map(({ cell, colSpan, rowSpan }) => {
            const isPinned = pinnedColumns[cell.key]
            const flatSubColumns = getFlatColumns(cell.columns || [cell])
            const isLastLeftPinned =
              isPinned === "left" &&
              pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key === flatSubColumns[flatSubColumns.length - 1].key
            const isFirstRightPinned = isPinned === "right" && pinnedRightColumns[0]?.key === flatSubColumns[0].key

            if (hiddenColumns.has(cell.key) && colSpan === 1) return null

            const isDragging = draggedColumn === cell.key
            const isDragOver = dragOverColumn === cell.key
            const canDrag = allowColumnReorder && colSpan === 1 && !isPinned
            const canDrop =
              allowColumnReorder && colSpan === 1 && !isPinned && draggedColumn && draggedColumn !== cell.key

            return (
              <ColumnHeaderCell
                key={cell.key}
                column={cell}
                colSpan={colSpan}
                rowSpan={rowSpan}
                isPinned={isPinned}
                isLastLeftPinned={isLastLeftPinned}
                isFirstRightPinned={isFirstRightPinned}
                isDragging={isDragging}
                isDragOver={isDragOver}
                dragOverPosition={dragOverPosition}
                canDrag={canDrag}
                canDrop={canDrop}
                columnWidth={columnWidths[cell.key]}
                leftOffset={leftOffsets[cell.key]}
                rightOffset={rightOffsets[cell.key]}
                allowColumnResize={allowColumnResize}
                hasActiveFilter={!!filters[cell.key]}
                onSort={onSort}
                onDragStart={onColumnDragStart}
                onDragOver={onColumnDragOver}
                onDragLeave={onColumnDragLeave}
                onDrop={onColumnDrop}
                onDragEnd={onColumnDragEnd}
                onMouseDown={onMouseDown}
                renderFilter={() => renderFilter(cell)}
              />
            )
          })}
        </tr>
      ))}
    </thead>
  )
}
