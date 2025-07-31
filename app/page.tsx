"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Filter, Download, Eye, BarChart3, Keyboard, Layers, ArrowUpDown, Search, Settings } from "lucide-react"
import SimpleExample from "@/examples/simple-example"
import BasicExample from "@/examples/basic-example"
import AdvancedExample from "@/examples/advanced-example"

export default function DataGridDemo() {
  const [activeTab, setActiveTab] = useState("overview")

  const features = [
    {
      icon: <Filter className="h-5 w-5" />,
      title: "Advanced Filtering",
      description: "Text, date range, number range, and multi-select filters with AND/OR logic",
      badge: "4 Types",
    },
    {
      icon: <Layers className="h-5 w-5" />,
      title: "Smart Grouping",
      description: "Multi-level grouping with custom templates and aggregations",
      badge: "Drag & Drop",
    },
    {
      icon: <Eye className="h-5 w-5" />,
      title: "Column Management",
      description: "Show/hide, pin, resize, and reorder columns with ease",
      badge: "Full Control",
    },
    {
      icon: <Download className="h-5 w-5" />,
      title: "Export Options",
      description: "Export to CSV, Excel, JSON, XML, PDF, HTML, SQL, Markdown, Text",
      badge: "9 Formats",
    },
    {
      icon: <Keyboard className="h-5 w-5" />,
      title: "Keyboard Shortcuts",
      description: "Comprehensive keyboard navigation and actions",
      badge: "20+ Shortcuts",
    },
    {
      icon: <BarChart3 className="h-5 w-5" />,
      title: "Data Visualization",
      description: "Custom renderers, progress bars, badges, and charts in cells",
      badge: "Custom Renderers",
    },
    {
      icon: <ArrowUpDown className="h-5 w-5" />,
      title: "Sorting & Pagination",
      description: "Multi-column sorting with configurable page sizes",
      badge: "Multi-Column",
    },
    {
      icon: <Search className="h-5 w-5" />,
      title: "Global Search",
      description: "Search across all columns with highlighting",
      badge: "Instant",
    },
  ]

  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Advanced Data Grid Component</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A powerful, feature-rich data grid built with React and TypeScript. Perfect for dashboards, admin panels, and
          data-heavy applications.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="secondary" className="text-sm">
            React 18+
          </Badge>
          <Badge variant="secondary" className="text-sm">
            TypeScript
          </Badge>
          <Badge variant="secondary" className="text-sm">
            Tailwind CSS
          </Badge>
          <Badge variant="secondary" className="text-sm">
            Accessible
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="simple">Simple Example</TabsTrigger>
          <TabsTrigger value="basic">Basic Example</TabsTrigger>
          <TabsTrigger value="advanced">Advanced Example</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="relative">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {feature.icon}
                      <CardTitle className="text-sm">{feature.title}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-xs">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Getting Started
              </CardTitle>
              <CardDescription>Quick setup guide to get the data grid running in your project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold">1. Installation</h4>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">npm install @/components/data-grid</div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">2. Basic Usage</h4>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  {`import DataGrid from '@/components/data-grid'

const columns = [
  { key: 'name', title: 'Name', type: 'text', sortable: true },
  { key: 'email', title: 'Email', type: 'text', filterable: true }
]

<DataGrid data={data} columns={columns} />`}
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={() => setActiveTab("simple")}>View Simple Example</Button>
                <Button variant="outline" onClick={() => setActiveTab("basic")}>
                  View Full Example
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>Comprehensive feature set for modern data management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold">Filtering & Search</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Text search with highlighting</li>
                    <li>• Date range picker</li>
                    <li>• Number range sliders</li>
                    <li>• Multi-select dropdowns</li>
                    <li>• AND/OR filter logic</li>
                    <li>• Filter presets and history</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Data Management</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Multi-level grouping</li>
                    <li>• Aggregations (sum, avg, min, max)</li>
                    <li>• Custom group templates</li>
                    <li>• Row selection</li>
                    <li>• Sorting and pagination</li>
                    <li>• Summary rows</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">User Experience</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Keyboard shortcuts</li>
                    <li>• Drag and drop</li>
                    <li>• Column pinning</li>
                    <li>• Responsive design</li>
                    <li>• Accessibility support</li>
                    <li>• Loading states</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Export & Integration</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• 9 export formats</li>
                    <li>• Custom formatting</li>
                    <li>• API integration ready</li>
                    <li>• TypeScript support</li>
                    <li>• Theme customization</li>
                    <li>• Plugin architecture</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="simple">
          <SimpleExample />
        </TabsContent>

        <TabsContent value="basic">
          <BasicExample />
        </TabsContent>

        <TabsContent value="advanced">
          <AdvancedExample />
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Documentation & Resources</CardTitle>
          <CardDescription>Learn more about the Advanced Data Grid component</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">📚 Documentation</h4>
              <p className="text-sm text-muted-foreground">Complete API reference, examples, and best practices</p>
              <Button variant="outline" size="sm">
                View Docs
              </Button>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">🚀 GitHub Repository</h4>
              <p className="text-sm text-muted-foreground">Source code, issues, and contribution guidelines</p>
              <Button variant="outline" size="sm">
                View Source
              </Button>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">💬 Community</h4>
              <p className="text-sm text-muted-foreground">Get help, share ideas, and connect with other users</p>
              <Button variant="outline" size="sm">
                Join Discord
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
