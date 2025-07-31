# Column Interface

The `Column` interface defines how each column in the DataGrid is configured and behaves.

## Interface Definition

```tsx
interface Column {
  key: string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
  type?: "text" | "number" | "date" | "currency";
  filterType?: "text" | "dateRange" | "numberRange" | "multiSelect";
  filterOptions?: string[];
  columns?: Column[];
  render?: (row: any) => React.ReactNode;
  pinnable?: boolean;
  resizable?: boolean;
  reorderable?: boolean;
  visible?: boolean;
  minWidth?: number;
  maxWidth?: number;
  align?: "left" | "center" | "right";
  headerAlign?: "left" | "center" | "right";
  className?: string;
  headerClassName?: string;
  cellClassName?: string;
  tooltip?: string;
  headerTooltip?: string;
  filterPlaceholder?: string;
  filterDebounceMs?: number;
  sortDirection?: "asc" | "desc";
  defaultSort?: boolean;
  sortPriority?: number;
  filterFunction?: (value: any, filterValue: any) => boolean;
  formatter?: (value: any, row: any) => string;
  validator?: (value: any, row: any) => boolean | string;
  editable?: boolean;
  editor?: React.ComponentType<any>;
  onEdit?: (value: any, row: any) => void;
}
```

## Required Properties

### `key: string`

Unique identifier for the column. Must match a property in your data objects.

```tsx
const columns = [
  { key: "id", title: "ID", type: "number" },
  { key: "name", title: "Name", type: "text" },
  { key: "email", title: "Email", type: "text" },
];

const data = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
];
```

### `title: string`

Display name for the column header.

```tsx
const columns = [
  { key: "firstName", title: "First Name", type: "text" },
  { key: "lastName", title: "Last Name", type: "text" },
  { key: "hireDate", title: "Hire Date", type: "date" },
];
```

## Optional Properties

### Sorting

#### `sortable?: boolean`

Enable sorting for this column. Default: `false`

```tsx
const columns = [
  { key: "name", title: "Name", type: "text", sortable: true },
  { key: "salary", title: "Salary", type: "currency", sortable: true },
  { key: "department", title: "Department", type: "text", sortable: false },
];
```

#### `sortDirection?: "asc" | "desc"`

Default sort direction when column is first sorted. Default: `"asc"`

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true,
    sortDirection: "asc",
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    sortable: true,
    sortDirection: "desc",
  },
];
```

#### `defaultSort?: boolean`

Mark this column as the default sort column. Default: `false`

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true,
    defaultSort: true,
  },
  { key: "salary", title: "Salary", type: "currency", sortable: true },
];
```

#### `sortPriority?: number`

Priority for multi-column sorting. Lower numbers have higher priority. Default: `0`

```tsx
const columns = [
  {
    key: "department",
    title: "Department",
    type: "text",
    sortable: true,
    sortPriority: 1,
  },
  { key: "name", title: "Name", type: "text", sortable: true, sortPriority: 2 },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    sortable: true,
    sortPriority: 3,
  },
];
```

### Filtering

#### `filterable?: boolean`

Enable filtering for this column. Default: `false`

```tsx
const columns = [
  { key: "name", title: "Name", type: "text", filterable: true },
  { key: "department", title: "Department", type: "text", filterable: true },
  { key: "salary", title: "Salary", type: "currency", filterable: true },
];
```

#### `filterType?: "text" | "dateRange" | "numberRange" | "multiSelect"`

Type of filter to use. Default: `"text"`

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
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
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    filterable: true,
    filterType: "dateRange",
  },
];
```

#### `filterOptions?: string[]`

Options for multi-select filters.

```tsx
const columns = [
  {
    key: "department",
    title: "Department",
    type: "text",
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Engineering", "Marketing", "Sales", "HR", "Finance"],
  },
  {
    key: "status",
    title: "Status",
    type: "text",
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Active", "Inactive", "Pending", "Suspended"],
  },
];
```

#### `filterPlaceholder?: string`

Placeholder text for filter inputs.

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    filterable: true,
    filterPlaceholder: "Search by name...",
  },
  {
    key: "email",
    title: "Email",
    type: "text",
    filterable: true,
    filterPlaceholder: "Enter email address...",
  },
];
```

