# Data Structure

The Advanced DataGrid component is built around a flexible data structure that supports various data types and configurations.

## Basic Data Format

The DataGrid expects data as an array of objects, where each object represents a row:

```tsx
const data = [
  { id: 1, name: "John Doe", email: "john@example.com", salary: 75000 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", salary: 85000 },
  // ... more rows
];
```

## Column Configuration

Columns define how data is displayed, filtered, and sorted. Each column has the following structure:

```tsx
interface Column {
  key: string; // Unique identifier for the column
  title: string; // Display name for the column header
  sortable?: boolean; // Whether the column can be sorted
  filterable?: boolean; // Whether the column can be filtered
  width?: number; // Initial width in pixels
  type?: "text" | "number" | "date" | "currency"; // Data type for formatting
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect"; // Filter type
  filterOptions?: string[]; // Options for multi-select filters
  columns?: Column[]; // For grouped headers
  render?: (row: any) => React.ReactNode; // Custom cell renderer
}
```

### Column Types

#### Text Columns

```tsx
{
  key: "name",
  title: "Name",
  type: "text",
  sortable: true,
  filterable: true,
  filterType: "text"
}
```

#### Number Columns

```tsx
{
  key: "age",
  title: "Age",
  type: "number",
  sortable: true,
  filterable: true,
  filterType: "numberRange"
}
```

#### Currency Columns

```tsx
{
  key: "salary",
  title: "Salary",
  type: "currency",
  sortable: true,
  filterable: true,
  filterType: "numberRange"
}
```

#### Date Columns

```tsx
{
  key: "hireDate",
  title: "Hire Date",
  type: "date",
  sortable: true,
  filterable: true,
  filterType: "dateRange"
}
```

### Grouped Headers

You can create grouped headers by nesting columns:

```tsx
const columns = [
  {
    key: "personal",
    title: "Personal Information",
    columns: [
      { key: "name", title: "Name", type: "text" },
      { key: "email", title: "Email", type: "text" },
    ],
  },
  {
    key: "financial",
    title: "Financial Information",
    columns: [
      { key: "salary", title: "Salary", type: "currency" },
      { key: "bonus", title: "Bonus", type: "currency" },
    ],
  },
];
```

## Filter Configuration

Filters can be configured with different types and options:

### Text Filters

```tsx
{
  key: "name",
  title: "Name",
  filterable: true,
  filterType: "text"
}
```

### Multi-Select Filters

```tsx
{
  key: "department",
  title: "Department",
  filterable: true,
  filterType: "multiSelect",
  filterOptions: ["Engineering", "Sales", "Marketing", "HR"]
}
```

### Date Range Filters

```tsx
{
  key: "hireDate",
  title: "Hire Date",
  filterable: true,
  filterType: "dateRange"
}
```

### Number Range Filters

```tsx
{
  key: "salary",
  title: "Salary",
  filterable: true,
  filterType: "numberRange"
}
```

## Custom Renderers

You can create custom cell renderers for special formatting:

```tsx
{
  key: "status",
  title: "Status",
  render: (row) => (
    <Badge variant={row.status === "active" ? "default" : "secondary"}>
      {row.status}
    </Badge>
  )
}
```

## Group Configuration

When using grouping, each group configuration has the following structure:

```tsx
interface GroupConfig {
  columnKey: string; // The column to group by
  title: string; // Display name for the group
  sortDirection: "asc" | "desc"; // Sort direction for groups
  expanded: boolean; // Whether groups are expanded by default
}
```

## Aggregation Configuration

For grouped data, you can configure aggregations:

```tsx
interface AggregationConfig {
  columnKey: string; // The column to aggregate
  functions: string[]; // Aggregation functions: ["sum", "avg", "min", "max", "count"]
  enabled: boolean; // Whether the aggregation is active
}
```

## Complete Example

Here's a complete example showing all the data structures:

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", width: 80 },
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true,
    filterable: true,
    filterType: "text",
  },
  {
    key: "email",
    title: "Email",
    type: "text",
    filterable: true,
    filterType: "text",
  },
  {
    key: "department",
    title: "Department",
    type: "text",
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Engineering", "Sales", "Marketing", "HR"],
  },
  {
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    sortable: true,
    filterable: true,
    filterType: "dateRange",
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "status",
    title: "Status",
    render: (row) => (
      <Badge variant={row.status === "active" ? "default" : "secondary"}>
        {row.status}
      </Badge>
    ),
  },
];

const data = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
    hireDate: "2023-01-15",
    salary: 75000,
    status: "active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    department: "Sales",
    hireDate: "2023-02-20",
    salary: 85000,
    status: "active",
  },
];

const groupConfigs = [
  {
    columnKey: "department",
    title: "Department",
    sortDirection: "asc",
    expanded: true,
  },
];

const aggregationConfigs = [
  {
    columnKey: "salary",
    functions: ["sum", "avg", "min", "max"],
    enabled: true,
  },
];
```

This flexible data structure allows you to create powerful, customized data grids that can handle various data types and user requirements.
