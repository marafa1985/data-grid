"use client";

import type React from "react";

import { GroupControls } from "./components/GroupControls";
import { GroupItems } from "./components/GroupItems";
import { NoGrouping } from "./components/NoGrouping";

interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect";
}

export interface GroupConfig {
  columnKey: string;
  title: string;
  sortDirection: "asc" | "desc";
  expanded: boolean;
}

interface GroupingPanelProps {
  columns: Column[];
  groupConfigs: GroupConfig[];
  onGroupConfigsChange: (configs: GroupConfig[]) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  isDragOver: boolean;
  setHiddenColumns: React.Dispatch<React.SetStateAction<Set<string>>>;
}

export function GroupingPanel({
  columns,
  groupConfigs,
  onGroupConfigsChange,
  onDragOver,
  onDrop,
  isDragOver,
  setHiddenColumns,
}: GroupingPanelProps) {
  const draggingStyle = () => {
    if (isDragOver) return "border-primary bg-primary/10 shadow-lg";
    if (groupConfigs.length > 0) return "border-muted bg-muted/20";
    return "border-muted-foreground/30";
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg transition-all duration-200 ${draggingStyle()}`}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {groupConfigs.length === 0 ? (
        <NoGrouping isDragOver={isDragOver} />
      ) : (
        <div className="flex flex-row-reverse items-center justify-between p-1">
          <GroupControls
            groupConfigs={groupConfigs}
            onGroupConfigsChange={onGroupConfigsChange}
            setHiddenColumns={setHiddenColumns}
          />

          <GroupItems
            groupConfigs={groupConfigs}
            isDragOver={isDragOver}
            onGroupConfigsChange={onGroupConfigsChange}
            setHiddenColumns={setHiddenColumns}
          />
        </div>
      )}
    </div>
  );
}
