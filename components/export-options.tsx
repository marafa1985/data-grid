"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, FileText, FileSpreadsheet, Database, Code, Eye } from "lucide-react"

interface Column {
  key: string
  title: string
  type?: "text" | "number" | "date" | "currency"
}

interface ExportConfig {
  format: "csv" | "excel" | "json" | "xml" | "pdf" | "html" | "sql" | "markdown" | "txt"
  includeHeaders: boolean
  includeGroupSummaries: boolean
  includeFilters: boolean
  selectedColumns: string[]
  dateFormat: string
  numberFormat: string
  encoding: string
  delimiter: string
  customTemplate?: string
  fileName: string
  pageSize?: "A4" | "A3" | "Letter" | "Legal"
  orientation?: "portrait" | "landscape"
  includeCharts: boolean
  emailRecipients?: string[]
  scheduleExport?: boolean
  exportScope: "all" | "filtered" | "selected" | "visible"
}

interface ExportOptionsProps {
  columns: Column[]
  data: any[]
  filteredData: any[]
  selectedRows: Set<number>
  groupConfigs: any[]
  filters: Record<string, any>
  onExport: (config: ExportConfig) => void
  onClose: () => void
}

export function ExportOptions({
  columns,
  data,
  filteredData,
  selectedRows,
  groupConfigs,
  filters,
  onExport,
  onClose,
}: ExportOptionsProps) {
  const [config, setConfig] = useState<ExportConfig>({
    format: "csv",
    includeHeaders: true,
    includeGroupSummaries: true,
    includeFilters: false,
    selectedColumns: columns.map((col) => col.key),
    dateFormat: "YYYY-MM-DD",
    numberFormat: "0,0.00",
    encoding: "UTF-8",
    delimiter: ",",
    fileName: `data-export-${new Date().toISOString().split("T")[0]}`,
    pageSize: "A4",
    orientation: "portrait",
    includeCharts: false,
    exportScope: "filtered",
  })

  const [previewData, setPreviewData] = useState<string>("")
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false)

  const formatOptions = [
    { value: "csv", label: "CSV", icon: FileSpreadsheet, description: "Comma-separated values" },
    { value: "excel", label: "Excel", icon: FileSpreadsheet, description: "Microsoft Excel format" },
    { value: "json", label: "JSON", icon: Code, description: "JavaScript Object Notation" },
    { value: "xml", label: "XML", icon: Code, description: "Extensible Markup Language" },
    { value: "pdf", label: "PDF", icon: FileText, description: "Portable Document Format" },
    { value: "html", label: "HTML", icon: Code, description: "Web page format" },
    { value: "sql", label: "SQL", icon: Database, description: "SQL INSERT statements" },
    { value: "markdown", label: "Markdown", icon: FileText, description: "Markdown table format" },
    { value: "txt", label: "Text", icon: FileText, description: "Plain text format" },
  ]

  const updateConfig = (updates: Partial<ExportConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }))
  }

  const toggleColumn = (columnKey: string) => {
    const newColumns = config.selectedColumns.includes(columnKey)
      ? config.selectedColumns.filter((key) => key !== columnKey)
      : [...config.selectedColumns, columnKey]
    updateConfig({ selectedColumns: newColumns })
  }

  const selectAllColumns = () => {
    updateConfig({ selectedColumns: columns.map((col) => col.key) })
  }

  const deselectAllColumns = () => {
    updateConfig({ selectedColumns: [] })
  }

  const generatePreview = async () => {
    setIsGeneratingPreview(true)

    // Simulate preview generation
    setTimeout(() => {
      let preview = ""
      const selectedCols = columns.filter((col) => config.selectedColumns.includes(col.key))
      const dataToPreview = getDataForExport().slice(0, 5) // First 5 rows for preview

      switch (config.format) {
        case "csv":
          if (config.includeHeaders) {
            preview += selectedCols.map((col) => col.title).join(config.delimiter) + "\n"
          }
          preview += dataToPreview
            .map((row) => selectedCols.map((col) => `"${row[col.key]}"`).join(config.delimiter))
            .join("\n")
          break

        case "json":
          preview = JSON.stringify(
            dataToPreview.map((row) => {
              const obj: any = {}
              selectedCols.forEach((col) => {
                obj[col.key] = row[col.key]
              })
              return obj
            }),
            null,
            2,
          )
          break

        case "xml":
          preview = '<?xml version="1.0" encoding="UTF-8"?>\n<data>\n'
          dataToPreview.forEach((row) => {
            preview += "  <row>\n"
            selectedCols.forEach((col) => {
              preview += `    <${col.key}>${row[col.key]}</${col.key}>\n`
            })
            preview += "  </row>\n"
          })
          preview += "</data>"
          break

        case "markdown":
          if (config.includeHeaders) {
            preview += "| " + selectedCols.map((col) => col.title).join(" | ") + " |\n"
            preview += "| " + selectedCols.map(() => "---").join(" | ") + " |\n"
          }
          preview += dataToPreview
            .map((row) => "| " + selectedCols.map((col) => row[col.key]).join(" | ") + " |")
            .join("\n")
          break

        case "html":
          preview = "<table>\n"
          if (config.includeHeaders) {
            preview += "  <thead>\n    <tr>\n"
            selectedCols.forEach((col) => {
              preview += `      <th>${col.title}</th>\n`
            })
            preview += "    </tr>\n  </thead>\n"
          }
          preview += "  <tbody>\n"
          dataToPreview.forEach((row) => {
            preview += "    <tr>\n"
            selectedCols.forEach((col) => {
              preview += `      <td>${row[col.key]}</td>\n`
            })
            preview += "    </tr>\n"
          })
          preview += "  </tbody>\n</table>"
          break

        case "sql":
          const tableName = "exported_data"
          preview = `-- SQL INSERT statements\n`
          if (config.includeHeaders) {
            preview += `-- Columns: ${selectedCols.map((col) => col.title).join(", ")}\n\n`
          }
          dataToPreview.forEach((row) => {
            const values = selectedCols.map((col) => `'${row[col.key]}'`).join(", ")
            preview += `INSERT INTO ${tableName} (${selectedCols.map((col) => col.key).join(", ")}) VALUES (${values});\n`
          })
          break

        default:
          preview = "Preview not available for this format"
      }

      setPreviewData(preview)
      setIsGeneratingPreview(false)
    }, 500)
  }

  const getDataForExport = () => {
    switch (config.exportScope) {
      case "all":
        return data
      case "filtered":
        return filteredData
      case "selected":
        return filteredData.filter((row) => selectedRows.has(row.id))
      case "visible":
        return filteredData // For now, same as filtered
      default:
        return filteredData
    }
  }

  const getExportStats = () => {
    const exportData = getDataForExport()
    return {
      totalRows: exportData.length,
      totalColumns: config.selectedColumns.length,
      estimatedSize: Math.round((exportData.length * config.selectedColumns.length * 10) / 1024) + " KB",
    }
  }

  const handleExport = () => {
    onExport(config)
    onClose()
  }

  const stats = getExportStats()

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Export Options
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="format" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="format">Format</TabsTrigger>
            <TabsTrigger value="columns">Columns</TabsTrigger>
            <TabsTrigger value="options">Options</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="format" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Export Format</Label>
                <div className="grid grid-cols-3 gap-3">
                  {formatOptions.map((format) => {
                    const Icon = format.icon
                    return (
                      <div
                        key={format.value}
                        className={`p-3 border rounded-lg cursor-pointer transition-all ${
                          config.format === format.value
                            ? "border-primary bg-primary/5"
                            : "border-muted hover:border-primary/50"
                        }`}
                        onClick={() => updateConfig({ format: format.value as any })}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="h-4 w-4" />
                          <span className="font-medium">{format.label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{format.description}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Export Scope</Label>
                <Select value={config.exportScope} onValueChange={(value: any) => updateConfig({ exportScope: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Data ({data.length} rows)</SelectItem>
                    <SelectItem value="filtered">Filtered Data ({filteredData.length} rows)</SelectItem>
                    <SelectItem value="selected">Selected Rows ({selectedRows.size} rows)</SelectItem>
                    <SelectItem value="visible">Visible Data ({filteredData.length} rows)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>File Name</Label>
                <Input
                  value={config.fileName}
                  onChange={(e) => updateConfig({ fileName: e.target.value })}
                  placeholder="Enter file name..."
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="columns" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Select Columns to Export</Label>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={selectAllColumns}>
                    Select All
                  </Button>
                  <Button variant="outline" size="sm" onClick={deselectAllColumns}>
                    Deselect All
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                {columns.map((column) => (
                  <div key={column.key} className="flex items-center space-x-2">
                    <Checkbox
                      id={`column-${column.key}`}
                      checked={config.selectedColumns.includes(column.key)}
                      onCheckedChange={() => toggleColumn(column.key)}
                    />
                    <Label htmlFor={`column-${column.key}`} className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <span>{column.title}</span>
                        <Badge variant="outline" className="text-xs">
                          {column.type || "text"}
                        </Badge>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>

              <div className="text-sm text-muted-foreground">
                Selected: {config.selectedColumns.length} of {columns.length} columns
              </div>
            </div>
          </TabsContent>

          <TabsContent value="options" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-3">
                <Label>General Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-headers"
                      checked={config.includeHeaders}
                      onCheckedChange={(checked) => updateConfig({ includeHeaders: !!checked })}
                    />
                    <Label htmlFor="include-headers">Include column headers</Label>
                  </div>

                  {groupConfigs.length > 0 && (
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-group-summaries"
                        checked={config.includeGroupSummaries}
                        onCheckedChange={(checked) => updateConfig({ includeGroupSummaries: !!checked })}
                      />
                      <Label htmlFor="include-group-summaries">Include group summaries</Label>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-filters"
                      checked={config.includeFilters}
                      onCheckedChange={(checked) => updateConfig({ includeFilters: !!checked })}
                    />
                    <Label htmlFor="include-filters">Include filter information</Label>
                  </div>

                  {config.format === "pdf" && (
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-charts"
                        checked={config.includeCharts}
                        onCheckedChange={(checked) => updateConfig({ includeCharts: !!checked })}
                      />
                      <Label htmlFor="include-charts">Include charts and visualizations</Label>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Format-Specific Options</Label>

                {(config.format === "csv" || config.format === "txt") && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Delimiter</Label>
                      <Select value={config.delimiter} onValueChange={(value) => updateConfig({ delimiter: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value=",">Comma (,)</SelectItem>
                          <SelectItem value=";">Semicolon (;)</SelectItem>
                          <SelectItem value="\t">Tab</SelectItem>
                          <SelectItem value="|">Pipe (|)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm">Encoding</Label>
                      <Select value={config.encoding} onValueChange={(value) => updateConfig({ encoding: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTF-8">UTF-8</SelectItem>
                          <SelectItem value="UTF-16">UTF-16</SelectItem>
                          <SelectItem value="ASCII">ASCII</SelectItem>
                          <SelectItem value="ISO-8859-1">ISO-8859-1</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {config.format === "pdf" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Page Size</Label>
                      <Select value={config.pageSize} onValueChange={(value: any) => updateConfig({ pageSize: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A4">A4</SelectItem>
                          <SelectItem value="A3">A3</SelectItem>
                          <SelectItem value="Letter">Letter</SelectItem>
                          <SelectItem value="Legal">Legal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm">Orientation</Label>
                      <Select
                        value={config.orientation}
                        onValueChange={(value: any) => updateConfig({ orientation: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="portrait">Portrait</SelectItem>
                          <SelectItem value="landscape">Landscape</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-3">
                <Label>Data Formatting</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm">Date Format</Label>
                    <Select value={config.dateFormat} onValueChange={(value) => updateConfig({ dateFormat: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD HH:mm:ss">YYYY-MM-DD HH:mm:ss</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm">Number Format</Label>
                    <Select
                      value={config.numberFormat}
                      onValueChange={(value) => updateConfig({ numberFormat: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0,0.00">1,234.56</SelectItem>
                        <SelectItem value="0.00">1234.56</SelectItem>
                        <SelectItem value="0,0">1,235</SelectItem>
                        <SelectItem value="0">1235</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Custom Template (for supported formats)</Label>
                <Textarea
                  placeholder="Enter custom template..."
                  value={config.customTemplate || ""}
                  onChange={(e) => updateConfig({ customTemplate: e.target.value })}
                  rows={4}
                />
                <p className="text-xs text-muted-foreground">
                  Use placeholders like {"{column_name}"} for dynamic content
                </p>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Email Export (Optional)</Label>
                <Input
                  placeholder="Enter email addresses (comma-separated)"
                  value={config.emailRecipients?.join(", ") || ""}
                  onChange={(e) =>
                    updateConfig({
                      emailRecipients: e.target.value
                        .split(",")
                        .map((email) => email.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Export Preview</Label>
                <Button onClick={generatePreview} disabled={isGeneratingPreview}>
                  <Eye className="h-4 w-4 mr-2" />
                  {isGeneratingPreview ? "Generating..." : "Generate Preview"}
                </Button>
              </div>

              {previewData && (
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Preview (first 5 rows):</div>
                  <div className="bg-muted p-4 rounded-lg overflow-auto max-h-64">
                    <pre className="text-xs font-mono whitespace-pre-wrap">{previewData}</pre>
                  </div>
                </div>
              )}

              <Separator />

              <div className="space-y-2">
                <Label>Export Statistics</Label>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-bold">{stats.totalRows}</div>
                    <div className="text-sm text-muted-foreground">Rows</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-bold">{stats.totalColumns}</div>
                    <div className="text-sm text-muted-foreground">Columns</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-bold">{stats.estimatedSize}</div>
                    <div className="text-sm text-muted-foreground">Est. Size</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            Ready to export {stats.totalRows} rows × {stats.totalColumns} columns as {config.format.toUpperCase()}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleExport} disabled={config.selectedColumns.length === 0}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
