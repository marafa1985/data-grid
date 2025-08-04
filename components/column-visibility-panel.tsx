"use client";

import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Eye,
  EyeOff,
  Search,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Settings2,
  Pin,
  PinOff,
  Columns,
  ArrowLeftToLine,
  ArrowRightToLine,
  GripVertical,
} from "lucide-react";

interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect";
  pinnable?: boolean;
}

interface ColumnVisibilityPanelProps {
  columns: Column[];
  hiddenColumns: Set<string>;
  pinnedColumns: Record<string, "left" | "right">;
  onHiddenColumnsChange: (hidden: Set<string>) => void;
  onPinnedColumnsChange: (pinned: Record<string, "left" | "right">) => void;
  onColumnOrderChange?: (newOrder: string[]) => void;
  columnOrder?: string[];
  onDistributeWidths: () => void;
  onAutosizeColumns: () => void;
}

export function ColumnVisibilityPanel({
  columns,
  hiddenColumns,
  pinnedColumns,
  onHiddenColumnsChange,
  onPinnedColumnsChange,
  onColumnOrderChange,
  columnOrder = columns.map((col) => col.key),
  onDistributeWidths,
  onAutosizeColumns,
}: ColumnVisibilityPanelProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedColumns, setSelectedColumns] = useState<Set<string>>(
    new Set()
  );

  const [draggedColumnIndex, setDraggedColumnIndex] = useState<number | null>(
    null
  );
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const filteredColumns = columns.filter(
    (column) =>
      column.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      column.key.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const orderedColumns = columnOrder
    .map((key) => columns.find((col) => col.key === key))
    .filter(Boolean) as Column[];

  const toggleColumnVisibility = (columnKey: string) => {
    const newHidden = new Set(hiddenColumns);
    newHidden.has(columnKey)
      ? newHidden.delete(columnKey)
      : newHidden.add(columnKey);
    onHiddenColumnsChange(newHidden);
  };

  const handlePinChange = (
    columnKey: string,
    side: "left" | "right" | null
  ) => {
    const newPinned = { ...pinnedColumns };
    if (side) {
      newPinned[columnKey] = side;
    } else {
      delete newPinned[columnKey];
    }
    onPinnedColumnsChange(newPinned);
  };

  const showAllColumns = () => onHiddenColumnsChange(new Set());
  const hideAllColumns = () =>
    onHiddenColumnsChange(new Set(columns.map((col) => col.key)));

  const resetToDefault = () => {
    onHiddenColumnsChange(new Set());
    onPinnedColumnsChange({});
    if (onColumnOrderChange) {
      onColumnOrderChange(columns.map((col) => col.key));
    }
  };

  const moveColumn = (columnKey: string, direction: "up" | "down") => {
    if (!onColumnOrderChange) return;
    const currentIndex = columnOrder.indexOf(columnKey);
    if (currentIndex === -1) return;
    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= columnOrder.length) return;

    const newOrder = [...columnOrder];
    const [movedColumn] = newOrder.splice(currentIndex, 1);
    newOrder.splice(newIndex, 0, movedColumn);
    onColumnOrderChange(newOrder);
  };

  const toggleColumnSelection = (columnKey: string) => {
    const newSelected = new Set(selectedColumns);
    newSelected.has(columnKey)
      ? newSelected.delete(columnKey)
      : newSelected.add(columnKey);
    setSelectedColumns(newSelected);
  };

  const bulkToggleVisibility = (show: boolean) => {
    const newHidden = new Set(hiddenColumns);
    selectedColumns.forEach((key) =>
      show ? newHidden.delete(key) : newHidden.add(key)
    );
    onHiddenColumnsChange(newHidden);
    setSelectedColumns(new Set());
  };

  const getColumnStats = () => ({
    visible: columns.length - hiddenColumns.size,
    pinnedLeft: Object.values(pinnedColumns).filter((v) => v === "left").length,
    pinnedRight: Object.values(pinnedColumns).filter((v) => v === "right")
      .length,
    selected: selectedColumns.size,
    total: columns.length,
  });

  const stats = getColumnStats();

  const handleColumnDragStart = (
    e: React.DragEvent,
    columnKey: string,
    index: number
  ) => {
    setDraggedColumnIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", columnKey);
  };

  const handleColumnDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  };

  const handleColumnDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    const sourceColumnKey = e.dataTransfer.getData("text/plain");

    if (onColumnOrderChange && draggedColumnIndex !== null) {
      const newOrder = [...columnOrder];
      const [movedColumn] = newOrder.splice(draggedColumnIndex, 1);
      newOrder.splice(targetIndex, 0, movedColumn);
      onColumnOrderChange(newOrder);
    }

    setDraggedColumnIndex(null);
    setDragOverIndex(null);
  };

  const handleColumnDragEnd = () => {
    setDraggedColumnIndex(null);
    setDragOverIndex(null);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Settings2 className="h-4 w-4" /> Column Management
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={resetToDefault}>
            <RotateCcw className="h-4 w-4 mr-1" /> Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="visibility" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="visibility">Visibility</TabsTrigger>
            <TabsTrigger value="pinning">Pinning</TabsTrigger>
            <TabsTrigger value="order">Order</TabsTrigger>
            <TabsTrigger value="widths">Widths</TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-muted rounded">
              <div className="text-lg font-bold">{stats.visible}</div>
              <div className="text-xs text-muted-foreground">Visible</div>
            </div>
            <div className="p-2 bg-muted rounded">
              <div className="text-lg font-bold">
                {stats.pinnedLeft + stats.pinnedRight}
              </div>
              <div className="text-xs text-muted-foreground">Pinned</div>
            </div>
            <div className="p-2 bg-muted rounded">
              <div className="text-lg font-bold">{stats.selected}</div>
              <div className="text-xs text-muted-foreground">Selected</div>
            </div>
          </div>

          <TabsContent value="visibility" className="space-y-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search columns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={showAllColumns}>
                  <Eye className="h-4 w-4 mr-1" /> Show All
                </Button>
                <Button variant="outline" size="sm" onClick={hideAllColumns}>
                  <EyeOff className="h-4 w-4 mr-1" /> Hide All
                </Button>
              </div>
              {selectedColumns.size > 0 && (
                <div className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => bulkToggleVisibility(true)}
                  >
                    Show ({selectedColumns.size})
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => bulkToggleVisibility(false)}
                  >
                    Hide ({selectedColumns.size})
                  </Button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const numericCols = columns
                    .filter(
                      (col) => col.type === "number" || col.type === "currency"
                    )
                    .map((col) => col.key);
                  onHiddenColumnsChange(
                    new Set(
                      columns
                        .filter((col) => !numericCols.includes(col.key))
                        .map((col) => col.key)
                    )
                  );
                }}
              >
                Show Only Numbers
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const textCols = columns
                    .filter((col) => !col.type || col.type === "text")
                    .map((col) => col.key);
                  onHiddenColumnsChange(
                    new Set(
                      columns
                        .filter((col) => !textCols.includes(col.key))
                        .map((col) => col.key)
                    )
                  );
                }}
              >
                Show Only Text
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const dateCols = columns
                    .filter((col) => col.type === "date")
                    .map((col) => col.key);
                  onHiddenColumnsChange(
                    new Set(
                      columns
                        .filter((col) => !dateCols.includes(col.key))
                        .map((col) => col.key)
                    )
                  );
                }}
              >
                Show Only Dates
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const essentialCols = columns
                    .slice(0, 3)
                    .map((col) => col.key); // First 3 columns
                  onHiddenColumnsChange(
                    new Set(
                      columns
                        .filter((col) => !essentialCols.includes(col.key))
                        .map((col) => col.key)
                    )
                  );
                }}
              >
                Show Essential Only
              </Button>
            </div>
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {filteredColumns.map((col) => (
                  <div
                    key={col.key}
                    className="flex items-center justify-between p-2 border rounded hover:bg-muted/50"
                  >
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        checked={selectedColumns.has(col.key)}
                        onCheckedChange={() => toggleColumnSelection(col.key)}
                      />
                      <div className="flex items-center gap-2">
                        {pinnedColumns[col.key] && (
                          <Pin className="h-3 w-3 text-blue-600" />
                        )}
                        <span className="font-medium">{col.title}</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleColumnVisibility(col.key)}
                      className={
                        hiddenColumns.has(col.key)
                          ? "text-muted-foreground"
                          : "text-green-600"
                      }
                    >
                      {hiddenColumns.has(col.key) ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="pinning" className="space-y-4">
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {columns.map((col) => (
                  <div
                    key={col.key}
                    className="flex items-center justify-between p-2 border rounded"
                  >
                    <span className="font-medium">{col.title}</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          {pinnedColumns[col.key] === "left" && (
                            <ArrowLeftToLine className="h-4 w-4 mr-2" />
                          )}
                          {pinnedColumns[col.key] === "right" && (
                            <ArrowRightToLine className="h-4 w-4 mr-2" />
                          )}
                          {pinnedColumns[col.key]
                            ? `Pinned ${pinnedColumns[col.key]}`
                            : "Not Pinned"}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem
                          onClick={() => handlePinChange(col.key, null)}
                        >
                          <PinOff className="h-4 w-4 mr-2" /> Unpin
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handlePinChange(col.key, "left")}
                        >
                          <ArrowLeftToLine className="h-4 w-4 mr-2" /> Pin Left
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handlePinChange(col.key, "right")}
                        >
                          <ArrowRightToLine className="h-4 w-4 mr-2" /> Pin
                          Right
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="order" className="space-y-4">
            <div className="text-sm text-muted-foreground mb-2">
              Drag columns to reorder them. Pinned columns cannot be reordered.
            </div>
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {orderedColumns.map((col, idx) => {
                  const isDragging = draggedColumnIndex === idx;
                  const isDragOver = dragOverIndex === idx;
                  const canDrag = !pinnedColumns[col.key];

                  return (
                    <div
                      key={col.key}
                      draggable={canDrag}
                      onDragStart={
                        canDrag
                          ? (e) => handleColumnDragStart(e, col.key, idx)
                          : undefined
                      }
                      onDragOver={
                        canDrag
                          ? (e) => handleColumnDragOver(e, idx)
                          : undefined
                      }
                      onDrop={
                        canDrag ? (e) => handleColumnDrop(e, idx) : undefined
                      }
                      onDragEnd={handleColumnDragEnd}
                      className={`flex items-center justify-between p-2 border rounded transition-all duration-200  ${
                        isDragOver ? "border-primary bg-primary/5" : ""
                      } ${
                        canDrag
                          ? "cursor-move hover:shadow-md"
                          : "cursor-not-allowed opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {canDrag && (
                          <GripVertical className="h-4 w-4 text-muted-foreground" />
                        )}
                        {pinnedColumns[col.key] && (
                          <Pin className="h-3 w-3 text-blue-600" />
                        )}
                        {hiddenColumns.has(col.key) && (
                          <EyeOff className="h-3 w-3 text-muted-foreground" />
                        )}
                        <span className="font-medium">{col.title}</span>
                        {!canDrag && (
                          <span className="text-xs text-muted-foreground">
                            (Pinned)
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => moveColumn(col.key, "up")}
                          disabled={idx === 0 || !!pinnedColumns[col.key]}
                        >
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => moveColumn(col.key, "down")}
                          disabled={
                            idx === orderedColumns.length - 1 ||
                            !!pinnedColumns[col.key]
                          }
                        >
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="widths" className="space-y-4">
            <div className="p-4 border rounded-lg space-y-3">
              <h4 className="font-medium">Column Width Presets</h4>
              <p className="text-sm text-muted-foreground">
                Apply automatic width adjustments to all columns.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={onDistributeWidths}>
                  <Columns className="h-4 w-4 mr-2" />
                  Distribute Evenly
                </Button>
                <Button variant="outline" onClick={onAutosizeColumns}>
                  <Settings2 className="h-4 w-4 mr-2" />
                  Autosize All
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
