"use client";

import React from "react";
import { useDataGrid } from "@/hooks/use-data-grid";
import { DataGridToolbar } from "@/components/organisms/data-grid-toolbar";
import { DataGridTable } from "@/components/organisms/data-grid-table";
import { DataGridPagination } from "@/components/organisms/data-grid-pagination";
import { DataGridKeyboardHelp } from "@/components/organisms/data-grid-keyboard-help";
import { DataGridAdvancedSettings } from "@/components/organisms/data-grid-advanced-settings";
import { FilterSummaryPanel } from "@/components/filter-summary-panel";
import { GroupingPanel } from "@/components/organisms/GroupingPanel/GroupingPanel";
import { ColumnVisibilityPanel } from "@/components/column-visibility-panel";
import { ExportOptions } from "@/components/export-options";
import { SearchInput } from "./molecules/search-input";
import { PageSizeSelector } from "./molecules/page-size-selector";
import { DataGridFooter } from "./organisms/data-grid-footer";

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

interface DataGridProps {
  data: any[];
  columns: Column[];
  pageSize?: number;
  allowSelection?: boolean;
  allowGrouping?: boolean;
  allowExport?: boolean;
  allowColumnResize?: boolean;
  allowColumnReorder?: boolean;
  onColumnOrderChange?: (newOrder: string[]) => void;
}

