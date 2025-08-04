"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, Filter, EyeOff } from "lucide-react";
import { AdvancedFilter } from "@/components/advanced-filter";
import { GroupRow } from "@/components/group-row";

interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect";
  filterOptions?: string[];
  columns?: Column[];
  render?: (row: any) => React.ReactNode;
}

interface GroupedDataItem {
  type: "group" | "item";
  level: number;
  groupKey?: string;
  groupValue?: string;
  itemCount?: number;
  isExpanded?: boolean;
  summaryData?: any;
  data?: any;
  groupPath?: string[];
}

interface DataGridTableProps {
  columns: Column[];
  headerRows: { cell: Column; colSpan: number; rowSpan: number }[][];
  paginatedData: any[] | GroupedDataItem[];
  groupConfigs: any[];
  allowSelection: boolean;
  allowColumnResize: boolean;
  allowColumnReorder: boolean;
  showRowNumbers: boolean;
  showSummaryRow: boolean;
  compactMode: boolean;
  showAllRows: boolean;
  selectedRows: Set<number>;
  filters: Record<string, any>;
  pinnedColumns: Record<string, "left" | "right">;
  columnWidths: Record<string, number>;
  leftOffsets: Record<string, number>;
  rightOffsets: Record<string, number>;
  pinnedLeftColumns: Column[];
  pinnedRightColumns: Column[];
  scrollableColumns: Column[];
  hiddenColumns: Set<string>;
  draggedColumn: string | null;
  dragOverColumn: string | null;
  dragOverPosition: "left" | "right" | null;
  summaryData: any;
  currentPage: number;
  pageSize: number;
  filteredData: any[];
  // Event handlers
  onSort: (key: string) => void;
  onRowSelect: (id: number) => void;
  onSelectAll: () => void;
  onUpdateFilters: (filters: Record<string, any>) => void;
  onToggleGroupExpansion: (groupPath: string) => void;
  onToggleAllRows: () => void;
  onColumnDragStart: (
    e: React.DragEvent<HTMLTableCellElement>,
    columnKey: string
  ) => void;
  onColumnDragOver: (
    e: React.DragEvent<HTMLTableCellElement>,
    columnKey: string
  ) => void;
  onColumnDragLeave: (e: React.DragEvent<HTMLTableCellElement>) => void;
  onColumnDrop: (e: React.DragEvent, targetColumnKey: string) => void;
  onColumnDragEnd: (e: React.DragEvent<HTMLTableCellElement>) => void;
  onMouseDown: (e: React.MouseEvent, columnKey: string) => void;
  formatCellValue: (value: any, type?: string) => any;
  getFlatColumns: (cols: Column[]) => Column[];
}

