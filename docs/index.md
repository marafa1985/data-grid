---
layout: home
hero:
  name: Advanced DataGrid
  text: Powerful React Data Grid Component
  tagline: Feature-rich, accessible, and highly customizable data grid built with React and TypeScript
  actions:
    - theme: brand
      text: Get Started
      link: /guide/
    - theme: alt
      text: View on GitHub
      link: https://github.com/your-repo/advanced-datagrid
    - theme: alt
      text: Examples
      link: /examples/

features:
  - icon: 🔍
    title: Advanced Filtering
    details: Text, date range, number range, and multi-select filters with AND/OR operators and filter history
  - icon: 📊
    title: Smart Grouping
    details: Multi-level grouping with templates, aggregations, and custom group filtering
  - icon: 🎛️
    title: Column Management
    details: Show/hide, pin, resize, and reorder columns with bulk operations and presets
  - icon: 📤
    title: Export Options
    details: Export to CSV, Excel, JSON, XML, PDF, HTML, SQL, Markdown, and Text formats
  - icon: ⌨️
    title: Keyboard Shortcuts
    details: Comprehensive keyboard navigation and actions for power users
  - icon: 🎨
    title: Customization
    details: Custom renderers, grouped headers, themes, and responsive design
  - icon: 📱
    title: Responsive
    details: Works seamlessly on desktop, tablet, and mobile devices
  - icon: ♿
    title: Accessible
    details: WCAG compliant with screen reader support and keyboard navigation
  - icon: ⚡
    title: Performance
    details: Optimized for large datasets with efficient rendering and memory management
---

## Quick Start

```bash
npm install @/components/data-grid
```

```tsx
import DataGrid from "@/components/data-grid";

const columns = [
  { key: "id", title: "ID", type: "number" },
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true,
    filterable: true,
  },
  { key: "email", title: "Email", type: "text", filterable: true },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    sortable: true,
    filterable: true,
  },
];

const data = [
  { id: 1, name: "John Doe", email: "john@example.com", salary: 75000 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", salary: 85000 },
];

function MyComponent() {
  return (
    <DataGrid
      data={data}
      columns={columns}
      allowSelection={true}
      allowGrouping={true}
      allowExport={true}
      allowColumnResize={true}
      allowColumnReorder={true}
    />
  );
}
```

## Why Advanced DataGrid?

### 🚀 **Feature-Rich**

Built with enterprise applications in mind, offering advanced filtering, grouping, column management, and export capabilities out of the box.

### 🎯 **Developer Experience**

TypeScript-first design with comprehensive type definitions, making development faster and more reliable.

### 🎨 **Highly Customizable**

Custom renderers, grouped headers, themes, and responsive design allow you to match your application's look and feel.

### ♿ **Accessible by Design**

WCAG 2.1 compliant with keyboard navigation, screen reader support, and focus management.

### ⚡ **Performance Optimized**

Efficient rendering, memory management, and debounced filtering for smooth performance with large datasets.

### 📱 **Responsive**

Works seamlessly across desktop, tablet, and mobile devices with adaptive layouts.

## Key Features

### Advanced Filtering System

- **Multiple filter types**: Text, date range, number range, multi-select
- **Filter operators**: AND/OR logic with easy switching
- **Filter history**: Undo/redo functionality with keyboard shortcuts
- **Filter presets**: Save and reuse common filter combinations

### Smart Grouping

- **Multi-level grouping**: Drag and drop columns to create nested groups
- **Group templates**: Customize how group headers appear
- **Aggregations**: Sum, average, min, max, count for grouped data
- **Group filtering**: Filter groups based on item count or aggregation values

### Column Management

- **Visibility control**: Show/hide individual or bulk columns
- **Column pinning**: Keep important columns visible while scrolling
- **Column resizing**: Manual and auto-size options
- **Column reordering**: Drag and drop column reordering

### Export Capabilities

- **Multiple formats**: CSV, Excel, JSON, XML, PDF, HTML, SQL, Markdown, Text
- **Export options**: Choose data scope, columns, and formatting
- **Custom naming**: Timestamped filenames with custom patterns

### Keyboard Navigation

- **Comprehensive shortcuts**: Navigation, selection, filtering, and export
- **Power user features**: Quick access to all major functions
- **Accessibility**: Full keyboard support for screen readers

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - see [LICENSE](https://github.com/your-repo/advanced-datagrid/blob/main/LICENSE) file for details.
