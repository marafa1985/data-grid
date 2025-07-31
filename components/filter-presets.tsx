"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Save, Trash2, Star } from "lucide-react"

interface FilterPreset {
  id: string
  name: string
  filters: Record<string, any>
  filterOperator: "AND" | "OR"
  createdAt: string
}

interface FilterPresetsProps {
  currentFilters: Record<string, any>
  currentFilterOperator: "AND" | "OR"
  onApplyPreset: (preset: FilterPreset) => void
}

export function FilterPresets({ currentFilters, currentFilterOperator, onApplyPreset }: FilterPresetsProps) {
  const [presets, setPresets] = useState<FilterPreset[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("dataGridFilterPresets")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })
  const [newPresetName, setNewPresetName] = useState("")
  const [selectedPreset, setSelectedPreset] = useState<string>("")

  const savePreset = () => {
    if (!newPresetName.trim()) return

    const newPreset: FilterPreset = {
      id: Date.now().toString(),
      name: newPresetName.trim(),
      filters: currentFilters,
      filterOperator: currentFilterOperator,
      createdAt: new Date().toISOString(),
    }

    const updatedPresets = [...presets, newPreset]
    setPresets(updatedPresets)
    localStorage.setItem("dataGridFilterPresets", JSON.stringify(updatedPresets))
    setNewPresetName("")
  }

  const deletePreset = (id: string) => {
    const updatedPresets = presets.filter((preset) => preset.id !== id)
    setPresets(updatedPresets)
    localStorage.setItem("dataGridFilterPresets", JSON.stringify(updatedPresets))
    if (selectedPreset === id) {
      setSelectedPreset("")
    }
  }

  const applyPreset = (preset: FilterPreset) => {
    onApplyPreset(preset)
    setSelectedPreset(preset.id)
  }

  const hasActiveFilters = Object.values(currentFilters).some((value) => value !== null && value !== undefined)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Filter Presets</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Save Current Filters */}
        {hasActiveFilters && (
          <div className="space-y-2">
            <Label className="text-xs">Save Current Filters</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Preset name..."
                value={newPresetName}
                onChange={(e) => setNewPresetName(e.target.value)}
                className="text-sm"
              />
              <Button size="sm" onClick={savePreset} disabled={!newPresetName.trim()}>
                <Save className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Apply Presets */}
        {presets.length > 0 && (
          <div className="space-y-2">
            <Label className="text-xs">Apply Preset</Label>
            <Select value={selectedPreset} onValueChange={setSelectedPreset}>
              <SelectTrigger className="text-sm">
                <SelectValue placeholder="Choose a preset..." />
              </SelectTrigger>
              <SelectContent>
                {presets.map((preset) => (
                  <SelectItem key={preset.id} value={preset.id}>
                    <div className="flex items-center gap-2">
                      <Star className="h-3 w-3" />
                      {preset.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedPreset && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    const preset = presets.find((p) => p.id === selectedPreset)
                    if (preset) applyPreset(preset)
                  }}
                  className="flex-1"
                >
                  Apply
                </Button>
                <Button size="sm" variant="destructive" onClick={() => deletePreset(selectedPreset)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Preset List */}
        {presets.length > 0 && (
          <div className="space-y-2">
            <Label className="text-xs">Saved Presets ({presets.length})</Label>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {presets.map((preset) => (
                <div key={preset.id} className="flex items-center justify-between text-xs p-2 bg-muted/50 rounded">
                  <div>
                    <div className="font-medium">{preset.name}</div>
                    <div className="text-muted-foreground">
                      {Object.keys(preset.filters).length} filters • {preset.filterOperator}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {new Date(preset.createdAt).toLocaleDateString()}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