const DataGrid: React.FC<DataGridProps> = ({
  data,
  columns: initialColumns,
  pageSize: initialPageSize = 10,
  allowSelection = false,
  allowGrouping = false,
  allowExport = false,
  allowColumnResize = false,
  allowColumnReorder = false,
  onColumnOrderChange,
}) => {
  const {
    // State
    pageSize,
    setPageSize,
    columns,
    globalFilter,
    setGlobalFilter,
    currentPage,
    setCurrentPage,
    selectedRows,
    groupConfigs,
    setGroupConfigs,
    showFilterPanel,
    setShowFilterPanel,
    isDragOverGroupPanel,
    draggedColumn,
    hiddenColumns,
    setHiddenColumns,
    pinnedColumns,
    setPinnedColumns,
    showColumnPanel,
    setShowColumnPanel,
    showExportDialog,
    setShowExportDialog,
    dragOverColumn,
    dragOverPosition,
    aggregationConfigs,
    setAggregationConfigs,
    groupTemplates,
    setGroupTemplates,
    activeTemplateId,
    setActiveTemplateId,
    groupFilters,
    setGroupFilters,
    groupSortConfigs,
    setGroupSortConfigs,
    showAllRows,
    showAllGroups,
    showAllFilters,
    showAllColumns,
    compactMode,
    showRowNumbers,
    showSummaryRow,
    showKeyboardHelp,
    setShowKeyboardHelp,
    tableRef,
    fileInputRef,

    // Computed values
    flatColumns,
    headerRows,
    pinnedLeftColumns,
    pinnedRightColumns,
    scrollableColumns,
    leftOffsets,
    rightOffsets,
    filteredData,
    groupedData,
    paginatedData,
    totalPages,
    availableGroups,
    summaryData,

    // Event handlers
    handleSort,
    handleRowSelect,
    handleSelectAll,
    updateFilters,
    updateFilterOperator,
    toggleGroupExpansion,
    clearFilter,
    clearAllFilters,
    applyPreset,
    toggleAllRows,
    toggleAllGroups,
    toggleAllColumns,
    toggleAllFilters,
    toggleCompactMode,
    toggleRowNumbers,
    toggleSummaryRow,
    handleMouseDown,
    handleDistributeWidths,
    handleAutosizeColumns,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDragLeave,
    handleColumnDrop,
    handleColumnDragEnd,
    handleGroupPanelDragOver,
    handleGroupPanelDragLeave,
    handleGroupPanelDrop,
    handleFileImport,
    exportFilters,
    importFilters,
    undo,
    redo,
    handleExport,
    formatCellValue,
    getFlatColumns,
  } = useDataGrid({
    data,
    columns: initialColumns,
    pageSize: initialPageSize,
    allowSelection,
    allowGrouping,
    allowExport,
    allowColumnResize,
    allowColumnReorder,
    onColumnOrderChange,
  });

  return (
    <div className="space-y-2">
      {/* Hidden file input for filter import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileImport}
        className="hidden"
        aria-label="Import filters from JSON file"
      />

      {/* Filter Summary Panel */}
      <FilterSummaryPanel
        filters={{}}
        columns={columns}
        onClearFilter={clearFilter}
        onClearAllFilters={clearAllFilters}
        onExportFilters={exportFilters}
        onImportFilters={importFilters}
        onUndo={undo}
        onRedo={redo}
        canUndo={false}
        canRedo={false}
        filterOperator="AND"
        onFilterOperatorChange={updateFilterOperator}
      />

      {/* Toolbar */}
      <DataGridToolbar
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        allowExport={allowExport}
        onExport={() => handleExport()}
        selectedRowsCount={selectedRows.size}
        showColumnPanel={showColumnPanel}
        onToggleColumnPanel={() => setShowColumnPanel(!showColumnPanel)}
        showFilterPanel={showFilterPanel}
        onToggleFilterPanel={() => setShowFilterPanel(!showFilterPanel)}
        onShowKeyboardHelp={() => setShowKeyboardHelp(true)}
        showAllRows={showAllRows}
        onToggleAllRows={toggleAllRows}
        showAllGroups={showAllGroups}
        onToggleAllGroups={toggleAllGroups}
        showAllColumns={showAllColumns}
        onToggleAllColumns={toggleAllColumns}
        showAllFilters={showAllFilters}
        onToggleAllFilters={toggleAllFilters}
        compactMode={compactMode}
        onToggleCompactMode={toggleCompactMode}
        showRowNumbers={showRowNumbers}
        onToggleRowNumbers={toggleRowNumbers}
        showSummaryRow={showSummaryRow}
        onToggleSummaryRow={toggleSummaryRow}
        allowGrouping={allowGrouping}
        groupConfigsCount={groupConfigs.length}
      />

      {/* Advanced Settings Panel */}
      <DataGridAdvancedSettings
        isOpen={showFilterPanel}
        filters={{}}
        filterOperator="AND"
        onApplyPreset={applyPreset}
        columns={columns}
        aggregationConfigs={aggregationConfigs}
        onAggregationConfigsChange={setAggregationConfigs}
        groupTemplates={groupTemplates}
        activeTemplateId={activeTemplateId}
        onTemplatesChange={setGroupTemplates}
        onActiveTemplateChange={setActiveTemplateId}
        groupFilters={groupFilters}
        onGroupFiltersChange={setGroupFilters}
        availableGroups={availableGroups}
        groupSortConfigs={groupSortConfigs}
        onSortConfigsChange={setGroupSortConfigs}
      />

      {/* Column Visibility Panel */}
      {showColumnPanel && (
        <ColumnVisibilityPanel
          columns={flatColumns}
          hiddenColumns={hiddenColumns}
          pinnedColumns={pinnedColumns}
          onHiddenColumnsChange={setHiddenColumns}
          onPinnedColumnsChange={setPinnedColumns}
          columnOrder={[]}
          onColumnOrderChange={() => {}}
          onDistributeWidths={handleDistributeWidths}
          onAutosizeColumns={handleAutosizeColumns}
        />
      )}

      {/* Grouping Panel */}
      {allowGrouping && (
        <div onDragLeave={handleGroupPanelDragLeave}>
          <GroupingPanel
            columns={columns}
            groupConfigs={groupConfigs}
            onGroupConfigsChange={setGroupConfigs}
            onDragOver={handleGroupPanelDragOver}
            onDrop={handleGroupPanelDrop}
            isDragOver={isDragOverGroupPanel}
            setHiddenColumns={setHiddenColumns}
          />
        </div>
      )}

      {/* Data Grid Table */}
      <DataGridTable
        columns={columns}
        headerRows={headerRows}
        paginatedData={paginatedData}
        groupConfigs={groupConfigs}
        allowSelection={allowSelection}
        allowColumnResize={allowColumnResize}
        allowColumnReorder={allowColumnReorder}
        showRowNumbers={showRowNumbers}
        showSummaryRow={showSummaryRow}
        compactMode={compactMode}
        showAllRows={showAllRows}
        selectedRows={selectedRows}
        filters={{}}
        pinnedColumns={pinnedColumns}
        columnWidths={{}}
        leftOffsets={leftOffsets}
        rightOffsets={rightOffsets}
        pinnedLeftColumns={pinnedLeftColumns}
        pinnedRightColumns={pinnedRightColumns}
        scrollableColumns={scrollableColumns}
        hiddenColumns={hiddenColumns}
        draggedColumn={draggedColumn}
        dragOverColumn={dragOverColumn}
        dragOverPosition={dragOverPosition}
        summaryData={summaryData}
        currentPage={currentPage}
        pageSize={pageSize}
        filteredData={filteredData}
        onSort={handleSort}
        onRowSelect={handleRowSelect}
        onSelectAll={handleSelectAll}
        onUpdateFilters={updateFilters}
        onToggleGroupExpansion={toggleGroupExpansion}
        onToggleAllRows={toggleAllRows}
        onColumnDragStart={handleColumnDragStart}
        onColumnDragOver={handleColumnDragOver}
        onColumnDragLeave={handleColumnDragLeave}
        onColumnDrop={handleColumnDrop}
        onColumnDragEnd={handleColumnDragEnd}
        onMouseDown={handleMouseDown}
        formatCellValue={formatCellValue}
        getFlatColumns={getFlatColumns}
      />

      <DataGridFooter
        pageSize={pageSize}
        setPageSize={setPageSize}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        filteredData={filteredData}
        totalPages={totalPages}
      />

      {/* Export Dialog */}
      {showExportDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <ExportOptions
            columns={columns}
            data={data}
            filteredData={filteredData}
            selectedRows={selectedRows}
            groupConfigs={groupConfigs}
            filters={{}}
            onExport={handleExport}
            onClose={() => setShowExportDialog(false)}
          />
        </div>
      )}

      {/* Keyboard Help Dialog */}
      <DataGridKeyboardHelp
        isOpen={showKeyboardHelp}
        onClose={() => setShowKeyboardHelp(false)}
        allowExport={allowExport}
        allowGrouping={allowGrouping}
      />
    </div>
  );
};

export default DataGrid;
