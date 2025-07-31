"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CalendarIcon, X } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

interface Column {
  key: string
  title: string
  sortable?: boolean
  filterable?: boolean
  width?: number
  type?: "text" | "number" | "date" | "currency"
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect"
  filterOptions?: string[]
}

interface AdvancedFilterProps {
  column: Column
  value: any
  onChange: (value: any) => void
  data: any[]
}

export function AdvancedFilter({ column, value, onChange, data }: AdvancedFilterProps) {
  const filterType = column.filterType || "text"
  const [fromDate, setFromDate] = useState<Date | undefined>(value?.from ? new Date(value.from) : undefined)
  const [toDate, setToDate] = useState<Date | undefined>(value?.to ? new Date(value.to) : undefined)
  const [minValue, setMinValue] = useState(value?.min?.toString() || "")
  const [maxValue, setMaxValue] = useState(value?.max?.toString() || "")
  const selectedValues = value || []

  // Get unique values for multi-select filters
  const uniqueValues = useMemo(() => {
    if (filterType !== "multiSelect") return []

    const values = data.map((item) => String(item[column.key])).filter(Boolean)
    return [...new Set(values)].sort()
  }, [data, column.key, filterType])

  const clearFilter = () => {
    onChange(null)
  }

  const updateDateRange = (from?: Date, to?: Date) => {
    const newValue = {
      from: from ? format(from, "yyyy-MM-dd") : null,
      to: to ? format(to, "yyyy-MM-dd") : null,
    }

    if (!newValue.from && !newValue.to) {
      onChange(null)
    } else {
      onChange(newValue)
    }
  }

  const updateNumberRange = (min: string, max: string) => {
    const newValue: any = {}

    if (min !== "") newValue.min = Number(min)
    if (max !== "") newValue.max = Number(max)

    if (Object.keys(newValue).length === 0) {
      onChange(null)
    } else {
      onChange(newValue)
    }
  }

  const toggleValue = (val: string) => {
    const newSelected = selectedValues.includes(val)
      ? selectedValues.filter((v: string) => v !== val)
      : [...selectedValues, val]

    onChange(newSelected.length > 0 ? newSelected : null)
  }

  const selectAll = () => {
    onChange(uniqueValues)
  }

  const clearAll = () => {
    onChange(null)
  }

  const renderTextFilter = () => (
    <div className="space-y-2">
      <Label>Filter by {column.title}</Label>
      <Input
        placeholder={`Search ${column.title}...`}
        value={value || ""}
        onChange={(e) => onChange(e.target.value || null)}
      />
      {value && (
        <Button variant="outline" size="sm" onClick={clearFilter} className="w-full bg-transparent">
          <X className="h-4 w-4 mr-2" />
          Clear Filter
        </Button>
      )}
    </div>
  )

  const renderDateRangeFilter = () => (
    <div className="space-y-4">
      <Label>Filter by {column.title} Range</Label>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs text-muted-foreground">From</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {fromDate ? format(fromDate, "MMM dd, yyyy") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={fromDate}
                onSelect={(date) => {
                  setFromDate(date)
                  updateDateRange(date, toDate)
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <Label className="text-xs text-muted-foreground">To</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {toDate ? format(toDate, "MMM dd, yyyy") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={toDate}
                onSelect={(date) => {
                  setToDate(date)
                  updateDateRange(fromDate, date)
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {(fromDate || toDate) && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setFromDate(undefined)
            setToDate(undefined)
            clearFilter()
          }}
          className="w-full"
        >
          <X className="h-4 w-4 mr-2" />
          Clear Date Range
        </Button>
      )}
    </div>
  )

  const renderNumberRangeFilter = () => (
    <div className="space-y-4">
      <Label>Filter by {column.title} Range</Label>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs text-muted-foreground">Min</Label>
          <Input
            type="number"
            placeholder="Min value"
            value={minValue}
            onChange={(e) => {
              setMinValue(e.target.value)
              updateNumberRange(e.target.value, maxValue)
            }}
          />
        </div>

        <div>
          <Label className="text-xs text-muted-foreground">Max</Label>
          <Input
            type="number"
            placeholder="Max value"
            value={maxValue}
            onChange={(e) => {
              setMaxValue(e.target.value)
              updateNumberRange(minValue, e.target.value)
            }}
          />
        </div>
      </div>

      {(minValue || maxValue) && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setMinValue("")
            setMaxValue("")
            clearFilter()
          }}
          className="w-full"
        >
          <X className="h-4 w-4 mr-2" />
          Clear Range
        </Button>
      )}
    </div>
  )

  const renderMultiSelectFilter = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>Filter by {column.title}</Label>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={selectAll}>
            All
          </Button>
          <Button variant="ghost" size="sm" onClick={clearAll}>
            None
          </Button>
        </div>
      </div>

      <ScrollArea className="h-48">
        <div className="space-y-2">
          {uniqueValues.map((val) => (
            <div key={val} className="flex items-center space-x-2">
              <Checkbox
                id={`filter-${column.key}-${val}`}
                checked={selectedValues.includes(val)}
                onCheckedChange={() => toggleValue(val)}
              />
              <Label htmlFor={`filter-${column.key}-${val}`} className="text-sm font-normal cursor-pointer flex-1">
                {val}
              </Label>
            </div>
          ))}
        </div>
      </ScrollArea>

      {selectedValues.length > 0 && (
        <div className="text-xs text-muted-foreground">
          {selectedValues.length} of {uniqueValues.length} selected
        </div>
      )}
    </div>
  )

  switch (filterType) {
    case "dateRange":
      return renderDateRangeFilter()
    case "numberRange":
      return renderNumberRangeFilter()
    case "multiSelect":
      return renderMultiSelectFilter()
    default:
      return renderTextFilter()
  }
}
