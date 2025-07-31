"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Calculator, TrendingUp, TrendingDown, Hash, Target } from "lucide-react"

interface Column {
  key: string
  title: string
  type?: "text" | "number" | "date" | "currency"
}

interface AggregationConfig {
  columnKey: string
  functions: string[]
  enabled: boolean
}

interface GroupAggregationsProps {
  columns: Column[]
  aggregationConfigs: AggregationConfig[]
  onAggregationConfigsChange: (configs: AggregationConfig[]) => void
}

const AGGREGATION_FUNCTIONS = [
  { key: "count", label: "Count", icon: Hash, description: "Number of items" },
  { key: "sum", label: "Sum", icon: Calculator, description: "Total sum", numericOnly: true },
  { key: "avg", label: "Average", icon: Target, description: "Average value", numericOnly: true },
  { key: "min", label: "Minimum", icon: TrendingDown, description: "Minimum value", numericOnly: true },
  { key: "max", label: "Maximum", icon: TrendingUp, description: "Maximum value", numericOnly: true },
  { key: "median", label: "Median", icon: Target, description: "Median value", numericOnly: true },
  { key: "stddev", label: "Std Dev", icon: Calculator, description: "Standard deviation", numericOnly: true },
]

export function GroupAggregations({ columns, aggregationConfigs, onAggregationConfigsChange }: GroupAggregationsProps) {
  const [selectedColumn, setSelectedColumn] = useState<string>("")

  const numericColumns = columns.filter((col) => col.type === "number" || col.type === "currency")
  const allColumns = columns

  const addAggregationConfig = () => {
    if (!selectedColumn) return

    const existingConfig = aggregationConfigs.find((config) => config.columnKey === selectedColumn)
    if (existingConfig) return

    const newConfig: AggregationConfig = {
      columnKey: selectedColumn,
      functions: ["count"],
      enabled: true,
    }

    onAggregationConfigsChange([...aggregationConfigs, newConfig])
    setSelectedColumn("")
  }

  const updateAggregationConfig = (columnKey: string, updates: Partial<AggregationConfig>) => {
    const newConfigs = aggregationConfigs.map((config) =>
      config.columnKey === columnKey ? { ...config, ...updates } : config,
    )
    onAggregationConfigsChange(newConfigs)
  }

  const removeAggregationConfig = (columnKey: string) => {
    const newConfigs = aggregationConfigs.filter((config) => config.columnKey !== columnKey)
    onAggregationConfigsChange(newConfigs)
  }

  const toggleFunction = (columnKey: string, functionKey: string) => {
    const config = aggregationConfigs.find((c) => c.columnKey === columnKey)
    if (!config) return

    const newFunctions = config.functions.includes(functionKey)
      ? config.functions.filter((f) => f !== functionKey)
      : [...config.functions, functionKey]

    updateAggregationConfig(columnKey, { functions: newFunctions })
  }

  const getAvailableFunctions = (columnKey: string) => {
    const column = columns.find((col) => col.key === columnKey)
    const isNumeric = column?.type === "number" || column?.type === "currency"

    return AGGREGATION_FUNCTIONS.filter((func) => !func.numericOnly || isNumeric)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Calculator className="h-4 w-4" />
          Group Aggregations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add New Aggregation */}
        <div className="flex gap-2">
          <Select value={selectedColumn} onValueChange={setSelectedColumn}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Select column to aggregate..." />
            </SelectTrigger>
            <SelectContent>
              {allColumns
                .filter((col) => !aggregationConfigs.find((config) => config.columnKey === col.key))
                .map((col) => (
                  <SelectItem key={col.key} value={col.key}>
                    {col.title} ({col.type || "text"})
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
          <Button size="sm" onClick={addAggregationConfig} disabled={!selectedColumn}>
            Add
          </Button>
        </div>

        {/* Existing Aggregations */}
        {aggregationConfigs.length > 0 && (
          <div className="space-y-3">
            {aggregationConfigs.map((config) => {
              const column = columns.find((col) => col.key === config.columnKey)
              const availableFunctions = getAvailableFunctions(config.columnKey)

              return (
                <div key={config.columnKey} className="border rounded-lg p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={config.enabled}
                        onCheckedChange={(checked) => updateAggregationConfig(config.columnKey, { enabled: !!checked })}
                      />
                      <Label className="font-medium">{column?.title}</Label>
                      <Badge variant="outline" className="text-xs">
                        {column?.type || "text"}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAggregationConfig(config.columnKey)}
                      className="text-destructive hover:text-destructive"
                    >
                      Remove
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {availableFunctions.map((func) => {
                      const Icon = func.icon
                      return (
                        <div key={func.key} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${config.columnKey}-${func.key}`}
                            checked={config.functions.includes(func.key)}
                            onCheckedChange={() => toggleFunction(config.columnKey, func.key)}
                            disabled={!config.enabled}
                          />
                          <Label
                            htmlFor={`${config.columnKey}-${func.key}`}
                            className="text-sm flex items-center gap-1 cursor-pointer"
                          >
                            <Icon className="h-3 w-3" />
                            {func.label}
                          </Label>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {aggregationConfigs.length === 0 && (
          <div className="text-center text-muted-foreground text-sm py-4">
            No aggregations configured. Add columns above to calculate group summaries.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
