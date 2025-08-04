"use client";

import type React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, Filter } from "lucide-react";
import { DragIndicator } from "@/components/atoms/drag-indicator";
import { IconButton } from "@/components/atoms/icon-button";

interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
}

interface ColumnHeaderCellProps {
  column: Column;
  colSpan?: number;
  rowSpan?: number;
  isPinned?: "left" | "right" | false;
  isLastLeftPinned?: boolean;
  isFirstRightPinned?: boolean;
  isDragging?: boolean;
  isDragOver?: boolean;
  dragOverPosition?: "left" | "right" | null;
  canDrag?: boolean;
  canDrop?: boolean;
  columnWidth?: number;
  leftOffset?: number;
  rightOffset?: number;
  allowColumnResize?: boolean;
  hasActiveFilter?: boolean;
  onSort?: (key: string) => void;
  onDragStart?: (e: React.DragEvent, columnKey: string) => void;
  onDragOver?: (e: React.DragEvent, columnKey: string) => void;
  onDragLeave?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent, columnKey: string) => void;
  onDragEnd?: () => void;
  onMouseDown?: (e: React.MouseEvent, columnKey: string) => void;
  renderFilter?: () => React.ReactNode;
}

export function ColumnHeaderCell({
  column,
  colSpan,
  rowSpan,
  isPinned,
  isLastLeftPinned,
  isFirstRightPinned,
  isDragging,
  isDragOver,
  dragOverPosition,
  canDrag,
  canDrop,
  columnWidth,
  leftOffset,
  rightOffset,
  allowColumnResize,
  hasActiveFilter,
  onSort,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onMouseDown,
  renderFilter,
}: ColumnHeaderCellProps) {
  return (
    <th
      colSpan={colSpan > 1 ? colSpan : undefined}
      rowSpan={rowSpan > 1 ? rowSpan : undefined}
      draggable={canDrag}
      onDragStart={canDrag ? (e) => onDragStart?.(e, column.key) : undefined}
      onDragOver={canDrop ? (e) => onDragOver?.(e, column.key) : undefined}
      onDragLeave={canDrop ? onDragLeave : undefined}
      onDrop={canDrop ? (e) => onDrop?.(e, column.key) : undefined}
      onDragEnd={onDragEnd}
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
        width: colSpan === 1 ? columnWidth : undefined,
        left: isPinned === "left" ? leftOffset : undefined,
        right: isPinned === "right" ? rightOffset : undefined,
      }}
    >
      <div className="flex items-center gap-1">
        {canDrag && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-1 h-4 bg-gray-400 rounded-full mr-1"></div>
          </div>
        )}
        <span className="flex-1">{column.title}</span>
        {column.sortable && (
          <IconButton
            icon={<ChevronsUpDown className="h-4 w-4" />}
            onClick={() => onSort?.(column.key)}
            aria-label={`Sort by ${column.title}`}
          />
        )}
        {column.filterable && colSpan === 1 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <IconButton
                icon={
                  <Filter
                    className={`h-4 w-4 ${
                      hasActiveFilter ? "text-primary" : ""
                    }`}
                  />
                }
                aria-label={`Filter ${column.title}`}
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-3">{renderFilter?.()}</div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      {allowColumnResize && colSpan === 1 && (
        <div
          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 z-30"
          onMouseDown={(e) => onMouseDown?.(e, column.key)}
        />
      )}

      {/* Drop indicators */}
      <DragIndicator
        position="left"
        visible={isDragOver && dragOverPosition === "left"}
      />
      <DragIndicator
        position="right"
        visible={isDragOver && dragOverPosition === "right"}
      />
    </th>
  );
}
