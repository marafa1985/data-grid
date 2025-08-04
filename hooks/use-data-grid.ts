"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";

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

interface GroupConfig {
  columnKey: string;
  title: string;
  sortDirection: "asc" | "desc";
  expanded: boolean;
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

interface UseDataGridProps {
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

export const useDataGrid = ({
  data,
  columns: initialColumns,
  pageSize: initialPageSize = 10,
  allowSelection = false,
  allowGrouping = false,
  allowExport = false,
  allowColumnResize = true,
  allowColumnReorder = false,
  onColumnOrderChange,
}: UseDataGridProps) => {
  // State management
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [columns, setColumns] = useState(initialColumns);
  const [columnOrder, setColumnOrder] = useState(() => {
    const getFlatColumns = (cols: Column[]): Column[] => {
      return cols.reduce((acc, col) => {
        if (col.columns) {
          return [...acc, ...getFlatColumns(col.columns)];
        }
        return [...acc, col];
      }, [] as Column[]);
    };
    return getFlatColumns(initialColumns).map((c) => c.key);
  });
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [filterOperator, setFilterOperator] = useState<"AND" | "OR">("AND");
  const [globalFilter, setGlobalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [groupConfigs, setGroupConfigs] = useState<any[]>([]);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});
  const [resizingColumn, setResizingColumn] = useState<string | null>(null);
  const [resizeStartX, setResizeStartX] = useState(0);
  const [resizeStartWidth, setResizeStartWidth] = useState(0);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [isDragOverGroupPanel, setIsDragOverGroupPanel] = useState(false);
  const [draggedColumn, setDraggedColumn] = useState<string | null>(null);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [filterHistory, setFilterHistory] = useState<any[]>([]);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [pinnedColumns, setPinnedColumns] = useState<
    Record<string, "left" | "right">
  >({});
  const [showColumnPanel, setShowColumnPanel] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [dragOverPosition, setDragOverPosition] = useState<
    "left" | "right" | null
  >(null);
  const [aggregationConfigs, setAggregationConfigs] = useState<any[]>([]);
  const [groupTemplates, setGroupTemplates] = useState<any[]>([]);
  const [activeTemplateId, setActiveTemplateId] = useState("default");
  const [groupFilters, setGroupFilters] = useState<any[]>([]);
  const [groupSortConfigs, setGroupSortConfigs] = useState<any[]>([]);
  const [showAllRows, setShowAllRows] = useState(true);
  const [showAllGroups, setShowAllGroups] = useState(true);
  const [showAllFilters, setShowAllFilters] = useState(true);
  const [showAllColumns, setShowAllColumns] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [showRowNumbers, setShowRowNumbers] = useState(false);
  const [showSummaryRow, setShowSummaryRow] = useState(false);
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false);

  const tableRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper functions
  const getFlatColumns = useCallback((cols: Column[]): Column[] => {
    return cols.reduce((acc, col) => {
      if (col.columns) {
        return [...acc, ...getFlatColumns(col.columns)];
      }
      return [...acc, col];
    }, [] as Column[]);
  }, []);

  const flatColumns = useMemo(
    () => getFlatColumns(columns),
    [columns, getFlatColumns]
  );

  const getHeaderRows = useCallback(
    (
      cols: Column[]
    ): { cell: Column; colSpan: number; rowSpan: number }[][] => {
      const maxDepth = (items: Column[]): number => {
        if (!items || items.length === 0) return 0;
        let depth = 1;
        for (const item of items) {
          if (item.columns) {
            depth = Math.max(depth, 1 + maxDepth(item.columns));
          }
        }
        return depth;
      };
      const depth = maxDepth(cols);
      const rows: { cell: Column; colSpan: number; rowSpan: number }[][] =
        Array.from({ length: depth }, () => []);

      const processColumns = (
        colsToProcess: Column[],
        currentDepth: number
      ) => {
        colsToProcess.forEach((col) => {
          const colSpan = col.columns ? getFlatColumns(col.columns).length : 1;
          const rowSpan = !col.columns ? depth - currentDepth : 1;
          rows[currentDepth].push({ cell: col, colSpan, rowSpan });
          if (col.columns) {
            processColumns(col.columns, currentDepth + 1);
          }
        });
      };
      processColumns(cols, 0);
      return rows;
    },
    [getFlatColumns]
  );

