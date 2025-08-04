"use client";

import type React from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FilterSummaryPanel } from "@/components/filter-summary-panel";
import { GroupingPanel } from "@/components/organisms/GroupingPanel/GroupingPanel";
import { DataTableToolbar } from "@/components/organisms/data-table-toolbar";
import { DataTableHeader } from "@/components/organisms/data-table-header";
import { DataTableBody } from "@/components/organisms/data-table-body";
import { PaginationControls } from "@/components/molecules/pagination-controls";
import { ColumnVisibilityPanel } from "@/components/column-visibility-panel";
import { FilterPresets } from "@/components/filter-presets";
import { GroupAggregations } from "@/components/group-aggregations";
import { GroupTemplates } from "@/components/group-templates";
import { GroupFiltering } from "@/components/group-filtering";
import { GroupSorting } from "@/components/group-sorting";
import { ExportOptions } from "@/components/export-options";

interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
  columns?: Column[];
  render?: (row: any) => React.ReactNode;
}

interface HeaderRow {
  cell: Column;
  colSpan: number;
  rowSpan: number;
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

interface DataGridLayoutProps {
  // Filter Summary Panel Props
  filters: Record<string, any>;
  columns: Column[];
  onClearFilter: (key: string) => void;
  onClearAllFilters: () => void;
  onExportFilters: () => void;
  onImportFilters: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  filterOperator: "AND" | "OR";
  onFilterOperatorChange: (operator: "AND" | "OR") => void;

  // Grouping Panel Props
  allowGrouping: boolean;
  groupConfigs: any[];
  onGroupConfigsChange: (configs: any[]) => void;
  onGroupPanelDragOver: (e: React.DragEvent) => void;
  onGroupPanelDrop: (e: React.DragEvent) => void;
  onGroupPanelDragLeave: (e: React.DragEvent) => void;
  isDragOverGroupPanel: boolean;

  // Toolbar Props
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
  pageSize: number;
  onPageSizeChange: (value: number) => void;
  selectedRowsCount: number;
  allowExport: boolean;
  showAllRows: boolean;
  showAllGroups: boolean;
  showAllColumns: boolean;
  showAllFilters: boolean;
  compactMode: boolean;
  showRowNumbers: boolean;
  showSummaryRow: boolean;
  onToggleAllRows: () => void;
  onToggleAllGroups: () => void;
  onToggleAllColumns: () => void;
  onToggleAllFilters: () => void;
  onToggleCompactMode: () => void;
  onToggleRowNumbers: () => void;
  onToggleSummaryRow: () => void;
  onShowColumnPanel: () => void;
  onShowFilterPanel: () => void;
  onExport: () => void;

  // Table Props
  tableRef: React.RefObject<HTMLDivElement>;
  headerRows: HeaderRow[][];
  allowSelection: boolean;
  filteredDataLength: number;
  hiddenColumns: Set<string>;
  pinnedColumns: Record<string, "left" | "right">;
  draggedColumn: string | null;
  dragOverColumn: string | null;
  dragOverPosition: "left" | "right" | null;
  allowColumnReorder: boolean;
  allowColumnResize: boolean;
  columnWidths: Record<string, number>;
  leftOffsets: Record<string, number>;
  rightOffsets: Record<string, number>;
  pinnedLeftColumns: Column[];
  pinnedRightColumns: Column[];
  selectedRows: Set<number>;
  paginatedData: any[] | GroupedDataItem[];
  orderedVisibleColumns: Column[];
  currentPage: number;
  totalPages: number;
  filteredData: any[];
  summaryData: any;

  // Event Handlers
  onSelectAll: () => void;
  onSort: (key: string) => void;
  onColumnDragStart: (e: React.DragEvent, columnKey: string) => void;
  onColumnDragOver: (e: React.DragEvent, columnKey: string) => void;
  onColumnDragLeave: (e: React.DragEvent) => void;
  onColumnDrop: (e: React.DragEvent, columnKey: string) => void;
  onColumnDragEnd: () => void;
  onMouseDown: (e: React.MouseEvent, columnKey: string) => void;
  onFilterChange: (columnKey: string, value: any) => void;
  onRowSelect: (id: number) => void;
  onToggleGroupExpansion: (groupPath: string) => void;
  onPageChange: (page: number) => void;

  // Utility Functions
  renderFilter: (column: Column) => React.ReactNode;
  getFlatColumns: (columns: Column[]) => Column[];
  formatCellValue: (value: any, type?: string) => any;
  renderGroupRow: (
    item: GroupedDataItem,
    index: number,
    columnSpan: number
  ) => React.ReactNode;

  // Panel States
  showFilterPanel: boolean;
  showColumnPanel: boolean;
  showExportDialog: boolean;
  onCloseExportDialog: () => void;