#### `filterDebounceMs?: number`

Debounce delay for text filters in milliseconds. Default: `300`

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    filterable: true,
    filterDebounceMs: 500,
  },
];
```

#### `filterFunction?: (value: any, filterValue: any) => boolean`

Custom filter function for complex filtering logic.

```tsx
const columns = [
  {
    key: "complexField",
    title: "Complex Field",
    type: "text",
    filterable: true,
    filterFunction: (value, filterValue) => {
      // Custom filtering logic
      return (
        value.toLowerCase().includes(filterValue.toLowerCase()) ||
        value.startsWith(filterValue) ||
        value.endsWith(filterValue)
      );
    },
  },
];
```

### Data Types

#### `type?: "text" | "number" | "date" | "currency"`

Data type for formatting and validation. Default: `"text"`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number" },
  { key: "name", title: "Name", type: "text" },
  { key: "salary", title: "Salary", type: "currency" },
  { key: "hireDate", title: "Hire Date", type: "date" },
];
```

### Sizing

#### `width?: number`

Initial column width in pixels.

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", width: 80 },
  { key: "name", title: "Name", type: "text", width: 200 },
  { key: "email", title: "Email", type: "text", width: 250 },
  { key: "department", title: "Department", type: "text", width: 150 },
];
```

#### `minWidth?: number`

Minimum column width in pixels. Default: `50`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", width: 80, minWidth: 60 },
  { key: "name", title: "Name", type: "text", width: 200, minWidth: 100 },
];
```

#### `maxWidth?: number`

Maximum column width in pixels.

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", width: 80, maxWidth: 120 },
  {
    key: "description",
    title: "Description",
    type: "text",
    width: 300,
    maxWidth: 500,
  },
];
```

### Column Management

#### `pinnable?: boolean`

Allow pinning this column. Default: `true`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", pinnable: true },
  { key: "name", title: "Name", type: "text", pinnable: true },
  { key: "actions", title: "Actions", type: "text", pinnable: false },
];
```

#### `resizable?: boolean`

Allow resizing this column. Default: `true`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", resizable: true },
  { key: "name", title: "Name", type: "text", resizable: true },
  { key: "actions", title: "Actions", type: "text", resizable: false },
];
```

#### `reorderable?: boolean`

Allow reordering this column. Default: `true`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", reorderable: true },
  { key: "name", title: "Name", type: "text", reorderable: true },
  { key: "actions", title: "Actions", type: "text", reorderable: false },
];
```

#### `visible?: boolean`

Initial visibility of the column. Default: `true`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", visible: true },
  { key: "name", title: "Name", type: "text", visible: true },
  { key: "internalId", title: "Internal ID", type: "number", visible: false },
];
```

### Alignment

#### `align?: "left" | "center" | "right"`

Cell content alignment. Default: `"left"`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", align: "center" },
  { key: "name", title: "Name", type: "text", align: "left" },
  { key: "salary", title: "Salary", type: "currency", align: "right" },
];
```

#### `headerAlign?: "left" | "center" | "right"`

Header text alignment. Default: `"left"`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", headerAlign: "center" },
  { key: "name", title: "Name", type: "text", headerAlign: "left" },
  { key: "salary", title: "Salary", type: "currency", headerAlign: "right" },
];
```

### Styling

#### `className?: string`

CSS class for the column cells.

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", className: "font-mono" },
  { key: "name", title: "Name", type: "text", className: "font-semibold" },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    className: "text-green-600",
  },
];
```

#### `headerClassName?: string`

