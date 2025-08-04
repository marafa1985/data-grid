"use client";

import type React from "react";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { AdvancedFilter } from "@/components/advanced-filter";
import { GroupRow } from "@/components/group-row";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Settings,
  Eye,
  ChevronsUpDown,
  EyeOff,
  X,
} from "lucide-react";
import { FilterSummaryPanel } from "@/components/filter-summary-panel";
import { FilterPresets } from "@/components/filter-presets";
import { GroupingPanel } from "@/components/organisms/GroupingPanel/GroupingPanel";
import { GroupAggregations } from "@/components/group-aggregations";
import { GroupTemplates } from "@/components/group-templates";
import { GroupFiltering } from "@/components/group-filtering";
import { GroupSorting } from "@/components/group-sorting";
import { ExportOptions } from "@/components/export-options";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ColumnVisibilityPanel } from "@/components/column-visibility-panel";

// Enhanced Column interface
interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect";
  filterOptions?: string[];
  columns?: Column[]; // For grouped headers
  render?: (row: any) => React.ReactNode; // For custom cell rendering
}

interface GroupConfig {
  columnKey: string;
  title: string;
  sortDirection: "asc" | "desc";
  expanded: boolean;
}

interface AggregationConfig {
  columnKey: string;
  functions: string[];
  enabled: boolean;
}

interface GroupTemplate {
  id: string;
  name: string;
  template: string;
  style: "default" | "compact" | "detailed" | "custom";
  customCSS?: string;
}

interface GroupFilter {
  id: string;
  groupLevel: number;
  groupValue: string;
  filterType: "include" | "exclude" | "minItems" | "maxItems" | "aggregation";
  value: string | number;
  aggregationColumn?: string;
  aggregationFunction?: string;
  operator?: "gt" | "lt" | "eq" | "gte" | "lte";
}

interface GroupSortConfig {
  id: string;
  sortBy: "groupValue" | "itemCount" | "aggregation";
  direction: "asc" | "desc";
  aggregationColumn?: string;
  aggregationFunction?: string;
  priority: number;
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

interface FilterPreset {
  id: string;
  name: string;
  filters: Record<string, any>;
  filterOperator: "AND" | "OR";
  createdAt: string;
}

interface FilterHistoryEntry {
  filters: Record<string, any>;
  filterOperator: "AND" | "OR";
  timestamp: number;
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

// Move this BEFORE the DataGrid component definition
const DEFAULT_TEMPLATES: GroupTemplate[] = [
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

const DataGrid = ({
  data,
  columns: initialColumns,
  pageSize: initialPageSize = 10,
  allowSelection = false,
  allowGrouping = false,
  allowExport = false,
  allowColumnResize = false,
  allowColumnReorder = false,
  onColumnOrderChange,
}: DataGridProps) => {
  // State management
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [columns, setColumns] = useState(initialColumns);
  const [columnOrder, setColumnOrder] = useState(() =>
    initialColumns.map((c: any) => c.key)
  );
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

  const orderedVisibleColumns = [
    ...pinnedLeftColumns,
    ...scrollableColumns,
    ...pinnedRightColumns,
  ];

  const leftOffsets = useMemo(() => {
    const offsets: Record<string, number> = {};
    let currentOffset = allowSelection ? 48 : 0; // Checkbox width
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
        // Replace standard placeholders
        let rendered = template.replace(/{{(.*?)}}/g, (match, key) => {
          const value = data[key.trim()];
          return value !== undefined ? String(value) : match;
        });

        // Handle conditional logic ({{#if key}} ... {{/if}})
        rendered = rendered.replace(
          /{{#if (.*?)}}(.*?){{\/if}}/g,
          (match, condition, content) => {
            const conditionValue = data[condition.trim()];
            return conditionValue ? content : "";
          }
        );

        // Handle iteration ({{#each key}} ... {{/each}}) - simplified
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

    // Apply column filters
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
              // Text filter
              if (typeof filterValue === "string") {
                return String(itemValue)
                  .toLowerCase()
                  .includes(filterValue.toLowerCase());
              }
              return true;
          }
        });

        // Apply AND/OR logic
        return filterOperator === "AND"
          ? filterResults.every(Boolean)
          : filterResults.some(Boolean);
      });
    }