  const headerRows = useMemo(
    () => getHeaderRows(columns),
    [columns, getHeaderRows]
  );

  // Logic for column pinning
  const { pinnedLeftColumns, scrollableColumns, pinnedRightColumns } =
    useMemo(() => {
      const flatColsInOrder = columnOrder
        .map((key) => flatColumns.find((c) => c.key === key))
        .filter(Boolean) as Column[];
      const visibleCols = flatColsInOrder.filter(
        (c) => !hiddenColumns.has(c.key)
      );

      return {
        pinnedLeftColumns: visibleCols.filter(
          (c) => pinnedColumns[c.key] === "left"
        ),
        pinnedRightColumns: visibleCols.filter(
          (c) => pinnedColumns[c.key] === "right"
        ),
        scrollableColumns: visibleCols.filter((c) => !pinnedColumns[c.key]),
      };
    }, [columnOrder, flatColumns, hiddenColumns, pinnedColumns]);

  const leftOffsets = useMemo(() => {
    const offsets: Record<string, number> = {};
    let currentOffset = allowSelection ? 48 : 0;
    pinnedLeftColumns.forEach((col) => {
      offsets[col.key] = currentOffset;
      currentOffset += columnWidths[col.key] || col.width || 150;
    });
    return offsets;
  }, [pinnedLeftColumns, columnWidths, allowSelection]);

  const rightOffsets = useMemo(() => {
    const offsets: Record<string, number> = {};
    let currentOffset = 0;
    [...pinnedRightColumns].reverse().forEach((col) => {
      offsets[col.key] = currentOffset;
      currentOffset += columnWidths[col.key] || col.width || 150;
    });
    return offsets;
  }, [pinnedRightColumns, columnWidths]);

  // Utility functions
  const calculateAggregations = useCallback(
    (items: any[], aggregationConfigs: any[]) => {
      const aggregations: Record<string, number> = {};

      aggregationConfigs.forEach((config) => {
        if (!config.enabled) return;

        config.functions.forEach((func: string) => {
          const key = `${func}_${config.columnKey}`;

          switch (func) {
            case "sum":
              aggregations[key] = items.reduce(
                (acc, item) => acc + Number(item[config.columnKey] || 0),
                0
              );
              break;
            case "avg":
              const sum = items.reduce(
                (acc, item) => acc + Number(item[config.columnKey] || 0),
                0
              );
              aggregations[key] = items.length > 0 ? sum / items.length : 0;
              break;
            case "min":
              aggregations[key] = Math.min(
                ...items.map((item) =>
                  Number(item[config.columnKey] || Number.POSITIVE_INFINITY)
                )
              );
              break;
            case "max":
              aggregations[key] = Math.max(
                ...items.map((item) =>
                  Number(item[config.columnKey] || Number.NEGATIVE_INFINITY)
                )
              );
              break;
            case "count":
              aggregations[key] = items.length;
              break;
            case "uniqueCount":
              aggregations[key] = new Set(
                items.map((item) => item[config.columnKey])
              ).size;
              break;
            default:
              aggregations[key] = 0;
          }
        });
      });

      return aggregations;
    },
    []
  );