  // Advanced Panel Props
  aggregationConfigs: any[];
  onAggregationConfigsChange: (configs: any[]) => void;
  groupTemplates: any[];
  activeTemplateId: string;
  onGroupTemplatesChange: (templates: any[]) => void;
  onActiveTemplateChange: (id: string) => void;
  groupFilters: any[];
  onGroupFiltersChange: (filters: any[]) => void;
  availableGroups: any[];
  groupSortConfigs: any[];
  onGroupSortConfigsChange: (configs: any[]) => void;
  applyPreset: (preset: any) => void;
  onHiddenColumnsChange: (columns: Set<string>) => void;
  onPinnedColumnsChange: (columns: Record<string, "left" | "right">) => void;
  columnOrder: string[];
  onColumnOrderChange: (order: string[]) => void;
  onDistributeWidths: () => void;
  onAutosizeColumns: () => void;

  // Export Props
  data: any[];
}

export function DataGridLayout({
  // Filter Summary Panel Props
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

  // Grouping Panel Props
  allowGrouping,
  groupConfigs,
  onGroupConfigsChange,
  onGroupPanelDragOver,
  onGroupPanelDrop,
  onGroupPanelDragLeave,
  isDragOverGroupPanel,

  // Toolbar Props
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

  // Table Props
  tableRef,
  headerRows,
  allowSelection,
  filteredDataLength,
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
  selectedRows,
  paginatedData,
  orderedVisibleColumns,
  currentPage,
  totalPages,
  filteredData,
  summaryData,

  // Event Handlers
  onSelectAll,
  onSort,
  onColumnDragStart,
  onColumnDragOver,
  onColumnDragLeave,
  onColumnDrop,
  onColumnDragEnd,
  onMouseDown,
  onFilterChange,
  onRowSelect,
  onToggleGroupExpansion,
  onPageChange,

  // Utility Functions
  renderFilter,
  getFlatColumns,
  formatCellValue,
  renderGroupRow,

  // Panel States
  showFilterPanel,
  showColumnPanel,
  showExportDialog,
  onCloseExportDialog,

  // Advanced Panel Props
  aggregationConfigs,
  onAggregationConfigsChange,
  groupTemplates,
  activeTemplateId,
  onGroupTemplatesChange,
  onActiveTemplateChange,
  groupFilters,
  onGroupFiltersChange,
  availableGroups,
  groupSortConfigs,
  onGroupSortConfigsChange,
  applyPreset,
  onHiddenColumnsChange,
  onPinnedColumnsChange,
  columnOrder,
  onColumnOrderChange,
  onDistributeWidths,
  onAutosizeColumns,

  // Export Props
  data,
}: DataGridLayoutProps) {
  return (
    <div className="space-y-4">
      {/* Filter Summary Panel */}
      <FilterSummaryPanel
        filters={filters}
        columns={columns}
        onClearFilter={onClearFilter}
        onClearAllFilters={onClearAllFilters}
        onExportFilters={onExportFilters}
        onImportFilters={onImportFilters}
        onUndo={onUndo}
        onRedo={onRedo}
        canUndo={canUndo}
        canRedo={canRedo}
        filterOperator={filterOperator}
        onFilterOperatorChange={onFilterOperatorChange}
      />

      {/* Grouping Panel */}
      {allowGrouping && (
        <div onDragLeave={onGroupPanelDragLeave}>
          <GroupingPanel
            columns={columns}
            groupConfigs={groupConfigs}
            onGroupConfigsChange={onGroupConfigsChange}
            onDragOver={onGroupPanelDragOver}
            onDrop={onGroupPanelDrop}
            isDragOver={isDragOverGroupPanel}
          />
        </div>
      )}

      {/* Toolbar */}
      <DataTableToolbar
        globalFilter={globalFilter}
        onGlobalFilterChange={onGlobalFilterChange}
        pageSize={pageSize}
        onPageSizeChange={onPageSizeChange}
        selectedRowsCount={selectedRowsCount}
        allowExport={allowExport}
        showAllRows={showAllRows}
        showAllGroups={showAllGroups}
        showAllColumns={showAllColumns}
        showAllFilters={showAllFilters}
        compactMode={compactMode}
        showRowNumbers={showRowNumbers}
        showSummaryRow={showSummaryRow}
        hasGroups={groupConfigs.length > 0}
        onToggleAllRows={onToggleAllRows}
        onToggleAllGroups={onToggleAllGroups}
        onToggleAllColumns={onToggleAllColumns}
        onToggleAllFilters={onToggleAllFilters}
        onToggleCompactMode={onToggleCompactMode}
        onToggleRowNumbers={onToggleRowNumbers}
        onToggleSummaryRow={onToggleSummaryRow}
        onShowColumnPanel={onShowColumnPanel}
        onShowFilterPanel={onShowFilterPanel}
        onExport={onExport}
      />

      {/* Advanced Settings Panel */}
      {showFilterPanel && (
        <Tabs defaultValue="presets" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="presets">Presets</TabsTrigger>
            <TabsTrigger value="aggregations">Aggregations</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="filtering">Group Filters</TabsTrigger>
            <TabsTrigger value="sorting">Group Sorting</TabsTrigger>
          </TabsList>

          <TabsContent value="presets">
            <FilterPresets
              currentFilters={filters}
              currentFilterOperator={filterOperator}
              onApplyPreset={applyPreset}
            />
          </TabsContent>

          <TabsContent value="aggregations">
            <GroupAggregations
              columns={columns}
              aggregationConfigs={aggregationConfigs}
              onAggregationConfigsChange={onAggregationConfigsChange}
            />
          </TabsContent>

          <TabsContent value="templates">
            <GroupTemplates
              templates={groupTemplates}
              activeTemplateId={activeTemplateId}
              onTemplatesChange={onGroupTemplatesChange}
              onActiveTemplateChange={onActiveTemplateChange}
            />
          </TabsContent>

          <TabsContent value="filtering">
            <GroupFiltering
              groupFilters={groupFilters}
              onGroupFiltersChange={onGroupFiltersChange}
              availableGroups={availableGroups}
              columns={columns}
            />
          </TabsContent>

          <TabsContent value="sorting">
            <GroupSorting
              sortConfigs={groupSortConfigs}
              onSortConfigsChange={onGroupSortConfigsChange}
              columns={columns}
            />
          </TabsContent>
        </Tabs>
      )}

      {/* Column Visibility Panel */}
      {showColumnPanel && (
        <ColumnVisibilityPanel
          columns={getFlatColumns(columns)}
          hiddenColumns={hiddenColumns}
          pinnedColumns={pinnedColumns}
          onHiddenColumnsChange={onHiddenColumnsChange}
          onPinnedColumnsChange={onPinnedColumnsChange}
          columnOrder={columnOrder}
          onColumnOrderChange={onColumnOrderChange}
          onDistributeWidths={onDistributeWidths}
          onAutosizeColumns={onAutosizeColumns}
        />
      )}

      {/* Data Grid */}
      <div
        className="border rounded-lg overflow-auto data-grid-container"
        ref={tableRef}
      >
        <table className="w-full border-collapse">
          <DataTableHeader
            headerRows={headerRows}
            showRowNumbers={showRowNumbers}
            allowSelection={allowSelection}
            selectedCount={selectedRows.size}
            totalCount={filteredDataLength}
            hiddenColumns={hiddenColumns}
            pinnedColumns={pinnedColumns}
            draggedColumn={draggedColumn}
            dragOverColumn={dragOverColumn}
            dragOverPosition={dragOverPosition}
            allowColumnReorder={allowColumnReorder}
            allowColumnResize={allowColumnResize}
            columnWidths={columnWidths}
            leftOffsets={leftOffsets}
            rightOffsets={rightOffsets}
            pinnedLeftColumns={pinnedLeftColumns}
            pinnedRightColumns={pinnedRightColumns}
            filters={filters}
            onSelectAll={onSelectAll}
            onSort={onSort}
            onColumnDragStart={onColumnDragStart}
            onColumnDragOver={onColumnDragOver}
            onColumnDragLeave={onColumnDragLeave}
            onColumnDrop={onColumnDrop}
            onColumnDragEnd={onColumnDragEnd}
            onMouseDown={onMouseDown}
            renderFilter={renderFilter}
            getFlatColumns={getFlatColumns}
          />

          <DataTableBody
            showAllRows={showAllRows}
            groupConfigs={groupConfigs}
            paginatedData={paginatedData}
            orderedVisibleColumns={orderedVisibleColumns}
            allowSelection={allowSelection}
            showRowNumbers={showRowNumbers}
            selectedRows={selectedRows}
            pinnedColumns={pinnedColumns}
            pinnedLeftColumns={pinnedLeftColumns}
            pinnedRightColumns={pinnedRightColumns}
            leftOffsets={leftOffsets}
            rightOffsets={rightOffsets}
            compactMode={compactMode}
            currentPage={currentPage}
            pageSize={pageSize}
            showSummaryRow={showSummaryRow}
            summaryData={summaryData}
            filteredData={filteredData}
            onToggleAllRows={onToggleAllRows}
            onRowSelect={onRowSelect}
            onToggleGroupExpansion={onToggleGroupExpansion}
            formatCellValue={formatCellValue}
            renderGroupRow={renderGroupRow}
          />
        </table>
      </div>

      {/* Pagination */}
      {groupConfigs.length === 0 && totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredDataLength}
          onPageChange={onPageChange}
        />
      )}

      {/* Export Dialog */}
      {showExportDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <ExportOptions
            columns={columns}
            data={data}
            filteredData={filteredData}
            selectedRows={selectedRows}
            groupConfigs={groupConfigs}
            filters={filters}
            onExport={() => {}}
            onClose={onCloseExportDialog}
          />
        </div>
      )}
    </div>
  );
}
