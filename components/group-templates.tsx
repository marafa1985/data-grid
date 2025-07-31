"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, Code, Save, Trash2, Palette } from "lucide-react"

interface GroupTemplate {
  id: string
  name: string
  template: string
  style: "default" | "compact" | "detailed" | "custom"
  customCSS?: string
}

interface GroupTemplatesProps {
  templates: GroupTemplate[]
  activeTemplateId: string
  onTemplatesChange: (templates: GroupTemplate[]) => void
  onActiveTemplateChange: (templateId: string) => void
}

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
    template: "{{groupKey}}: {{groupValue}} | {{itemCount}} items | Total: {{sum_salary}} | Avg: {{avg_salary}}",
    style: "detailed",
  },
]

export function GroupTemplates({
  templates,
  activeTemplateId,
  onTemplatesChange,
  onActiveTemplateChange,
}: GroupTemplatesProps) {
  const [newTemplate, setNewTemplate] = useState<Partial<GroupTemplate>>({
    name: "",
    template: "",
    style: "custom",
    customCSS: "",
  })
  const [previewData] = useState({
    groupKey: "Department",
    groupValue: "Development",
    itemCount: 15,
    sum_salary: 1275000,
    avg_salary: 85000,
    min_salary: 65000,
    max_salary: 120000,
    count: 15,
  })

  const allTemplates = [...DEFAULT_TEMPLATES, ...templates]

  const saveTemplate = () => {
    if (!newTemplate.name || !newTemplate.template) return

    const template: GroupTemplate = {
      id: Date.now().toString(),
      name: newTemplate.name,
      template: newTemplate.template,
      style: newTemplate.style || "custom",
      customCSS: newTemplate.customCSS,
    }

    onTemplatesChange([...templates, template])
    setNewTemplate({ name: "", template: "", style: "custom", customCSS: "" })
  }

  const deleteTemplate = (id: string) => {
    const updatedTemplates = templates.filter((t) => t.id !== id)
    onTemplatesChange(updatedTemplates)
    if (activeTemplateId === id) {
      onActiveTemplateChange("default")
    }
  }

  const renderTemplate = (template: string, data: any) => {
    let rendered = template
    Object.entries(data).forEach(([key, value]) => {
      const placeholder = `{{${key}}}`
      rendered = rendered.replace(new RegExp(placeholder, "g"), String(value))
    })
    return rendered
  }

  const getTemplateVariables = () => [
    "{{groupKey}} - The column name being grouped by",
    "{{groupValue}} - The value of the group",
    "{{itemCount}} - Number of items in the group",
    "{{count}} - Same as itemCount",
    "{{sum_columnName}} - Sum of a numeric column",
    "{{avg_columnName}} - Average of a numeric column",
    "{{min_columnName}} - Minimum value of a column",
    "{{max_columnName}} - Maximum value of a column",
    "{{median_columnName}} - Median value of a column",
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Palette className="h-4 w-4" />
          Group Templates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="select" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="select">Select Template</TabsTrigger>
            <TabsTrigger value="create">Create Template</TabsTrigger>
            <TabsTrigger value="help">Help</TabsTrigger>
          </TabsList>

          <TabsContent value="select" className="space-y-4">
            <div className="space-y-2">
              <Label>Active Template</Label>
              <Select value={activeTemplateId} onValueChange={onActiveTemplateChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {allTemplates.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      <div className="flex items-center gap-2">
                        <span>{template.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {template.style}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Preview */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                Preview
              </Label>
              <div className="p-3 bg-muted rounded border">
                {renderTemplate(
                  allTemplates.find((t) => t.id === activeTemplateId)?.template || "{{groupKey}}: {{groupValue}}",
                  previewData,
                )}
              </div>
            </div>

            {/* Custom Templates Management */}
            {templates.length > 0 && (
              <div className="space-y-2">
                <Label>Custom Templates</Label>
                <div className="space-y-2">
                  {templates.map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <span className="font-medium">{template.name}</span>
                        <div className="text-xs text-muted-foreground truncate max-w-xs">{template.template}</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteTemplate(template.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="create" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Template Name</Label>
                <Input
                  placeholder="My Custom Template"
                  value={newTemplate.name || ""}
                  onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Template String</Label>
                <Textarea
                  placeholder="{{groupKey}}: {{groupValue}} ({{itemCount}} items) - Total: {{sum_salary}}"
                  value={newTemplate.template || ""}
                  onChange={(e) => setNewTemplate({ ...newTemplate, template: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Style</Label>
                <Select
                  value={newTemplate.style || "custom"}
                  onValueChange={(value: "default" | "compact" | "detailed" | "custom") =>
                    setNewTemplate({ ...newTemplate, style: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="compact">Compact</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {newTemplate.style === "custom" && (
                <div className="space-y-2">
                  <Label>Custom CSS (Optional)</Label>
                  <Textarea
                    placeholder="font-weight: bold; color: #3b82f6;"
                    value={newTemplate.customCSS || ""}
                    onChange={(e) => setNewTemplate({ ...newTemplate, customCSS: e.target.value })}
                    rows={2}
                  />
                </div>
              )}

              {/* Live Preview */}
              {newTemplate.template && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    Live Preview
                  </Label>
                  <div
                    className="p-3 bg-muted rounded border"
                    style={newTemplate.customCSS ? { cssText: newTemplate.customCSS } : {}}
                  >
                    {renderTemplate(newTemplate.template, previewData)}
                  </div>
                </div>
              )}

              <Button onClick={saveTemplate} disabled={!newTemplate.name || !newTemplate.template} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Template
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="help" className="space-y-4">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2 flex items-center gap-1">
                  <Code className="h-4 w-4" />
                  Available Variables
                </h4>
                <div className="space-y-1 text-sm">
                  {getTemplateVariables().map((variable, index) => (
                    <div key={index} className="font-mono text-xs bg-muted p-2 rounded">
                      {variable}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Example Templates</h4>
                <div className="space-y-2 text-sm">
                  <div className="bg-muted p-2 rounded">
                    <div className="font-mono text-xs">{"{{groupValue}} ({{itemCount}})"}</div>
                    <div className="text-muted-foreground">Simple: Development (15)</div>
                  </div>
                  <div className="bg-muted p-2 rounded">
                    <div className="font-mono text-xs">
                      {"{{groupKey}}: {{groupValue}} | {{itemCount}} items | Avg: {{avg_salary}}"}
                    </div>
                    <div className="text-muted-foreground">
                      Detailed: Department: Development | 15 items | Avg: 85000
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
