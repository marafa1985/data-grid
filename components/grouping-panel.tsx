"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronUp, ChevronDown, X, GripVertical } from "lucide-react"

interface Column {
  key: string
  title: string
  sortable?: boolean
  filterable?: boolean
  width?: number
  type?: "text" | "number" | "date" | "currency"
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect"
}

interface GroupConfig {
  columnKey: string
  title: string
  sortDirection: "asc" | "desc"
  expanded: boolean
}

interface GroupingPanelProps {
  columns: Column[]
  groupConfigs: GroupConfig[]
  onGroupConfigsChange: (configs: GroupConfig[]) => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent) => void
  isDragOver: boolean
}

export function GroupingPanel({
  columns,
  groupConfigs,
  onGroupConfigsChange,
  onDragOver,
  onDrop,
  isDragOver,
}: GroupingPanelProps) {
  const [draggedGroupIndex, setDraggedGroupIndex] = useState<number | null>(null)

  const updateGroupConfig = (index: number, updates: Partial<GroupConfig>) => {
    const newConfigs = [...groupConfigs]
    newConfigs[index] = { ...newConfigs[index], ...updates }
    onGroupConfigsChange(newConfigs)
  }

  const removeGroup = (index: number) => {
    const newConfigs = groupConfigs.filter((_, i) => i !== index)
    onGroupConfigsChange(newConfigs)
  }

  const handleGroupDragStart = (e: React.DragEvent, index: number) => {
    setDraggedGroupIndex(index)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", `group-${index}`)

    // Create custom drag image
    const dragImage = document.createElement("div")
    dragImage.textContent = groupConfigs[index].title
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
    `
    document.body.appendChild(dragImage)
    e.dataTransfer.setDragImage(dragImage, 0, 0)

    setTimeout(() => document.body.removeChild(dragImage), 0)
  }

  const handleGroupDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleGroupDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    const dragData = e.dataTransfer.getData("text/plain")

    if (dragData.startsWith("group-") && draggedGroupIndex !== null) {
      const newConfigs = [...groupConfigs]
      const [draggedGroup] = newConfigs.splice(draggedGroupIndex, 1)
      newConfigs.splice(dropIndex, 0, draggedGroup)
      onGroupConfigsChange(newConfigs)
    }

    setDraggedGroupIndex(null)
  }

  const toggleAllGroups = (expanded: boolean) => {
    const newConfigs = groupConfigs.map((config) => ({ ...config, expanded }))
    onGroupConfigsChange(newConfigs)
  }

  return (
    <Card className={`p-4 transition-all duration-200 ${isDragOver ? "border-primary bg-primary/5" : ""}`}>
      <div
        className={`min-h-16 border-2 border-dashed rounded-lg p-3 transition-all duration-200 ${
          isDragOver
            ? "border-primary bg-primary/10 shadow-lg"
            : groupConfigs.length > 0
              ? "border-muted bg-muted/20"
              : "border-muted-foreground/30"
        }`}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {groupConfigs.length === 0 ? (
          <div className="flex items-center justify-center h-10 text-muted-foreground text-sm">
            {isDragOver ? (
              <div className="flex items-center gap-2 text-primary font-medium">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span>Drop column here to group</span>
              </div>
            ) : (
              <span>Drag a column header here to group by that column</span>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {/* Group Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Grouped by:</span>
                <Badge variant="outline">
                  {groupConfigs.length} column{groupConfigs.length !== 1 ? "s" : ""}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => toggleAllGroups(true)} className="text-xs">
                  <ChevronDown className="h-3 w-3 mr-1" />
                  Expand All
                </Button>
                <Button variant="ghost" size="sm" onClick={() => toggleAllGroups(false)} className="text-xs">
                  <ChevronUp className="h-3 w-3 mr-1" />
                  Collapse All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // Toggle all group expansion states
                    const allExpanded = groupConfigs.every((config) => config.expanded)
                    const newConfigs = groupConfigs.map((config) => ({ ...config, expanded: !allExpanded }))
                    onGroupConfigsChange(newConfigs)
                  }}
                  className="text-xs"
                >
                  Toggle All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onGroupConfigsChange([])}
                  className="text-xs text-destructive hover:text-destructive"
                >
                  Clear All
                </Button>
              </div>
            </div>

            {/* Group Items */}
            <div className="flex flex-wrap gap-2">
              {groupConfigs.map((config, index) => (
                <div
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
                  <GripVertical className="h-4 w-4 text-muted-foreground cursor-move opacity-60 hover:opacity-100 transition-opacity" />

                  <span className="text-sm font-medium">{config.title}</span>

                  <div className="flex items-center gap-1">
                    <Select
                      value={config.sortDirection}
                      onValueChange={(value: "asc" | "desc") => updateGroupConfig(index, { sortDirection: value })}
                    >
                      <SelectTrigger className="h-6 w-16 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asc">
                          <div className="flex items-center gap-1">
                            <ChevronUp className="h-3 w-3" />
                            <span>Asc</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="desc">
                          <div className="flex items-center gap-1">
                            <ChevronDown className="h-3 w-3" />
                            <span>Desc</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => updateGroupConfig(index, { expanded: !config.expanded })}
                      title={config.expanded ? "Collapse groups" : "Expand groups"}
                    >
                      {config.expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                      onClick={() => removeGroup(index)}
                      title="Remove grouping"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}

              {/* Drop zone for reordering */}
              {isDragOver && (
                <div className="flex items-center justify-center h-10 px-4 border-2 border-dashed border-primary rounded-lg bg-primary/5">
                  <span className="text-primary text-sm font-medium">Drop here</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