export const DataGridTable: React.FC<DataGridTableProps> = ({
  columns,
  headerRows,
  paginatedData,
  groupConfigs,
  allowSelection,
  allowColumnResize,
  allowColumnReorder,
  showRowNumbers,
  showSummaryRow,
  compactMode,
  showAllRows,
  selectedRows,
  filters,
  pinnedColumns,
  columnWidths,
  leftOffsets,
  rightOffsets,
  pinnedLeftColumns,
  pinnedRightColumns,
  scrollableColumns,
  hiddenColumns,
  draggedColumn,
  dragOverColumn,
  dragOverPosition,
  summaryData,
  currentPage,
  pageSize,
  filteredData,
  onSort,
  onRowSelect,
  onSelectAll,
  onUpdateFilters,
  onToggleGroupExpansion,
  onToggleAllRows,
  onColumnDragStart,
  onColumnDragOver,
  onColumnDragLeave,
  onColumnDrop,
  onColumnDragEnd,
  onMouseDown,
  formatCellValue,
  getFlatColumns,
}) => {
  const orderedVisibleColumns = [
    ...pinnedLeftColumns,
    ...scrollableColumns,
    ...pinnedRightColumns,
  ];

  return (
    <div className="border rounded-lg overflow-auto data-grid-container">
      <table className="w-full border-collapse">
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
                  <Checkbox
                    checked={
                      selectedRows.size === filteredData.length &&
                      filteredData.length > 0
                    }
                    onCheckedChange={onSelectAll}
                  />
                </th>
              )}
              {row.map(({ cell, colSpan, rowSpan }) => {
                const isPinned = pinnedColumns[cell.key];
                const flatSubColumns = getFlatColumns(cell.columns || [cell]);
                const isLastLeftPinned =
                  isPinned === "left" &&
                  pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key ===
                    flatSubColumns[flatSubColumns.length - 1].key;
                const isFirstRightPinned =
                  isPinned === "right" &&
                  pinnedRightColumns[0]?.key === flatSubColumns[0].key;

                if (hiddenColumns.has(cell.key) && colSpan === 1) return null;

                const isDragging = draggedColumn === cell.key;
                const isDragOver = dragOverColumn === cell.key;
                const canDrag =
                  allowColumnReorder && colSpan === 1 && !isPinned;
                const canDrop =
                  allowColumnReorder &&
                  colSpan === 1 &&
                  !isPinned &&
                  draggedColumn &&
                  draggedColumn !== cell.key;

                return (
                  <th
                    key={cell.key}
                    colSpan={colSpan > 1 ? colSpan : undefined}
                    rowSpan={rowSpan > 1 ? rowSpan : undefined}
                    draggable={canDrag}
                    onDragStart={
                      canDrag
                        ? (e) => onColumnDragStart(e, cell.key)
                        : undefined
                    }
                    onDragOver={
                      canDrop ? (e) => onColumnDragOver(e, cell.key) : undefined
                    }
                    onDragLeave={canDrop ? onColumnDragLeave : undefined}
                    onDrop={
                      canDrop ? (e) => onColumnDrop(e, cell.key) : undefined
                    }
                    onDragEnd={canDrag ? onColumnDragEnd : undefined}
                    className={`text-left p-3 font-medium relative group border-b border-r bg-muted/50 transition-all duration-200
                      ${isPinned ? "sticky z-20" : ""}
                      ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                      ${isFirstRightPinned ? "border-l-2 border-l-primary" : ""}
                      ${
                        isDragOver && dragOverPosition === "left"
                          ? "border-l-4 border-l-blue-500"
                          : ""
                      }
                      ${
                        isDragOver && dragOverPosition === "right"
                          ? "border-r-4 border-r-blue-500"
                          : ""
                      }
                      ${canDrag ? "cursor-move" : ""}
                      ${canDrop ? "bg-blue-50 dark:bg-blue-950/20" : ""}`}
                    style={{
                      width: colSpan === 1 ? columnWidths[cell.key] : undefined,
                      left:
                        isPinned === "left" ? leftOffsets[cell.key] : undefined,
                      right:
                        isPinned === "right"
                          ? rightOffsets[cell.key]
                          : undefined,
                    }}
                  >
                    <div className="flex items-center gap-1">
                      {canDrag && (
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-1 h-4 bg-gray-400 rounded-full mr-1"></div>
                        </div>
                      )}
                      <span className="flex-1">{cell.title}</span>
                      {cell.sortable && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => onSort(cell.key)}
                        >
                          <ChevronsUpDown className="h-4 w-4" />
                        </Button>
                      )}
                      {cell.filterable && colSpan === 1 && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0"
                            >
                              <Filter
                                className={`h-4 w-4 ${
                                  filters[cell.key] ? "text-primary" : ""
                                }`}
                              />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-80">
                            <div className="p-3">
                              <AdvancedFilter
                                column={cell}
                                value={filters[cell.key]}
                                onChange={(value) =>
                                  onUpdateFilters({
                                    ...filters,
                                    [cell.key]: value,
                                  })
                                }
                                data={[]} // This should be passed from parent
                              />
                            </div>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    {allowColumnResize && colSpan === 1 && (
                      <div
                        className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 z-30"
                        onMouseDown={(e) => onMouseDown(e, cell.key)}
                      />
                    )}

                    {/* Drop indicators */}
                    {isDragOver && dragOverPosition === "left" && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-40"></div>
                    )}
                    {isDragOver && dragOverPosition === "right" && (
                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500 z-40"></div>
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody className={compactMode ? "text-sm" : ""}>
          {!showAllRows ? (
            <tr>
              <td
                colSpan={
                  orderedVisibleColumns.length +
                  (allowSelection ? 1 : 0) +
                  (showRowNumbers ? 1 : 0)
                }
                className="p-8 text-center text-muted-foreground"
              >
                <div className="flex flex-col items-center gap-2">
                  <EyeOff className="h-8 w-8" />
                  <span>All rows are hidden</span>
                  <Button variant="outline" size="sm" onClick={onToggleAllRows}>
                    Show All Rows
                  </Button>
                </div>
              </td>
            </tr>
          ) : groupConfigs.length > 0 ? (
            (paginatedData as GroupedDataItem[]).map((item, index) => {
              if (item.type === "group") {
                return (
                  <GroupRow
                    key={`group-${item.level}-${item.groupValue}-${index}`}
                    groupKey={item.groupKey!}
                    groupValue={item.groupValue!}
                    itemCount={item.itemCount!}
                    level={item.level}
                    isExpanded={item.isExpanded!}
                    onToggle={() => onToggleGroupExpansion(item.groupPath![0])}
                    columnSpan={
                      orderedVisibleColumns.length +
                      (allowSelection ? 1 : 0) +
                      (showRowNumbers ? 1 : 0)
                    }
                    summaryData={item.summaryData}
                  />
                );
              } else {
                // Regular data row within a group
                const row = item.data;
                return (
                  <tr
                    key={`item-${row.id}-${index}`}
                    className={`border-t hover:bg-muted/50 ${
                      compactMode ? "h-8" : ""
                    }`}
                  >
                    {showRowNumbers && (
                      <td
                        className="p-3 sticky left-0 z-10 bg-background text-xs text-muted-foreground"
                        style={{
                          left: allowSelection ? 48 : 0,
                          boxShadow:
                            pinnedLeftColumns.length > 0
                              ? "2px 0 2px -1px rgba(0,0,0,0.1)"
                              : "none",
                        }}
                      >
                        {(currentPage - 1) * pageSize + index + 1}
                      </td>
                    )}
                    {allowSelection && (
                      <td
                        className="p-3 sticky left-0 z-10 bg-background"
                        style={{
                          boxShadow:
                            pinnedLeftColumns.length > 0
                              ? "2px 0 2px -1px rgba(0,0,0,0.1)"
                              : "none",
                        }}
                      >
                        <Checkbox
                          checked={selectedRows.has(row.id)}
                          onCheckedChange={() => onRowSelect(row.id)}
                        />
                      </td>
                    )}
                    {orderedVisibleColumns.map((column) => {
                      const isPinned = pinnedColumns[column.key];
                      const isLastLeftPinned =
                        isPinned === "left" &&
                        pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key ===
                          column.key;
                      const isFirstRightPinned =
                        isPinned === "right" &&
                        pinnedRightColumns[0]?.key === column.key;
                      return (
                        <td
                          key={column.key}
                          className={`${compactMode ? "p-2" : "p-3"} border-r
                      ${isPinned ? "sticky bg-background z-10" : ""}
                      ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                      ${
                        isFirstRightPinned ? "border-l-2 border-l-primary" : ""
                      }`}
                          style={{
                            left:
                              isPinned === "left"
                                ? leftOffsets[column.key] +
                                  (showRowNumbers ? 60 : 0)
                                : undefined,
                            right:
                              isPinned === "right"
                                ? rightOffsets[column.key]
                                : undefined,
                            paddingLeft:
                              item.level * 20 + (compactMode ? 8 : 12), // Indent grouped items
                          }}
                        >
                          {column.render
                            ? column.render(row)
                            : formatCellValue(row[column.key], column.type)}
                        </td>
                      );
                    })}
                  </tr>
                );
              }
            })
          ) : (
            (paginatedData as any[]).map((row, index) => (
              <tr
                key={row.id}
                className={`border-t hover:bg-muted/50 ${
                  compactMode ? "h-8" : ""
                }`}
              >
                {showRowNumbers && (
                  <td
                    className="p-3 sticky left-0 z-10 bg-background text-xs text-muted-foreground"
                    style={{
                      left: allowSelection ? 48 : 0,
                      boxShadow:
                        pinnedLeftColumns.length > 0
                          ? "2px 0 2px -1px rgba(0,0,0,0.1)"
                          : "none",
                    }}
                  >
                    {(currentPage - 1) * pageSize + index + 1}
                  </td>
                )}
                {allowSelection && (
                  <td
                    className="p-3 sticky left-0 z-10 bg-background"
                    style={{
                      boxShadow:
                        pinnedLeftColumns.length > 0
                          ? "2px 0 2px -1px rgba(0,0,0,0.1)"
                          : "none",
                    }}
                  >
                    <Checkbox
                      checked={selectedRows.has(row.id)}
                      onCheckedChange={() => onRowSelect(row.id)}
                    />
                  </td>
                )}
                {orderedVisibleColumns.map((column) => {
                  const isPinned = pinnedColumns[column.key];
                  const isLastLeftPinned =
                    isPinned === "left" &&
                    pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key ===
                      column.key;
                  const isFirstRightPinned =
                    isPinned === "right" &&
                    pinnedRightColumns[0]?.key === column.key;
                  return (
                    <td
                      key={column.key}
                      className={`${compactMode ? "p-2" : "p-3"} border-r
                  ${isPinned ? "sticky bg-background z-10" : ""}
                  ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                  ${isFirstRightPinned ? "border-l-2 border-l-primary" : ""}`}
                      style={{
                        left:
                          isPinned === "left"
                            ? leftOffsets[column.key] +
                              (showRowNumbers ? 60 : 0)
                            : undefined,
                        right:
                          isPinned === "right"
                            ? rightOffsets[column.key]
                            : undefined,
                      }}
                    >
                      {column.render
                        ? column.render(row)
                        : formatCellValue(row[column.key], column.type)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}

          {/* Summary Row */}
          {showSummaryRow && summaryData && (
            <tr className="bg-muted/30 border-t-2 border-primary font-medium">
              {showRowNumbers && (
                <td className="p-3 sticky left-0 z-10 bg-muted/30 text-xs">
                  Σ
                </td>
              )}
              {allowSelection && (
                <td className="p-3 sticky left-0 z-10 bg-muted/30">
                  <span className="text-xs text-muted-foreground">Summary</span>
                </td>
              )}
              {orderedVisibleColumns.map((column, index) => {
                const isPinned = pinnedColumns[column.key];
                const isLastLeftPinned =
                  isPinned === "left" &&
                  pinnedLeftColumns[pinnedLeftColumns.length - 1]?.key ===
                    column.key;
                const isFirstRightPinned =
                  isPinned === "right" &&
                  pinnedRightColumns[0]?.key === column.key;

                const columnSummary = summaryData[column.key];

                return (
                  <td
                    key={column.key}
                    className={`${
                      compactMode ? "p-2" : "p-3"
                    } border-r bg-muted/30
                ${isPinned ? "sticky z-10" : ""}
                ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                ${isFirstRightPinned ? "border-l-2 border-l-primary" : ""}`}
                    style={{
                      left:
                        isPinned === "left"
                          ? leftOffsets[column.key] + (showRowNumbers ? 60 : 0)
                          : undefined,
                      right:
                        isPinned === "right"
                          ? rightOffsets[column.key]
                          : undefined,
                    }}
                  >
                    {columnSummary ? (
                      <div className="text-xs space-y-1">
                        {column.type === "currency" ? (
                          <>
                            <div>
                              Sum:{" "}
                              {formatCellValue(columnSummary.sum, column.type)}
                            </div>
                            <div>
                              Avg:{" "}
                              {formatCellValue(columnSummary.avg, column.type)}
                            </div>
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
                      <div className="text-xs">
                        Total: {filteredData.length} rows
                      </div>
                    ) : null}
                  </td>
                );
              })}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
