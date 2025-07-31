"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { FilterX, Target } from "lucide-react"

interface GroupFilter {
  id: string
  groupLevel: number
  groupValue: string
  filterType: "include" | "exclude" | "minItems" | "maxItems" | "aggregation"
  value: string | number
  aggregationColumn?: string
  aggregationFunction?: string
  operator?: "gt" | "lt" | "eq" | "gte" | "lte"
}

interface GroupFilteringProps {
  groupFilters: GroupFilter[]
  onGroupFiltersChange: (filters: GroupFilter[]) => void
  availableGroups: Array<{ level: number; values: string[] }>
  columns: Array<{ key: string; title: string; type?: string }>
}

export function GroupFiltering({ groupFilters, onGroupFiltersChange, availableGroups, columns }: GroupFilteringProps) {
  const [newFilter, setNewFilter] = useState<Partial<GroupFilter>>({
    groupLevel: 0,
    filterType: "include",
    value: "",
  })

  const addGroupFilter = () => {
    if (!newFilter.groupValue || newFilter.value === undefined) return

    const filter: GroupFilter = {
      id: Date.now().toString(),
      groupLevel: newFilter.groupLevel || 0,
      groupValue: newFilter.groupValue,
      filterType: newFilter.filterType || "include",
      value: newFilter.value,
      aggregationColumn: newFilter.aggregationColumn,
      aggregationFunction: newFilter.aggregationFunction,
      operator: newFilter.operator,
    }

    onGroupFiltersChange([...groupFilters, filter])
    setNewFilter({ groupLevel: 0, filterType: "include", value: "" })
  }

  const removeGroupFilter = (id: string) => {
    onGroupFiltersChange(groupFilters.filter((f) => f.id !== id))
  }

  const clearAllFilters = () => {
    onGroupFiltersChange([])
  }

  const getFilterDescription = (filter: GroupFilter) => {
    switch (filter.filterType) {
      case "include":
        return `Show only "${filter.groupValue}" groups`
      case "exclude":
        return `Hide "${filter.groupValue}" groups`
      case "minItems":
        return `Groups with at least ${filter.value} items`
      case "maxItems":
        return `Groups with at most ${filter.value} items`
      case "aggregation":
        return `Groups where ${filter.aggregationFunction}(${filter.aggregationColumn}) ${filter.operator} ${filter.value}`
      default:
        return "Unknown filter"
    }
  }

  const numericColumns = columns.filter((col) => col.type === "number" || col.type === "currency")

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Target className="h-4 w-4" />
            Group Filtering
          </CardTitle>
          {groupFilters.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-destructive">
              <FilterX className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add New Filter */}
        <div className="space-y-3 p-3 border rounded-lg">
          <Label className="text-sm font-medium">Add Group Filter</Label>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">Group Level</Label>
              <Select
                value={newFilter.groupLevel?.toString() || "0"}
                onValueChange={(value) => setNewFilter({ ...newFilter, groupLevel: Number.parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableGroups.map((group, index) => (
                    <SelectItem key={index} value={index.toString()}>
                      Level {index + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-xs">Filter Type</Label>
              <Select
                value={newFilter.filterType || "include"}
                onValueChange={(value: GroupFilter["filterType"]) => setNewFilter({ ...newFilter, filterType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="include">Include Groups</SelectItem>
                  <SelectItem value="exclude">Exclude Groups</SelectItem>
                  <SelectItem value="minItems">Min Items</SelectItem>
                  <SelectItem value="maxItems">Max Items</SelectItem>
                  <SelectItem value="aggregation">Aggregation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {(newFilter.filterType === "include" || newFilter.filterType === "exclude") && (
            <div className="space-y-1">
              <Label className="text-xs">Group Value</Label>
              <Select
                value={newFilter.groupValue || ""}
                onValueChange={(value) => setNewFilter({ ...newFilter, groupValue: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select group value..." />
                </SelectTrigger>
                <SelectContent>
                  {availableGroups[newFilter.groupLevel || 0]?.values.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {(newFilter.filterType === "minItems" || newFilter.filterType === "maxItems") && (
            <div className="space-y-1">
              <Label className="text-xs">Item Count</Label>
              <Input
                type="number"
                placeholder="Enter number..."
                value={newFilter.value?.toString() || ""}
                onChange={(e) => setNewFilter({ ...newFilter, value: Number.parseInt(e.target.value) || 0 })}
              />
            </div>
          )}

          {newFilter.filterType === "aggregation" && (
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Column</Label>
                <Select
                  value={newFilter.aggregationColumn || ""}
                  onValueChange={(value) => setNewFilter({ ...newFilter, aggregationColumn: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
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
                  value={newFilter.aggregationFunction || ""}
                  onValueChange={(value) => setNewFilter({ ...newFilter, aggregationFunction: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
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

              <div className="space-y-1">
                <Label className="text-xs">Operator</Label>
                <Select
                  value={newFilter.operator || ""}
                  onValueChange={(value: GroupFilter["operator"]) => setNewFilter({ ...newFilter, operator: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gt">{">"}</SelectItem>
                    <SelectItem value="gte">{">="}</SelectItem>
                    <SelectItem value="lt">{"<"}</SelectItem>
                    <SelectItem value="lte">{"<="}</SelectItem>
                    <SelectItem value="eq">{"="}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {newFilter.filterType === "aggregation" && (
            <div className="space-y-1">
              <Label className="text-xs">Value</Label>
              <Input
                type="number"
                placeholder="Enter value..."
                value={newFilter.value?.toString() || ""}
                onChange={(e) => setNewFilter({ ...newFilter, value: Number.parseFloat(e.target.value) || 0 })}
              />
            </div>
          )}

          <Button onClick={addGroupFilter} size="sm" className="w-full">
            Add Filter
          </Button>
        </div>

        {/* Active Filters */}
        {groupFilters.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Active Group Filters ({groupFilters.length})</Label>
            <div className="space-y-2">
              {groupFilters.map((filter) => (
                <div key={filter.id} className="flex items-center justify-between p-2 bg-muted rounded">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      Level {filter.groupLevel + 1}
                    </Badge>
                    <span className="text-sm">{getFilterDescription(filter)}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeGroupFilter(filter.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <FilterX className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {groupFilters.length === 0 && (
          <div className="text-center text-muted-foreground text-sm py-4">
            No group filters applied. Add filters above to show/hide specific groups.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
