import React, { useState } from "react";
import { GroupConfig } from "../GroupingPanel";
import { Button } from "@/components/ui/button";
import { ChevronUp, ChevronDown, X } from "lucide-react";

type GroupItemsProps = {
  groupConfigs: GroupConfig[];
  isDragOver: boolean;
  onGroupConfigsChange: (configs: GroupConfig[]) => void;
  setHiddenColumns: React.Dispatch<React.SetStateAction<Set<string>>>;
};

export const GroupItems = ({
  groupConfigs,
  isDragOver,
  onGroupConfigsChange,
  setHiddenColumns,
}: GroupItemsProps) => {
  const [draggedGroupIndex, setDraggedGroupIndex] = useState<number | null>(
    null
  );

  const updateGroupConfig = (index: number, updates: Partial<GroupConfig>) => {
    const newConfigs = [...groupConfigs];
    newConfigs[index] = { ...newConfigs[index], ...updates };
    onGroupConfigsChange(newConfigs);
  };

  const removeGroup = (index: number, columnKey: string) => {
    const newConfigs = groupConfigs.filter((_, i) => i !== index);
    setHiddenColumns((prev) => {
      prev.delete(columnKey);
      return prev;
    });
    onGroupConfigsChange(newConfigs);
  };

  const handleGroupDragStart = (e: React.DragEvent, index: number) => {
    setDraggedGroupIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `group-${index}`);

    // Create custom drag image
    const dragImage = document.createElement("div");
    dragImage.textContent = groupConfigs[index].title;
    dragImage.style.cssText = `
      position: absolute;
      top: -1000px;
      background: white;
      border: 1px solid #ccc;
      padding: 8px 12px;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      font-size: 14px;
      z-index: 1000;
    `;
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);

    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleGroupDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleGroupDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    const dragData = e.dataTransfer.getData("text/plain");

    if (dragData.startsWith("group-") && draggedGroupIndex !== null) {
      const newConfigs = [...groupConfigs];
      const [draggedGroup] = newConfigs.splice(draggedGroupIndex, 1);
      newConfigs.splice(dropIndex, 0, draggedGroup);
      onGroupConfigsChange(newConfigs);
    }

    setDraggedGroupIndex(null);
  };
  return (
    <ul className="flex flex-wrap gap-2">
      {groupConfigs.map((config, index) => (
        <li
          key={`${config.columnKey}-${index}`}
          className={`flex items-center gap-2 bg-background border rounded-lg p-2 transition-all duration-200 cursor-move ${
            draggedGroupIndex === index
              ? "opacity-50 scale-95 shadow-lg"
              : "hover:shadow-md hover:border-primary/50"
          }`}
          draggable
          onDragStart={(e) => handleGroupDragStart(e, index)}
          onDragOver={(e) => handleGroupDragOver(e, index)}
          onDrop={(e) => handleGroupDrop(e, index)}
        >
          <span className="text-sm font-medium">{config.title}</span>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              title={"Sort groups"}
              onClick={() => {
                if (config.sortDirection === "desc") {
                  updateGroupConfig(index, { sortDirection: "asc" });
                } else {
                  updateGroupConfig(index, { sortDirection: "desc" });
                }
              }}
            >
              {config.sortDirection === "desc" ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 text-destructive hover:text-destructive"
              onClick={() => removeGroup(index, config.columnKey)}
              title="Remove grouping"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </li>
      ))}

      {/* Drop zone for reordering */}
      {isDragOver && (
        <div className="flex items-center justify-center h-10 px-4 border-2 border-dashed border-primary rounded-lg bg-primary/5">
          <span className="text-primary text-sm font-medium">Drop here</span>
        </div>
      )}
    </ul>
  );
};