CSS class for the column header.

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", headerClassName: "bg-gray-100" },
  { key: "name", title: "Name", type: "text", headerClassName: "bg-blue-50" },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    headerClassName: "bg-green-50",
  },
];
```

#### `cellClassName?: string`

CSS class for individual cells (function version available).

```tsx
const columns = [
  {
    key: "status",
    title: "Status",
    type: "text",
    cellClassName: (row) => {
      return row.status === "Active" ? "text-green-600" : "text-red-600";
    },
  },
];
```

### Tooltips

#### `tooltip?: string`

Tooltip for column cells.

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", tooltip: "Unique identifier" },
  {
    key: "name",
    title: "Name",
    type: "text",
    tooltip: "Full name of the employee",
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    tooltip: "Annual salary in USD",
  },
];
```

#### `headerTooltip?: string`

Tooltip for column header.

```tsx
const columns = [
  {
    key: "id",
    title: "ID",
    type: "number",
    headerTooltip: "Click to sort by ID",
  },
  {
    key: "name",
    title: "Name",
    type: "text",
    headerTooltip: "Click to sort by name",
  },
];
```

### Custom Rendering

#### `render?: (row: any) => React.ReactNode`

Custom cell renderer function.

```tsx
import { Badge } from "@/components/ui/badge";

const columns = [
  { key: "id", title: "ID", type: "number" },
  { key: "name", title: "Name", type: "text" },
  {
    key: "status",
    title: "Status",
    render: (row) => (
      <Badge variant={row.status === "Active" ? "default" : "secondary"}>
        {row.status}
      </Badge>
    ),
  },
  {
    key: "progress",
    title: "Progress",
    render: (row) => (
      <div className="flex items-center gap-2">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full"
            style={{ width: `${row.progress}%` }}
          />
        </div>
        <span className="text-sm">{row.progress}%</span>
      </div>
    ),
  },
];
```

### Formatting

#### `formatter?: (value: any, row: any) => string`

Format cell values for display.

```tsx
const columns = [
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    formatter: (value) => `$${value.toLocaleString()}`,
  },
  {
    key: "fullName",
    title: "Full Name",
    type: "text",
    formatter: (value, row) => `${row.firstName} ${row.lastName}`,
  },
  {
    key: "date",
    title: "Date",
    type: "date",
    formatter: (value) => new Date(value).toLocaleDateString(),
  },
];
```

### Validation

#### `validator?: (value: any, row: any) => boolean | string`

Validate cell values.

```tsx
const columns = [
  {
    key: "email",
    title: "Email",
    type: "text",
    validator: (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value) || "Invalid email format";
    },
  },
  {
    key: "age",
    title: "Age",
    type: "number",
    validator: (value) => {
      return (value >= 18 && value <= 65) || "Age must be between 18 and 65";
    },
  },
];
```

### Editing

#### `editable?: boolean`

Allow editing this column. Default: `false`

```tsx
const columns = [
  { key: "id", title: "ID", type: "number", editable: false },
  { key: "name", title: "Name", type: "text", editable: true },
  { key: "email", title: "Email", type: "text", editable: true },
  { key: "salary", title: "Salary", type: "currency", editable: true },
];
```

#### `editor?: React.ComponentType<any>`

Custom editor component.

```tsx
const CustomEditor = ({ value, onChange, row }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-2 py-1 border rounded"
    />
  );
};

const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    editable: true,
    editor: CustomEditor,
  },
];
```

#### `onEdit?: (value: any, row: any) => void`

