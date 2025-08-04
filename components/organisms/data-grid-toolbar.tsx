"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Search, Download, Settings, Eye, EyeOff } from "lucide-react";

interface DataGridToolbarProps {
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  allowExport: boolean;
  onExport: () => void;
  selectedRowsCount: number;
  showColumnPanel: boolean;
  onToggleColumnPanel: () => void;
  showFilterPanel: boolean;
  onToggleFilterPanel: () => void;
  onShowKeyboardHelp: () => void;
  // Show/Hide controls
  showAllRows: boolean;
  onToggleAllRows: () => void;
  showAllGroups: boolean;
  onToggleAllGroups: () => void;
  showAllColumns: boolean;
  onToggleAllColumns: () => void;
  showAllFilters: boolean;
  onToggleAllFilters: () => void;
  compactMode: boolean;
  onToggleCompactMode: () => void;
  showRowNumbers: boolean;
  onToggleRowNumbers: () => void;
  showSummaryRow: boolean;
  onToggleSummaryRow: () => void;
  allowGrouping: boolean;
  groupConfigsCount: number;
}

export const DataGridToolbar: React.FC<DataGridToolbarProps> = ({
  globalFilter,
  onGlobalFilterChange,
  pageSize,
  onPageSizeChange,
  allowExport,
  onExport,
  selectedRowsCount,
  showColumnPanel,
  onToggleColumnPanel,
  showFilterPanel,
  onToggleFilterPanel,
  onShowKeyboardHelp,
  showAllRows,
  onToggleAllRows,
  showAllGroups,
  onToggleAllGroups,
  showAllColumns,
  onToggleAllColumns,
  showAllFilters,
  onToggleAllFilters,
  compactMode,
  onToggleCompactMode,
  showRowNumbers,
  onToggleRowNumbers,
  showSummaryRow,
  onToggleSummaryRow,
  allowGrouping,
  groupConfigsCount,
}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
      <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search all columns..."
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
            className="pl-8 w-64"
          />
        </div>

        <div className="flex items-center gap-2">
          <Label className="text-sm whitespace-nowrap">Rows per page:</Label>
          <Select
            value={pageSize.toString()}
            onValueChange={(value) => onPageSizeChange(Number(value))}
          >
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
              <SelectItem value="250">250</SelectItem>
              <SelectItem value="500">500</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-2">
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

              {groupConfigsCount > 0 && (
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

        <Button variant="outline" size="sm" onClick={onToggleColumnPanel}>
          <Eye className="h-4 w-4 mr-2" />
          Columns
        </Button>

        <Button variant="outline" size="sm" onClick={onToggleFilterPanel}>
          <Settings className="h-4 w-4 mr-2" />
          Advanced Settings
        </Button>

        {allowExport && (
          <Button variant="outline" onClick={onExport}>
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        )}

        {selectedRowsCount > 0 && (
          <Badge variant="secondary">{selectedRowsCount} selected</Badge>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={onShowKeyboardHelp}
          title="Keyboard shortcuts (?)"
        >
          <span className="text-lg">?</span>
        </Button>
      </div>
    </div>
  );
};
