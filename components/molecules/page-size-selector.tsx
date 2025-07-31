"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

interface PageSizeSelectorProps {
  value: number
  onChange: (value: number) => void
  options?: number[]
  label?: string
}

export function PageSizeSelector({
  value,
  onChange,
  options = [5, 10, 25, 50, 100, 250, 500],
  label = "Rows per page:",
}: PageSizeSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <Label className="text-sm whitespace-nowrap">{label}</Label>
      <Select value={value.toString()} onValueChange={(val) => onChange(Number(val))}>
        <SelectTrigger className="w-20">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option.toString()}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