Callback when cell value is edited.

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    editable: true,
    onEdit: (value, row) => {
      console.log("Name changed:", value, "for row:", row.id);
      // Update data or make API call
    },
  },
];
```

### Grouped Headers

#### `columns?: Column[]`

Sub-columns for grouped headers.

```tsx
const columns = [
  {
    key: "personal",
    title: "Personal Information",
    columns: [
      { key: "firstName", title: "First Name", type: "text" },
      { key: "lastName", title: "Last Name", type: "text" },
      { key: "email", title: "Email", type: "text" },
    ],
  },
  {
    key: "employment",
    title: "Employment Details",
    columns: [
      { key: "department", title: "Department", type: "text" },
      { key: "position", title: "Position", type: "text" },
      { key: "salary", title: "Salary", type: "currency" },
    ],
  },
];
```

## Best Practices

### 1. Use Descriptive Keys

```tsx
// Good
{ key: 'employeeId', title: 'Employee ID', type: 'number' }

// Avoid
{ key: 'id', title: 'ID', type: 'number' }
```

### 2. Choose Appropriate Types

```tsx
// Use specific types for better formatting and validation
{ key: 'salary', title: 'Salary', type: 'currency' }
{ key: 'hireDate', title: 'Hire Date', type: 'date' }
{ key: 'quantity', title: 'Quantity', type: 'number' }
```

### 3. Enable Relevant Features

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true, // Enable sorting
    filterable: true, // Enable filtering
    resizable: true, // Enable resizing
  },
];
```

### 4. Use Custom Renderers for Complex Content

```tsx
const columns = [
  {
    key: "status",
    title: "Status",
    render: (row) => (
      <Badge variant={row.status === "Active" ? "default" : "secondary"}>
        {row.status}
      </Badge>
    ),
  },
];
```

### 5. Provide Meaningful Tooltips

```tsx
const columns = [
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    tooltip: "Annual salary before taxes",
    headerTooltip: "Click to sort by salary",
  },
];
```

## Examples

### Complete Column Configuration

```tsx
const columns = [
  {
    key: "id",
    title: "ID",
    type: "number",
    width: 80,
    minWidth: 60,
    maxWidth: 120,
    align: "center",
    headerAlign: "center",
    sortable: true,
    filterable: false,
    pinnable: true,
    resizable: true,
    reorderable: true,
    visible: true,
    className: "font-mono text-sm",
    headerClassName: "bg-gray-100",
    tooltip: "Unique employee identifier",
    defaultSort: true,
    sortPriority: 1,
  },
  {
    key: "name",
    title: "Full Name",
    type: "text",
    width: 200,
    minWidth: 100,
    sortable: true,
    filterable: true,
    filterType: "text",
    filterPlaceholder: "Search by name...",
    filterDebounceMs: 300,
    align: "left",
    headerAlign: "left",
    className: "font-semibold",
    tooltip: "Employee full name",
    editable: true,
    onEdit: (value, row) => {
      console.log("Name updated:", value, "for employee:", row.id);
    },
  },
  {
    key: "department",
    title: "Department",
    type: "text",
    width: 150,
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Engineering", "Marketing", "Sales", "HR", "Finance"],
    align: "left",
    headerAlign: "left",
    className: "text-blue-600",
    tooltip: "Employee department",
  },
  {
    key: "salary",
    title: "Annual Salary",
    type: "currency",
    width: 120,
    sortable: true,
    filterable: true,
    filterType: "numberRange",
    align: "right",
    headerAlign: "right",
    className: "text-green-600 font-mono",
    tooltip: "Annual salary in USD",
    editable: true,
    validator: (value) => {
      return value >= 0 || "Salary cannot be negative";
    },
  },
  {
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    width: 120,
    sortable: true,
    filterable: true,
    filterType: "dateRange",
    align: "center",
    headerAlign: "center",
    formatter: (value) => new Date(value).toLocaleDateString(),
    tooltip: "Date when employee was hired",
  },
  {
    key: "status",
    title: "Status",
    type: "text",
    width: 100,
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Active", "Inactive", "Pending"],
    align: "center",
    headerAlign: "center",
    render: (row) => (
      <Badge variant={row.status === "Active" ? "default" : "secondary"}>
        {row.status}
      </Badge>
    ),
    tooltip: "Current employment status",
  },
];
```
