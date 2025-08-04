# Column Configuration

Columns are the building blocks of the Advanced DataGrid. They define how data is displayed, filtered, sorted, and formatted.

## Basic Column Structure

Every column has a basic structure with required and optional properties:

```tsx
interface Column {
  key: string; // Required: Unique identifier
  title: string; // Required: Display name
  sortable?: boolean; // Optional: Enable sorting
  filterable?: boolean; // Optional: Enable filtering
  width?: number; // Optional: Initial width
  type?: "text" | "number" | "date" | "currency"; // Optional: Data type
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect"; // Optional: Filter type
  filterOptions?: string[]; // Optional: Filter options
  columns?: Column[]; // Optional: For grouped headers
  render?: (row: any) => React.ReactNode; // Optional: Custom renderer
}
```

## Column Types

### Text Columns

For displaying and filtering text data:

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

### Number Columns

For numeric data with mathematical operations:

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

### Currency Columns

For monetary values with proper formatting:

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

### Date Columns

For date/time values with date picker filters:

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

## Filter Types

### Text Filter

Simple text search with case-insensitive matching:

```tsx
{
  key: "name",
  title: "Name",
  filterable: true,
  filterType: "text"
}
```

### Multi-Select Filter

Choose from predefined options:

```tsx
{
  key: "department",
  title: "Department",
  filterable: true,
  filterType: "multiSelect",
  filterOptions: ["Engineering", "Sales", "Marketing", "HR"]
}
```

### Date Range Filter

Filter by date ranges:

```tsx
{
  key: "hireDate",
  title: "Hire Date",
  filterable: true,
  filterType: "dateRange"
}
```

### Number Range Filter

Filter by numeric ranges:

```tsx
{
  key: "salary",
  title: "Salary",
  filterable: true,
  filterType: "numberRange"
}
```

## Grouped Headers

Create hierarchical column structures:

```tsx
const columns = [
  {
    key: "personal",
    title: "Personal Information",
    columns: [
      { key: "name", title: "Name", type: "text" },
      { key: "email", title: "Email", type: "text" },
      { key: "phone", title: "Phone", type: "text" },
    ],
  },
  {
    key: "financial",
    title: "Financial Information",
    columns: [
      { key: "salary", title: "Salary", type: "currency" },
      { key: "bonus", title: "Bonus", type: "currency" },
      { key: "stock", title: "Stock Options", type: "number" },
    ],
  },
  {
    key: "employment",
    title: "Employment Details",
    columns: [
      { key: "hireDate", title: "Hire Date", type: "date" },
      { key: "department", title: "Department", type: "text" },
      { key: "level", title: "Level", type: "number" },
    ],
  },
];
```

## Custom Renderers

Create custom cell content with React components:

### Badge Renderer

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

### Avatar Renderer

```tsx
{
  key: "user",
  title: "User",
  render: (row) => (
    <div className="flex items-center gap-2">
      <Avatar>
        <AvatarImage src={row.avatar} alt={row.name} />
        <AvatarFallback>{row.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <span>{row.name}</span>
    </div>
  )
}
```

### Action Buttons

```tsx
{
  key: "actions",
  title: "Actions",
  render: (row) => (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" onClick={() => editRow(row.id)}>
        Edit
      </Button>
      <Button size="sm" variant="destructive" onClick={() => deleteRow(row.id)}>
        Delete
      </Button>
    </div>
  )
}
```

### Progress Bar

```tsx
{
  key: "progress",
  title: "Progress",
  render: (row) => (
    <div className="w-full">
      <Progress value={row.progress} className="w-full" />
      <span className="text-xs text-muted-foreground">{row.progress}%</span>
    </div>
  )
}
```

## Column Width Management

### Fixed Width

```tsx
{
  key: "id",
  title: "ID",
  width: 80
}
```

### Auto Width

```tsx
{
  key: "description",
  title: "Description",
  // No width specified - will auto-size
}
```

### Responsive Width

```tsx
{
  key: "name",
  title: "Name",
  width: 200,
  // Can be resized by user if allowColumnResize is enabled
}
```

## Column Visibility

Control which columns are visible:

```tsx
// Hide sensitive columns by default
{
  key: "ssn",
  title: "SSN",
  // Hidden by default - can be shown via column visibility panel
}
```

## Column Ordering

Columns are displayed in the order they appear in the array:

```tsx
const columns = [
  { key: "id", title: "ID" }, // First column
  { key: "name", title: "Name" }, // Second column
  { key: "email", title: "Email" }, // Third column
  { key: "actions", title: "Actions" }, // Last column
];
```

## Complete Example

Here's a comprehensive example showing various column configurations:

```tsx
const columns = [
  // Basic columns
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

  // Grouped headers
  {
    key: "personal",
    title: "Personal Information",
    columns: [
      { key: "age", title: "Age", type: "number", sortable: true },
      {
        key: "gender",
        title: "Gender",
        filterable: true,
        filterType: "multiSelect",
        filterOptions: ["Male", "Female", "Other"],
      },
    ],
  },

  // Financial information
  {
    key: "financial",
    title: "Financial Information",
    columns: [
      {
        key: "salary",
        title: "Salary",
        type: "currency",
        sortable: true,
        filterable: true,
        filterType: "numberRange",
      },
      {
        key: "bonus",
        title: "Bonus",
        type: "currency",
        sortable: true,
        filterable: true,
        filterType: "numberRange",
      },
    ],
  },

  // Employment details
  {
    key: "employment",
    title: "Employment Details",
    columns: [
      {
        key: "hireDate",
        title: "Hire Date",
        type: "date",
        sortable: true,
        filterable: true,
        filterType: "dateRange",
      },
      {
        key: "department",
        title: "Department",
        filterable: true,
        filterType: "multiSelect",
        filterOptions: ["Engineering", "Sales", "Marketing", "HR", "Finance"],
      },
    ],
  },

  // Custom renderers
  {
    key: "status",
    title: "Status",
    render: (row) => (
      <Badge variant={row.status === "active" ? "default" : "secondary"}>
        {row.status}
      </Badge>
    ),
  },

  // Actions
  {
    key: "actions",
    title: "Actions",
    render: (row) => (
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => editRow(row.id)}>
          Edit
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() => deleteRow(row.id)}
        >
          Delete
        </Button>
      </div>
    ),
  },
];
```

This flexible column configuration system allows you to create powerful, customized data grids that can handle various data types and user requirements.
