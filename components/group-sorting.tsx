"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, ArrowUp, ArrowDown, Trash2 } from "lucide-react"

interface GroupSortConfig {
  id: string
  sortBy: "groupValue" | "itemCount" | "aggregation"
  direction: "asc" | "desc"
  aggregationColumn?: string
  aggregationFunction?: string
  priority: number
}

interface GroupSortingProps {
  sortConfigs: GroupSortConfig[]
  onSortConfigsChange: (configs: GroupSortConfig[]) => void
  columns: Array<{ key: string; title: string; type?: string }>
}

export function GroupSorting({ sortConfigs, onSortConfigsChange, columns }: GroupSortingProps) {
  const [newSort, setNewSort] = useState<Partial<GroupSortConfig>>({
    sortBy: "groupValue",
    direction: "asc",
  })

  const addSortConfig = () => {
    if (!newSort.sortBy) return

    const config: GroupSortConfig = {
      id: Date.now().toString(),
      sortBy: newSort.sortBy,
      direction: newSort.direction || "asc",
      aggregationColumn: newSort.aggregationColumn,
      aggregationFunction: newSort.aggregationFunction,
      priority: sortConfigs.length,
    }

    onSortConfigsChange([...sortConfigs, config])
    setNewSort({ sortBy: "groupValue", direction: "asc" })
  }

  const removeSortConfig = (id: string) => {
    const newConfigs = sortConfigs.filter((c) => c.id !== id)
    // Reorder priorities
    const reorderedConfigs = newConfigs.map((config, index) => ({ ...config, priority: index }))
    onSortConfigsChange(reorderedConfigs)
  }

  const updateSortConfig = (id: string, updates: Partial<GroupSortConfig>) => {
    const newConfigs = sortConfigs.map((config) => (config.id === id ? { ...config, ...updates } : config))
    onSortConfigsChange(newConfigs)
  }

  const moveSortConfig = (id: string, direction: "up" | "down") => {
    const currentIndex = sortConfigs.findIndex((c) => c.id === id)
    if (currentIndex === -1) return

    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1
    if (newIndex < 0 || newIndex >= sortConfigs.length) return

    const newConfigs = [...sortConfigs]
    const [movedConfig] = newConfigs.splice(currentIndex, 1)
    newConfigs.splice(newIndex, 0, movedConfig)

    // Update priorities
    const reorderedConfigs = newConfigs.map((config, index) => ({ ...config, priority: index }))
    onSortConfigsChange(reorderedConfigs)
  }

  const getSortDescription = (config: GroupSortConfig) => {
    let description = ""

    switch (config.sortBy) {
      case "groupValue":
        description = "Group Value"
        break
      case "itemCount":
        description = "Item Count"
        break
      case "aggregation":
        description = `${config.aggregationFunction}(${config.aggregationColumn})`
        break
    }

    return `${description} (${config.direction.toUpperCase()})`
  }

  const numericColumns = columns.filter((col) => col.type === "number" || col.type === "currency")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4" />
          Group Sorting
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add New Sort */}
        <div className="space-y-3 p-3 border rounded-lg">
          <Label className="text-sm font-medium">Add Sort Criteria</Label>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">Sort By</Label>
              <Select
                value={newSort.sortBy || "groupValue"}
                onValueChange={(value: GroupSortConfig["sortBy"]) => setNewSort({ ...newSort, sortBy: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="groupValue">Group Value</SelectItem>
                  <SelectItem value="itemCount">Item Count</SelectItem>
                  <SelectItem value="aggregation">Aggregation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-xs">Direction</Label>
              <Select
                value={newSort.direction || "asc"}
                onValueChange={(value: "asc" | "desc") => setNewSort({ ...newSort, direction: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="asc">
                    <div className="flex items-center gap-1">
                      <ArrowUp className="h-3 w-3" />
                      Ascending
                    </div>
                  </SelectItem>
                  <SelectItem value="desc">
                    <div className="flex items-center gap-1">
                      <ArrowDown className="h-3 w-3" />
                      Descending
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {newSort.sortBy === "aggregation" && (
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Column</Label>
                <Select
                  value={newSort.aggregationColumn || ""}
                  onValueChange={(value) => setNewSort({ ...newSort, aggregationColumn: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select column..." />
                  </SelectTrigger>
                  <SelectContent>
                    {numericColumns.map((col) => (
                      <SelectItem key={col.key} value={col.key}>
                        {col.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs">Function</Label>
                <Select
                  value={newSort.aggregationFunction || ""}
                  onValueChange={(value) => setNewSort({ ...newSort, aggregationFunction: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select function..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sum">Sum</SelectItem>
                    <SelectItem value="avg">Average</SelectItem>
                    <SelectItem value="min">Minimum</SelectItem>
                    <SelectItem value="max">Maximum</SelectItem>
                    <SelectItem value="count">Count</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <Button
            onClick={addSortConfig}
            size="sm"
            className="w-full"
            disabled={newSort.sortBy === "aggregation" && (!newSort.aggregationColumn || !newSort.aggregationFunction)}
          >
            Add Sort
          </Button>
        </div>

        {/* Active Sort Configs */}
        {sortConfigs.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Sort Order ({sortConfigs.length})</Label>
            <div className="space-y-2">
              {sortConfigs
                .sort((a, b) => a.priority - b.priority)
                .map((config, index) => (
                  <div key={config.id} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {index + 1}
                      </Badge>
                      <span className="text-sm">{getSortDescription(config)}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => moveSortConfig(config.id, "up")}
                        disabled={index === 0}
                        title="Move up"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => moveSortConfig(config.id, "down")}
                        disabled={index === sortConfigs.length - 1}
                        title="Move down"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          updateSortConfig(config.id, {
                            direction: config.direction === "asc" ? "desc" : "asc",
                          })
                        }
                        title="Toggle direction"
                      >
                        {config.direction === "asc" ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSortConfig(config.id)}
                        className="text-destructive hover:text-destructive"
                        title="Remove"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {sortConfigs.length === 0 && (
          <div className="text-center text-muted-foreground text-sm py-4">
            No group sorting configured. Groups will be sorted by their natural order.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