    // Apply global filter
    if (globalFilter) {
      filtered = filtered.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(globalFilter.toLowerCase())
        )
      );
    }

    return filtered;
  }, [sortedData, filters, globalFilter, columns, filterOperator]);

  // Now we can define handleSelectAll since filteredData is available
  const handleSelectAll = useCallback(() => {
    if (selectedRows.size === filteredData.length && filteredData.length > 0) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredData.map((item) => item.id)));
    }
  }, [selectedRows.size, filteredData]);

  // Advanced grouping logic with multi-level support and enhanced features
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

      // Group items by current level
      items.forEach((item) => {
        const groupValue = String(item[config.columnKey] || "Ungrouped");
        if (!groups[groupValue]) {
          groups[groupValue] = [];
        }
        groups[groupValue].push(item);
      });

      // Apply group filters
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

      // Sort groups based on group sort configs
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

          // Default sort by group value if no sort configs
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

        // Calculate enhanced summary data with all aggregations
        const summaryData = calculateAggregations(
          groupItems,
          aggregationConfigs
        );

        // Get active template
        const activeTemplate =
          [...groupTemplates, ...DEFAULT_TEMPLATES].find(
            (t) => t.id === activeTemplateId
          ) || DEFAULT_TEMPLATES[0];

        // Prepare template data
        const templateData = {
          groupKey: config.title,
          groupValue,
          itemCount: groupItems.length,
          count: groupItems.length,
          ...summaryData,
        };

        // Add group header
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

        // Add group content if expanded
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
    (preset: FilterPreset) => {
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
      // Expand all groups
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
      // Collapse all groups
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
    ctx.font = "14px Arial"; // Match table font

    flatColumns.forEach((col) => {
      const headerWidth = ctx.measureText(col.title).width + 40; // Add padding
      // Simple sampling for data width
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
  // Fix the handleColumnDragStart function
  const handleColumnDragStart = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>, columnKey: string) => {
      if (pinnedColumns[columnKey]) {
        e.preventDefault();
        return;
      }
      setDraggedColumn(columnKey);
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", columnKey);

      // Add visual feedback
      if (e.currentTarget) {
        e.currentTarget.style.opacity = "0.5";
      }
    },
    [pinnedColumns]
  );

  // Fix the handleColumnDragOver function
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

  // Fix the handleColumnDrop function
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

      // Update column order
      const newOrder = [...columnOrder];
      const sourceIndex = newOrder.indexOf(sourceColumnKey);
      const targetIndex = newOrder.indexOf(targetColumnKey);

      if (sourceIndex !== -1 && targetIndex !== -1) {
        // Remove source column
        newOrder.splice(sourceIndex, 1);

        // Calculate new target index after removal
        const adjustedTargetIndex =
          sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
        const insertIndex =
          dragOverPosition === "right"
            ? adjustedTargetIndex + 1
            : adjustedTargetIndex;

        // Insert at new position
        newOrder.splice(insertIndex, 0, sourceColumnKey);

        // Update state
        setColumnOrder(newOrder);

        // Call callback if provided
        if (onColumnOrderChange) {
          onColumnOrderChange(newOrder);
        }
      }

      setDraggedColumn(null);
      setDragOverColumn(null);
      setDragOverPosition(null);
    },
    [columnOrder, dragOverPosition, onColumnOrderChange, pinnedColumns]
  );

  // Fix the handleColumnDragEnd function
  const handleColumnDragEnd = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>) => {
      // Reset visual feedback
      if (e.currentTarget) {
        e.currentTarget.style.opacity = "1";
      }

      setDraggedColumn(null);
      setDragOverColumn(null);
      setDragOverPosition(null);
    },
    []
  );

  // Add missing handleColumnDragLeave function
  const handleColumnDragLeave = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>) => {
      // Clear drag over state when leaving a column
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
          expanded: true,
        };
        setGroupConfigs([...groupConfigs, newGroupConfig]);
      }

      setDraggedColumn(null);
    },
    [columns, groupConfigs]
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

      // Simple CSV export for now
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
      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // Ctrl/Cmd + key combinations
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case "a":
            e.preventDefault();
            handleSelectAll();
            break;
          case "f":
            e.preventDefault();
            setGlobalFilter("");
            // Focus the search input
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
      }
      // Alt + key combinations
      else if (e.altKey) {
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
              // Toggle first group expansion if groups exist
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
            // Go to previous page
            if (currentPage > 1) {
              setCurrentPage(currentPage - 1);
            }
            break;
          case "n":
            e.preventDefault();
            // Go to next page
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
      }
      // Single key shortcuts (no modifiers)
      else {
        switch (e.key) {
          case "Escape":
            setShowColumnPanel(false);
            setShowFilterPanel(false);
            setShowExportDialog(false);
            setShowKeyboardHelp(false);
            // Clear selection
            setSelectedRows(new Set());
            break;
          case "?":
            if (!e.shiftKey) break;
            e.preventDefault();
            setShowKeyboardHelp(true);
            break;
          case "j":
            e.preventDefault();
            // Navigate down (next page)
            if (currentPage < totalPages) {
              setCurrentPage(currentPage + 1);
            }
            break;
          case "k":
            e.preventDefault();
            // Navigate up (previous page)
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
            // Clear all filters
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

  return (
    <div className="space-y-4">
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
        filters={filters}
        columns={columns}
        onClearFilter={clearFilter}
        onClearAllFilters={clearAllFilters}
        onExportFilters={exportFilters}
        onImportFilters={importFilters}
        onUndo={undo}
        onRedo={redo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < filterHistory.length - 1}
        filterOperator={filterOperator}
        onFilterOperatorChange={updateFilterOperator}
      />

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

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search all columns..."
              value={globalFilter}
              onChange={(e: any) => setGlobalFilter(e.target.value)}
              className="pl-8 w-64"
            />
          </div>

          {/* Add Page Size Control */}
          <div className="flex items-center gap-2">
            <Label className="text-sm whitespace-nowrap">Rows per page:</Label>
            <Select
              value={pageSize.toString()}
              onValueChange={(value) => {
                setPageSize(Number(value));
                setCurrentPage(1); // Reset to first page when changing page size
              }}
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
          {/* Show/Hide All Controls */}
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
                    onClick={toggleAllRows}
                    className="h-6 px-2"
                  >
                    {showAllRows ? "Hide" : "Show"}
                  </Button>
                </div>

                {groupConfigs.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">All Groups</span>
                    <Button
                      variant={showAllGroups ? "default" : "outline"}
                      size="sm"
                      onClick={toggleAllGroups}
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
                    onClick={toggleAllColumns}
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
                    onClick={toggleAllFilters}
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
                    onClick={toggleCompactMode}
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
                    onClick={toggleRowNumbers}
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
                    onClick={toggleSummaryRow}
                    className="h-6 px-2"
                  >
                    {showSummaryRow ? "Hide" : "Show"}
                  </Button>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowColumnPanel(!showColumnPanel)}
          >
            <Eye className="h-4 w-4 mr-2" />
            Columns
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilterPanel(!showFilterPanel)}
          >
            <Settings className="h-4 w-4 mr-2" />
            Advanced Settings
          </Button>

          {allowExport && (
            <Button variant="outline" onClick={() => handleExport()}>
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          )}

          {selectedRows.size > 0 && (
            <Badge variant="secondary">{selectedRows.size} selected</Badge>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowKeyboardHelp(true)}
            title="Keyboard shortcuts (?)"
          >
            <span className="text-lg">?</span>
          </Button>
        </div>
      </div>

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
              onAggregationConfigsChange={setAggregationConfigs}
            />
          </TabsContent>

          <TabsContent value="templates">
            <GroupTemplates
              templates={groupTemplates}
              activeTemplateId={activeTemplateId}
              onTemplatesChange={setGroupTemplates}
              onActiveTemplateChange={setActiveTemplateId}
            />
          </TabsContent>

          <TabsContent value="filtering">
            <GroupFiltering
              groupFilters={groupFilters}
              onGroupFiltersChange={setGroupFilters}
              availableGroups={availableGroups}
              columns={columns}
            />
          </TabsContent>

          <TabsContent value="sorting">
            <GroupSorting
              sortConfigs={groupSortConfigs}
              onSortConfigsChange={setGroupSortConfigs}
              columns={columns}
            />
          </TabsContent>
        </Tabs>
      )}

      {/* Column Visibility Panel */}
      {showColumnPanel && (
        <ColumnVisibilityPanel
          columns={flatColumns}
          hiddenColumns={hiddenColumns}
          pinnedColumns={pinnedColumns}
          onHiddenColumnsChange={setHiddenColumns}
          onPinnedColumnsChange={setPinnedColumns}
          columnOrder={columnOrder}
          onColumnOrderChange={setColumnOrder}
          onDistributeWidths={handleDistributeWidths}
          onAutosizeColumns={handleAutosizeColumns}
        />
      )}

      {/* Data Grid */}
      <div
        className="border rounded-lg overflow-auto data-grid-container"
        ref={tableRef}
      >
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
                      onCheckedChange={handleSelectAll}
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
                          ? (e) => handleColumnDragStart(e, cell.key)
                          : undefined
                      }
                      onDragOver={
                        canDrop
                          ? (e) => handleColumnDragOver(e, cell.key)
                          : undefined
                      }
                      onDragLeave={canDrop ? handleColumnDragLeave : undefined}
                      onDrop={
                        canDrop
                          ? (e) => handleColumnDrop(e, cell.key)
                          : undefined
                      }
                      onDragEnd={canDrag ? handleColumnDragEnd : undefined}
                      className={`text-left p-3 font-medium relative group border-b border-r bg-muted/50 transition-all duration-200
                        ${isPinned ? "sticky z-20" : ""}
                        ${isLastLeftPinned ? "border-r-2 border-r-primary" : ""}
                        ${
                          isFirstRightPinned
                            ? "border-l-2 border-l-primary"
                            : ""
                        }
                        ${isDragging ? "opacity-50 scale-95" : ""}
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
                        width:
                          colSpan === 1 ? columnWidths[cell.key] : undefined,
                        left:
                          isPinned === "left"
                            ? leftOffsets[cell.key]
                            : undefined,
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
                            onClick={() => handleSort(cell.key)}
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
                                    updateFilters({
                                      ...filters,
                                      [cell.key]: value,
                                    })
                                  }
                                  data={data}
                                />
                              </div>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                      {allowColumnResize && colSpan === 1 && (
                        <div
                          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 z-30"
                          onMouseDown={(e) => handleMouseDown(e, cell.key)}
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
                    <Button variant="outline" size="sm" onClick={toggleAllRows}>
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
                      onToggle={() => toggleGroupExpansion(item.groupPath![0])}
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
                            onCheckedChange={() => handleRowSelect(row.id)}
                          />
                        </td>
                      )}
                      {orderedVisibleColumns.map((column) => {
                        const isPinned = pinnedColumns[column.key];
                        const isLastLeftPinned =
                          isPinned === "left" &&
                          pinnedLeftColumns[pinnedLeftColumns.length - 1]
                            ?.key === column.key;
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
                          isFirstRightPinned
                            ? "border-l-2 border-l-primary"
                            : ""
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
                        onCheckedChange={() => handleRowSelect(row.id)}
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
                    <span className="text-xs text-muted-foreground">
                      Summary
                    </span>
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
                            ? leftOffsets[column.key] +
                              (showRowNumbers ? 60 : 0)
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
                                {formatCellValue(
                                  columnSummary.sum,
                                  column.type
                                )}
                              </div>
                              <div>
                                Avg:{" "}
                                {formatCellValue(
                                  columnSummary.avg,
                                  column.type
                                )}
                              </div>
                            </>
                          ) : column.type === "number" ? (
                            <>
                              <div>
                                Sum: {columnSummary.sum.toLocaleString()}
                              </div>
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

      {/* Pagination */}
      {groupConfigs.length === 0 && totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * pageSize + 1} to{" "}
            {Math.min(currentPage * pageSize, filteredData.length)} of{" "}
            {filteredData.length} entries ({pageSize} per page)
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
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
            onExport={handleExport}
            onClose={() => setShowExportDialog(false)}
          />
        </div>
      )}

      {/* Keyboard Help Dialog */}
      {showKeyboardHelp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background border rounded-lg shadow-lg max-w-4xl w-full max-h-[80vh] overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Keyboard Shortcuts</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowKeyboardHelp(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* General Actions */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">General</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Show help</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        ?
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Close dialogs/Clear selection</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Esc
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Focus search</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Ctrl+F
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Clear all filters</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Del
                      </kbd>
                    </div>
                  </div>
                </div>

                {/* Selection */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Selection</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Select/Deselect all</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Ctrl+A
                      </kbd>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">
                    Navigation
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Next page</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        J
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Previous page</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        K
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>First page</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Home
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Last page</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        End
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Next page (Alt)</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+N
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Previous page (Alt)</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+P
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>First page (Alt)</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+1
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Last page (Alt)</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+0
                      </kbd>
                    </div>
                  </div>
                </div>

                {/* Panels */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Panels</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Toggle columns panel</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+C
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Toggle filters panel</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+F
                      </kbd>
                    </div>
                    {allowExport && (
                      <div className="flex justify-between">
                        <span>Open export dialog</span>
                        <kbd className="px-2 py-1 bg-muted rounded text-xs">
                          Ctrl+E
                        </kbd>
                      </div>
                    )}
                  </div>
                </div>

                {/* View Options */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">
                    View Options
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Toggle compact mode</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+M
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Toggle row numbers</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+R
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Toggle summary row</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+S
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Toggle all rows</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Alt+H
                      </kbd>
                    </div>
                    {allowGrouping && (
                      <div className="flex justify-between">
                        <span>Toggle all groups</span>
                        <kbd className="px-2 py-1 bg-muted rounded text-xs">
                          Alt+G
                        </kbd>
                      </div>
                    )}
                  </div>
                </div>

                {/* History */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">History</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Undo filter changes</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Ctrl+Z
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Redo filter changes</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Ctrl+Y
                      </kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>Redo filter changes (Alt)</span>
                      <kbd className="px-2 py-1 bg-muted rounded text-xs">
                        Ctrl+Shift+Z
                      </kbd>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">Tips:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>
                    • Keyboard shortcuts don't work when typing in input fields
                  </li>
                  <li>
                    • Use{" "}
                    <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                      Ctrl
                    </kbd>{" "}
                    (or{" "}
                    <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                      Cmd
                    </kbd>{" "}
                    on Mac) for system-level actions
                  </li>
                  <li>
                    • Use{" "}
                    <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                      Alt
                    </kbd>{" "}
                    for application-specific actions
                  </li>
                  <li>
                    • Press{" "}
                    <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                      ?
                    </kbd>{" "}
                    anytime to show this help
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataGrid;