  const renderGroupTemplate = useCallback(
    (template: string, data: any): string => {
      try {
        let rendered = template.replace(/{{(.*?)}}/g, (match, key) => {
          const value = data[key.trim()];
          return value !== undefined ? String(value) : match;
        });

        rendered = rendered.replace(
          /{{#if (.*?)}}(.*?){{\/if}}/g,
          (match, condition, content) => {
            const conditionValue = data[condition.trim()];
            return conditionValue ? content : "";
          }
        );

        rendered = rendered.replace(
          /{{#each (.*?)}}(.*?){{\/each}}/g,
          (match, key, content) => {
            const array = data[key.trim()];
            if (Array.isArray(array)) {
              return array
                .map((item) => content.replace(/{{this}}/g, String(item)))
                .join("");
            }
            return "";
          }
        );

        return rendered;
      } catch (error) {
        console.error("Error rendering template:", error);
        return "Template Error";
      }
    },
    []
  );

  // Event handlers
  const formatCellValue = useCallback((value: any, type?: string) => {
    if (type === "currency") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(value);
    }
    if (type === "date") {
      return new Date(value).toLocaleDateString();
    }
    return value;
  }, []);

  const handleSort = useCallback((key: string) => {
    setSortConfig((current) => {
      if (current?.key === key) {
        return current.direction === "asc" ? { key, direction: "desc" } : null;
      }
      return { key, direction: "asc" };
    });
  }, []);

  const handleRowSelect = useCallback((id: number) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const updateFilters = useCallback(
    (newFilters: Record<string, any>) => {
      setFilters(newFilters);
      setCurrentPage(1);
      const newHistory = [
        ...filterHistory.slice(0, historyIndex + 1),
        { filters: newFilters, filterOperator, timestamp: Date.now() },
      ];
      setFilterHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [filterHistory, historyIndex, filterOperator]
  );

  const updateFilterOperator = useCallback(
    (operator: "AND" | "OR") => {
      setFilterOperator(operator);
      const newHistory = [
        ...filterHistory.slice(0, historyIndex + 1),
        { filters, filterOperator: operator, timestamp: Date.now() },
      ];
      setFilterHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [filterHistory, historyIndex, filters]
  );

  // Sorting logic
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  // Enhanced filtering logic with AND/OR support
  const filteredData = useMemo(() => {
    let filtered = sortedData;

    const activeFilters = Object.entries(filters).filter(
      ([_, value]) => value !== null && value !== undefined
    );

    if (activeFilters.length > 0) {
      filtered = filtered.filter((item) => {
        const filterResults = activeFilters.map(([key, filterValue]) => {
          const column = columns.find((col) => col.key === key);
          if (!column) return true;

          const itemValue = item[key];

          switch (column.filterType) {
            case "dateRange":
              if (filterValue.from || filterValue.to) {
                const itemDate = new Date(itemValue);
                const fromDate = filterValue.from
                  ? new Date(filterValue.from)
                  : null;
                const toDate = filterValue.to ? new Date(filterValue.to) : null;

                if (fromDate && itemDate < fromDate) return false;
                if (toDate && itemDate > toDate) return false;
              }
              return true;

            case "numberRange":
              if (
                filterValue.min !== undefined ||
                filterValue.max !== undefined
              ) {
                const numValue = Number(itemValue);
                if (filterValue.min !== undefined && numValue < filterValue.min)
                  return false;
                if (filterValue.max !== undefined && numValue > filterValue.max)
                  return false;
              }
              return true;

            case "multiSelect":
              if (filterValue.length > 0) {
                return filterValue.includes(String(itemValue));
              }
              return true;

            default:
              if (typeof filterValue === "string") {
                return String(itemValue)
                  .toLowerCase()
                  .includes(filterValue.toLowerCase());
              }
              return true;
          }
        });

        return filterOperator === "AND"
          ? filterResults.every(Boolean)
          : filterResults.some(Boolean);
      });
    }

    if (globalFilter) {
      filtered = filtered.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(globalFilter.toLowerCase())
        )
      );
    }

    return filtered;
  }, [sortedData, filters, globalFilter, columns, filterOperator]);

  const handleSelectAll = useCallback(() => {
    if (selectedRows.size === filteredData.length && filteredData.length > 0) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredData.map((item) => item.id)));
    }
  }, [selectedRows.size, filteredData]);

  // Advanced grouping logic
  const groupedData = useMemo(() => {
    if (groupConfigs.length === 0) return filteredData;

    const createGroupStructure = (
      items: any[],
      configs: GroupConfig[],
      level = 0
    ): GroupedDataItem[] => {
      if (level >= configs.length) {
        return items.map((item) => ({
          type: "item" as const,
          level,
          data: item,
        }));
      }

      const config = configs[level];
      const groups: Record<string, any[]> = {};

      items.forEach((item) => {
        const groupValue = String(item[config.columnKey] || "Ungrouped");
        if (!groups[groupValue]) {
          groups[groupValue] = [];
        }
        groups[groupValue].push(item);
      });

      const filteredGroups = Object.entries(groups).filter(
        ([groupValue, groupItems]) => {
          return groupFilters.every((filter) => {
            if (filter.groupLevel !== level) return true;

            switch (filter.filterType) {
              case "include":
                return filter.groupValue === groupValue;
              case "exclude":
                return filter.groupValue !== groupValue;
              case "minItems":
                return groupItems.length >= Number(filter.value);
              case "maxItems":
                return groupItems.length <= Number(filter.value);
              case "aggregation":
                if (
                  !filter.aggregationColumn ||
                  !filter.aggregationFunction ||
                  !filter.operator
                )
                  return true;
                const aggregations = calculateAggregations(groupItems, [
                  {
                    columnKey: filter.aggregationColumn,
                    functions: [filter.aggregationFunction],
                    enabled: true,
                  },
                ]);
                const aggValue =
                  aggregations[
                    `${filter.aggregationFunction}_${filter.aggregationColumn}`
                  ];
                const filterValue = Number(filter.value);

                switch (filter.operator) {
                  case "gt":
                    return aggValue > filterValue;
                  case "gte":
                    return aggValue >= filterValue;
                  case "lt":
                    return aggValue < filterValue;
                  case "lte":
                    return aggValue <= filterValue;
                  case "eq":
                    return aggValue === filterValue;
                  default:
                    return true;
                }
              default:
                return true;
            }
          });
        }
      );

      const sortedGroupEntries = filteredGroups.sort(
        ([aGroupValue, aItems], [bGroupValue, bItems]) => {
          for (const sortConfig of groupSortConfigs.sort(
            (a, b) => a.priority - b.priority
          )) {
            let aValue: any, bValue: any;

            switch (sortConfig.sortBy) {
              case "groupValue":
                aValue = aGroupValue;
                bValue = bGroupValue;
                break;
              case "itemCount":
                aValue = aItems.length;
                bValue = bItems.length;
                break;
              case "aggregation":
                if (
                  sortConfig.aggregationColumn &&
                  sortConfig.aggregationFunction
                ) {
                  const aAgg = calculateAggregations(aItems, [
                    {
                      columnKey: sortConfig.aggregationColumn,
                      functions: [sortConfig.aggregationFunction],
                      enabled: true,
                    },
                  ]);
                  const bAgg = calculateAggregations(bItems, [
                    {
                      columnKey: sortConfig.aggregationColumn,
                      functions: [sortConfig.aggregationFunction],
                      enabled: true,
                    },
                  ]);
                  aValue =
                    aAgg[
                      `${sortConfig.aggregationFunction}_${sortConfig.aggregationColumn}`
                    ];
                  bValue =
                    bAgg[
                      `${sortConfig.aggregationFunction}_${sortConfig.aggregationColumn}`
                    ];
                }
                break;
            }

            if (aValue !== bValue) {
              const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
              return sortConfig.direction === "asc" ? comparison : -comparison;
            }
          }

          return config.sortDirection === "asc"
            ? aGroupValue.localeCompare(bGroupValue)
            : bGroupValue.localeCompare(aGroupValue);
        }
      );

      const result: GroupedDataItem[] = [];

      sortedGroupEntries.forEach(([groupValue, groupItems]) => {
        const groupPath = [
          ...(level > 0 ? [] : []),
          `${config.columnKey}:${groupValue}`,
        ];
        const groupPathString = groupPath.join("|");

        const summaryData = calculateAggregations(
          groupItems,
          aggregationConfigs
        );

        const activeTemplate =
          [...groupTemplates, ...DEFAULT_TEMPLATES].find(
            (t) => t.id === activeTemplateId
          ) || DEFAULT_TEMPLATES[0];

        const templateData = {
          groupKey: config.title,
          groupValue,
          itemCount: groupItems.length,
          count: groupItems.length,
          ...summaryData,
        };

        result.push({
          type: "group" as const,
          level,
          groupKey: config.title,
          groupValue: renderGroupTemplate(
            activeTemplate.template,
            templateData
          ),
          itemCount: groupItems.length,
          isExpanded: expandedGroups.has(groupPathString) || config.expanded,
          summaryData,
          groupPath: [groupPathString],
        });

        if (expandedGroups.has(groupPathString) || config.expanded) {
          const childItems = createGroupStructure(
            groupItems,
            configs,
            level + 1
          );
          result.push(...childItems);
        }
      });

      return result;
    };

    return createGroupStructure(filteredData, groupConfigs);
  }, [
    filteredData,
    groupConfigs,
    expandedGroups,
    groupFilters,
    groupSortConfigs,
    aggregationConfigs,
    groupTemplates,
    activeTemplateId,
    calculateAggregations,
    renderGroupTemplate,
  ]);

  // Pagination logic
  const paginatedData = useMemo(() => {
    if (groupConfigs.length > 0) return groupedData;

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, pageSize, groupConfigs, groupedData]);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  // More event handlers
  const toggleGroupExpansion = useCallback((groupPath: string) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(groupPath)) {
        newSet.delete(groupPath);
      } else {
        newSet.add(groupPath);
      }
      return newSet;
    });
  }, []);

  const clearFilter = useCallback(
    (key: string) => {
      const newFilters = { ...filters };
      delete newFilters[key];
      updateFilters(newFilters);
    },
    [filters, updateFilters]
  );

  const clearAllFilters = useCallback(() => {
    updateFilters({});
  }, [updateFilters]);

  const applyPreset = useCallback(
    (preset: any) => {
      setFilters(preset.filters);
      setFilterOperator(preset.filterOperator);
      const newHistory = [
        ...filterHistory.slice(0, historyIndex + 1),
        {
          filters: preset.filters,
          filterOperator: preset.filterOperator,
          timestamp: Date.now(),
        },
      ];
      setFilterHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [filterHistory, historyIndex]
  );

  const availableGroups = useMemo(() => {
    return groupConfigs.map((config, index) => ({
      level: index,
      values: [
        ...new Set(
          filteredData.map((item) =>
            String(item[config.columnKey] || "Ungrouped")
          )
        ),
      ].sort(),
    }));
  }, [groupConfigs, filteredData]);

  const toggleAllRows = useCallback(() => {
    setShowAllRows(!showAllRows);
  }, [showAllRows]);

  const toggleAllGroups = useCallback(() => {
    const newShowAll = !showAllGroups;
    setShowAllGroups(newShowAll);

    if (newShowAll) {
      const allGroupPaths = new Set<string>();
      const collectGroupPaths = (items: GroupedDataItem[]) => {
        items.forEach((item) => {
          if (item.type === "group" && item.groupPath) {
            item.groupPath.forEach((path) => allGroupPaths.add(path));
          }
        });
      };
      collectGroupPaths(groupedData);
      setExpandedGroups(allGroupPaths);
    } else {
      setExpandedGroups(new Set());
    }
  }, [showAllGroups, groupedData]);

  const toggleAllColumns = useCallback(() => {
    const newShowAll = !showAllColumns;
    setShowAllColumns(newShowAll);

    if (newShowAll) {
      setHiddenColumns(new Set());
    } else {
      setHiddenColumns(new Set(flatColumns.map((col) => col.key)));
    }
  }, [showAllColumns, flatColumns]);

  const toggleAllFilters = useCallback(() => {
    const newShowAll = !showAllFilters;
    setShowAllFilters(newShowAll);

    if (!newShowAll) {
      setFilters({});
      setGlobalFilter("");
    }
  }, [showAllFilters]);

  const toggleCompactMode = useCallback(() => {
    setCompactMode(!compactMode);
  }, [compactMode]);

  const toggleRowNumbers = useCallback(() => {
    setShowRowNumbers(!showRowNumbers);
  }, [showRowNumbers]);

  const toggleSummaryRow = useCallback(() => {
    setShowSummaryRow(!showSummaryRow);
  }, [showSummaryRow]);

  // Calculate summary data for all visible rows
  const summaryData = useMemo(() => {
    if (!showSummaryRow) return null;

    const numericColumns = flatColumns.filter(
      (col) => col.type === "number" || col.type === "currency"
    );

    const summary: Record<string, any> = {};

    numericColumns.forEach((col) => {
      const values = filteredData.map((row) => Number(row[col.key]) || 0);
      summary[col.key] = {
        sum: values.reduce((acc, val) => acc + val, 0),
        avg:
          values.length > 0
            ? values.reduce((acc, val) => acc + val, 0) / values.length
            : 0,
        min: Math.min(...values),
        max: Math.max(...values),
        count: values.length,
      };
    });

    return summary;
  }, [filteredData, flatColumns, showSummaryRow]);

  // Handle column resizing
  const handleMouseDown = useCallback(
    (e: React.MouseEvent, columnKey: string) => {
      e.preventDefault();
      setResizingColumn(columnKey);
      setResizeStartX(e.clientX);
      setResizeStartWidth(columnWidths[columnKey] || 150);
    },
    [columnWidths]
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizingColumn) return;
      const diff = e.clientX - resizeStartX;
      const newWidth = Math.max(80, resizeStartWidth + diff);
      setColumnWidths((prev) => ({ ...prev, [resizingColumn]: newWidth }));
    };

    const handleMouseUp = () => {
      setResizingColumn(null);
    };

    if (resizingColumn) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [resizingColumn, resizeStartX, resizeStartWidth]);

  // Column width presets handlers
  const handleDistributeWidths = useCallback(() => {
    if (!tableRef.current) return;
    const totalWidth = tableRef.current.clientWidth;
    const availableWidth = totalWidth - (allowSelection ? 48 : 0);
    const visibleCols = flatColumns.filter((c) => !hiddenColumns.has(c.key));
    if (visibleCols.length === 0) return;
    const equalWidth = Math.floor(availableWidth / visibleCols.length);
    const newWidths: Record<string, number> = {};
    visibleCols.forEach((col) => {
      newWidths[col.key] = equalWidth;
    });
    setColumnWidths(newWidths);
  }, [flatColumns, hiddenColumns, allowSelection]);

  const handleAutosizeColumns = useCallback(() => {
    const newWidths: Record<string, number> = {};
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    ctx.font = "14px Arial";

    flatColumns.forEach((col) => {
      const headerWidth = ctx.measureText(col.title).width + 40;
      const dataSample = data.slice(0, 20).map((row: any) => row[col.key]);
      const dataWidth =
        Math.max(
          ...dataSample.map((val: any) => ctx.measureText(String(val)).width)
        ) + 24;
      newWidths[col.key] = Math.max(100, headerWidth, dataWidth);
    });
    setColumnWidths(newWidths);
  }, [flatColumns, data]);

  // Drag and drop handlers
  const handleColumnDragStart = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>, columnKey: string) => {
      if (pinnedColumns[columnKey]) {
        e.preventDefault();
        return;
      }
      setDraggedColumn(columnKey);
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", columnKey);

      if (e.currentTarget) {
        e.currentTarget.style.opacity = "0.5";
      }
    },
    [pinnedColumns]
  );

  const handleColumnDragOver = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>, columnKey: string) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";

      if (
        draggedColumn &&
        draggedColumn !== columnKey &&
        !pinnedColumns[columnKey]
      ) {
        const rect = e.currentTarget.getBoundingClientRect();
        const midpoint = rect.left + rect.width / 2;
        const position = e.clientX < midpoint ? "left" : "right";

        setDragOverColumn(columnKey);
        setDragOverPosition(position);
      }
    },
    [draggedColumn, pinnedColumns]
  );

  const handleColumnDrop = useCallback(
    (e: React.DragEvent, targetColumnKey: string) => {
      e.preventDefault();

      const sourceColumnKey = e.dataTransfer.getData("text/plain");
      if (
        !sourceColumnKey ||
        sourceColumnKey === targetColumnKey ||
        pinnedColumns[targetColumnKey]
      ) {
        setDraggedColumn(null);
        setDragOverColumn(null);
        setDragOverPosition(null);
        return;
      }

      const newOrder = [...columnOrder];
      const sourceIndex = newOrder.indexOf(sourceColumnKey);
      const targetIndex = newOrder.indexOf(targetColumnKey);

      if (sourceIndex !== -1 && targetIndex !== -1) {
        newOrder.splice(sourceIndex, 1);

        const adjustedTargetIndex =
          sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
        const insertIndex =
          dragOverPosition === "right"
            ? adjustedTargetIndex + 1
            : adjustedTargetIndex;

        newOrder.splice(insertIndex, 0, sourceColumnKey);

        const newColumns = [...columns];
        const [draggedCol] = newColumns.splice(sourceIndex, 1);
        newColumns.splice(targetIndex, 0, draggedCol);

        setColumns(newColumns);

        setColumnOrder(newOrder);

        setDraggedColumn(null);
        setDragOverColumn(null);
        setDragOverPosition(null);

        if (onColumnOrderChange) {
          onColumnOrderChange(newOrder);
        }
      }
    },
    [columnOrder, dragOverPosition, onColumnOrderChange, pinnedColumns]
  );

  const handleColumnDragEnd = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>) => {
      if (e.currentTarget) {
        e.currentTarget.style.opacity = "1";
      }

      setDraggedColumn(null);
      setDragOverColumn(null);
      setDragOverPosition(null);
    },
    []
  );

  const handleColumnDragLeave = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>) => {
      setDragOverColumn(null);
      setDragOverPosition(null);
    },
    []
  );

  // File operations
  const handleGroupPanelDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOverGroupPanel(true);
  }, []);

  const handleGroupPanelDragLeave = useCallback(() => {
    setIsDragOverGroupPanel(false);
  }, []);

  const handleGroupPanelDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOverGroupPanel(false);
      const columnKey = e.dataTransfer.getData("text/plain");
      const column = columns.find((col) => col.key === columnKey);

      if (
        column &&
        !groupConfigs.find((config) => config.columnKey === columnKey)
      ) {
        const newGroupConfig: GroupConfig = {
          columnKey: column.key,
          title: column.title,
          sortDirection: "asc",
          expanded: false,
        };
        setGroupConfigs([...groupConfigs, newGroupConfig]);
      }

      if (column?.key) {
        const flatColumnsSet = flatColumns
          .filter((col) => col.key === columnKey)
          .map((newCol) => newCol.key);
        setHiddenColumns(new Set(flatColumnsSet));
      }

      setDraggedColumn(null);
    },
    [columns, flatColumns, groupConfigs]
  );

  // File operations
  const handleFileImport = useCallback(
    (event: any) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          try {
            const importedData = JSON.parse(e.target.result);
            if (importedData && typeof importedData === "object") {
              setFilters(importedData.filters || {});
              setFilterOperator(importedData.filterOperator || "AND");
              const newHistory = [
                ...filterHistory.slice(0, historyIndex + 1),
                {
                  filters: importedData.filters || {},
                  filterOperator: importedData.filterOperator || "AND",
                  timestamp: Date.now(),
                },
              ];
              setFilterHistory(newHistory);
              setHistoryIndex(newHistory.length - 1);
            } else {
              alert("Invalid file format. Please upload a valid JSON file.");
            }
          } catch (error) {
            alert(
              "Error parsing file. Please ensure the file is a valid JSON."
            );
          }
        };
        reader.readAsText(file);
      }
    },
    [filterHistory, historyIndex]
  );

  const exportFilters = useCallback(() => {
    const exportData = {
      filters: filters,
      filterOperator: filterOperator,
    };
    const jsonContent = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "filters.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [filters, filterOperator]);

  const importFilters = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, []);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setFilters(filterHistory[historyIndex - 1].filters);
      setFilterOperator(filterHistory[historyIndex - 1].filterOperator);
    }
  }, [historyIndex, filterHistory]);

  const redo = useCallback(() => {
    if (historyIndex < filterHistory.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setFilters(filterHistory[historyIndex + 1].filters);
      setFilterOperator(filterHistory[historyIndex + 1].filterOperator);
    }
  }, [historyIndex, filterHistory]);

  const handleExport = useCallback(
    (config?: any) => {
      if (!config) {
        setShowExportDialog(true);
        return;
      }

      const csvData = [];
      if (config.includeHeaders) {
        csvData.push(columns.map((col) => col.title).join(","));
      }

      const dataToExport = config.includeSelectedRows
        ? filteredData.filter((row) => selectedRows.has(row.id))
        : filteredData;

      dataToExport.forEach((item) => {
        const rowValues = columns.map((col) => item[col.key]).join(",");
        csvData.push(rowValues);
      });

      const csvString = csvData.join("\n");
      const blob = new Blob([csvString], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.csv";
      a.click();
      URL.revokeObjectURL(url);
      setShowExportDialog(false);
    },
    [columns, filteredData, selectedRows]
  );

  // Enhanced keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case "a":
            e.preventDefault();
            handleSelectAll();
            break;
          case "f":
            e.preventDefault();
            setGlobalFilter("");
            setTimeout(() => {
              const searchInput = document.querySelector(
                'input[placeholder*="Search"]'
              ) as HTMLInputElement;
              searchInput?.focus();
            }, 100);
            break;
          case "e":
            e.preventDefault();
            if (allowExport) {
              setShowExportDialog(true);
            }
            break;
          case "z":
            e.preventDefault();
            if (e.shiftKey) {
              redo();
            } else {
              undo();
            }
            break;
          case "y":
            e.preventDefault();
            redo();
            break;
          case "/":
          case "?":
            e.preventDefault();
            setShowKeyboardHelp(true);
            break;
        }
      } else if (e.altKey) {
        switch (e.key.toLowerCase()) {
          case "c":
            e.preventDefault();
            setShowColumnPanel((p) => !p);
            break;
          case "f":
            e.preventDefault();
            setShowFilterPanel((p) => !p);
            break;
          case "g":
            e.preventDefault();
            if (allowGrouping) {
              if (groupConfigs.length > 0) {
                toggleAllGroups();
              }
            }
            break;
          case "r":
            e.preventDefault();
            setShowRowNumbers(!showRowNumbers);
            break;
          case "s":
            e.preventDefault();
            setShowSummaryRow(!showSummaryRow);
            break;
          case "m":
            e.preventDefault();
            setCompactMode(!compactMode);
            break;
          case "h":
            e.preventDefault();
            toggleAllRows();
            break;
          case "p":
            e.preventDefault();
            if (currentPage > 1) {
              setCurrentPage(currentPage - 1);
            }
            break;
          case "n":
            e.preventDefault();
            if (currentPage < totalPages) {
              setCurrentPage(currentPage + 1);
            }
            break;
          case "1":
            e.preventDefault();
            setCurrentPage(1);
            break;
          case "0":
            e.preventDefault();
            setCurrentPage(totalPages);
            break;
        }
      } else {
        switch (e.key) {
          case "Escape":
            setShowColumnPanel(false);
            setShowFilterPanel(false);
            setShowExportDialog(false);
            setShowKeyboardHelp(false);
            setSelectedRows(new Set());
            break;
          case "?":
            if (!e.shiftKey) break;
            e.preventDefault();
            setShowKeyboardHelp(true);
            break;
          case "j":
            e.preventDefault();
            if (currentPage < totalPages) {
              setCurrentPage(currentPage + 1);
            }
            break;
          case "k":
            e.preventDefault();
            if (currentPage > 1) {
              setCurrentPage(currentPage - 1);
            }
            break;
          case "Home":
            e.preventDefault();
            setCurrentPage(1);
            break;
          case "End":
            e.preventDefault();
            setCurrentPage(totalPages);
            break;
          case "Delete":
          case "Backspace":
            e.preventDefault();
            clearAllFilters();
            break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    handleSelectAll,
    allowExport,
    undo,
    redo,
    showColumnPanel,
    showFilterPanel,
    allowGrouping,
    groupConfigs.length,
    toggleAllGroups,
    showRowNumbers,
    showSummaryRow,
    compactMode,
    toggleAllRows,
    currentPage,
    totalPages,
    clearAllFilters,
  ]);

  return {
    // State
    pageSize,
    setPageSize,
    columns,
    columnOrder,
    sortConfig,
    filters,
    filterOperator,
    globalFilter,
    setGlobalFilter,
    currentPage,
    setCurrentPage,
    selectedRows,
    groupConfigs,
    setGroupConfigs,
    expandedGroups,
    columnWidths,
    resizingColumn,
    showFilterPanel,
    setShowFilterPanel,
    isDragOverGroupPanel,
    draggedColumn,
    historyIndex,
    filterHistory,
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
    allowColumnResize,
    allowColumnReorder,

    // Computed values
    flatColumns,
    headerRows,
    pinnedLeftColumns,
    pinnedRightColumns,
    scrollableColumns,
    leftOffsets,
    rightOffsets,
    sortedData,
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
  };
};

// Default templates
const DEFAULT_TEMPLATES = [
  {
    id: "default",
    name: "Default",
    template: "{{groupKey}}: {{groupValue}} ({{itemCount}} items)",
    style: "default",
  },
  {
    id: "compact",
    name: "Compact",
    template: "{{groupValue}} ({{itemCount}})",
    style: "compact",
  },
  {
    id: "detailed",
    name: "Detailed",
    template:
      "{{groupKey}}: {{groupValue}} | {{itemCount}} items | Total: {{sum_salary}} | Avg: {{avg_salary}}",
    style: "detailed",
  },
];
