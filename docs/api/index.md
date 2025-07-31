# DataGrid API Reference

The main `DataGrid` component is the core of the Advanced DataGrid library. This page documents all available props and their usage.

## Props

### Required Props

| Prop      | Type       | Description                                                   |
| --------- | ---------- | ------------------------------------------------------------- |
| `data`    | `any[]`    | Array of data objects to display in the grid                  |
| `columns` | `Column[]` | Array of column configurations defining how data is displayed |

### Optional Props

| Prop                  | Type                           | Default | Description                                 |
| --------------------- | ------------------------------ | ------- | ------------------------------------------- |
| `pageSize`            | `number`                       | `10`    | Number of rows to display per page          |
| `allowSelection`      | `boolean`                      | `false` | Enable row selection with checkboxes        |
| `allowGrouping`       | `boolean`                      | `false` | Enable drag-and-drop grouping functionality |
| `allowExport`         | `boolean`                      | `false` | Enable export functionality                 |
| `allowColumnResize`   | `boolean`                      | `false` | Enable column resizing                      |
| `allowColumnReorder`  | `boolean`                      | `false` | Enable column reordering via drag and drop  |
| `onColumnOrderChange` | `(newOrder: string[]) => void` | -       | Callback when column order changes          |

### Callback Props

| Prop                | Type                                     | Description                                |
| ------------------- | ---------------------------------------- | ------------------------------------------ |
| `onSelectionChange` | `(selectedRows: any[]) => void`          | Called when row selection changes          |
| `onFilterChange`    | `(filters: Record<string, any>) => void` | Called when filters are applied            |
| `onGroupChange`     | `(groups: GroupConfig[]) => void`        | Called when grouping configuration changes |
| `onSortChange`      | `(sortConfig: SortConfig) => void`       | Called when sorting changes                |
| `onPageChange`      | `(page: number) => void`                 | Called when current page changes           |
| `onPageSizeChange`  | `(pageSize: number) => void`             | Called when page size changes              |

### Advanced Props

| Prop                | Type                  | Default               | Description                                |
| ------------------- | --------------------- | --------------------- | ------------------------------------------ |
| `defaultGroups`     | `GroupConfig[]`       | `[]`                  | Initial grouping configuration             |
| `defaultFilters`    | `Record<string, any>` | `{}`                  | Initial filter values                      |
| `defaultSort`       | `SortConfig`          | -                     | Initial sorting configuration              |
| `filterOperator`    | `"AND" \| "OR"`       | `"AND"`               | Default filter operator                    |
| `groupTemplates`    | `GroupTemplate[]`     | `[]`                  | Custom group header templates              |
| `aggregationConfig` | `AggregationConfig[]` | `[]`                  | Aggregation configuration for grouped data |
| `exportOptions`     | `ExportOptions`       | -                     | Default export configuration               |
| `keyboardShortcuts` | `boolean`             | `true`                | Enable keyboard shortcuts                  |
| `compactMode`       | `boolean`             | `false`               | Enable compact row display                 |
| `showRowNumbers`    | `boolean`             | `false`               | Show row numbers                           |
| `showSummaryRow`    | `boolean`             | `false`               | Show summary row with totals               |
| `loading`           | `boolean`             | `false`               | Show loading state                         |
| `error`             | `string \| null`      | `null`                | Display error message                      |
| `emptyMessage`      | `string`              | `"No data available"` | Message to show when no data               |
| `className`         | `string`              | -                     | Additional CSS classes                     |
| `style`             | `React.CSSProperties` | -                     | Additional inline styles                   |

## Basic Usage

```tsx
import DataGrid from "@/components/data-grid";

const data = [
  { id: 1, name: "John Doe", email: "john@example.com", salary: 75000 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", salary: 85000 },
];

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
      onSelectionChange={(selectedRows) => {
        console.log("Selected:", selectedRows);
      }}
      onFilterChange={(filters) => {
        console.log("Filters:", filters);
      }}
    />
  );
}
```

## Advanced Usage

```tsx
import DataGrid from "@/components/data-grid";

const defaultGroups = [
  {
    columnKey: "department",
    title: "Department",
    sortDirection: "asc",
    expanded: true,
  },
];

const defaultFilters = {
  status: ["Active"],
  salary: { min: 50000, max: 100000 },
};

const exportOptions = {
  includeHeaders: true,
  dateFormat: "YYYY-MM-DD",
  numberFormat: "0,0.00",
};

function AdvancedComponent() {
  return (
    <DataGrid
      data={data}
      columns={columns}
      allowSelection={true}
      allowGrouping={true}
      allowExport={true}
      allowColumnResize={true}
      allowColumnReorder={true}
      defaultGroups={defaultGroups}
      defaultFilters={defaultFilters}
      filterOperator="OR"
      exportOptions={exportOptions}
      keyboardShortcuts={true}
      compactMode={false}
      showRowNumbers={true}
      showSummaryRow={true}
      loading={false}
      error={null}
      emptyMessage="No employees found"
      className="my-custom-grid"
      onSelectionChange={(selectedRows) => {
        console.log("Selected:", selectedRows);
      }}
      onFilterChange={(filters) => {
        console.log("Filters:", filters);
      }}
      onGroupChange={(groups) => {
        console.log("Groups:", groups);
      }}
      onSortChange={(sortConfig) => {
        console.log("Sort:", sortConfig);
      }}
      onPageChange={(page) => {
        console.log("Page:", page);
      }}
      onPageSizeChange={(pageSize) => {
        console.log("Page size:", pageSize);
      }}
    />
  );
}
```

## Data Requirements

The `data` prop should be an array of objects where each object represents a row. Each object should have properties that correspond to the column keys.

```tsx
// Example data structure
const data = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
    salary: 75000,
    hireDate: "2023-01-15",
    status: "Active",
  },
  // ... more rows
];
```

## Column Configuration

See the [Column Interface](/api/column) documentation for detailed information about column configuration.

## Filter Configuration

See the [Filter Interfaces](/api/filters) documentation for detailed information about filtering.

## Group Configuration

See the [Group Interfaces](/api/groups) documentation for detailed information about grouping.

## Export Configuration

See the [Export Interfaces](/api/export) documentation for detailed information about export options.

## Performance Considerations

### Large Datasets

For datasets with more than 1000 rows, consider:

- Using pagination with reasonable page sizes (10-100 rows)
- Implementing virtual scrolling for very large datasets
- Debouncing filter inputs to prevent excessive re-renders
- Using memoization for custom renderers

### Memory Management

- Avoid storing large objects in the data array
- Use efficient data structures
- Consider lazy loading for large datasets

### Rendering Optimization

- Use `React.memo` for custom renderers
- Avoid complex calculations in render functions
- Use stable references for callback props

## Accessibility

The DataGrid component follows WCAG 2.1 guidelines:

- Full keyboard navigation support
- Screen reader compatibility
- ARIA labels and roles
- Focus management
- High contrast mode support

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## TypeScript Support

The component is fully typed with TypeScript. All props and callbacks have proper type definitions.

```tsx
import type { DataGridProps, Column } from "@/components/data-grid";

// Type-safe column configuration
const columns: Column[] = [
  { key: "id", title: "ID", type: "number" },
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true,
    filterable: true,
  },
];

// Type-safe props
const props: DataGridProps = {
  data: [],
  columns: columns,
  allowSelection: true,
  allowGrouping: true,
};
```
