# Quick Start

This guide will help you get started with Advanced DataGrid quickly. We'll cover the basic setup and common use cases.

## Basic Example

Here's a simple example to get you started:

```tsx
import DataGrid from "@/components/data-grid";

const data = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
    salary: 75000,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    department: "Marketing",
    salary: 65000,
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    department: "Engineering",
    salary: 80000,
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    department: "Sales",
    salary: 70000,
  },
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
    key: "department",
    title: "Department",
    type: "text",
    sortable: true,
    filterable: true,
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    sortable: true,
    filterable: true,
  },
];

export default function BasicExample() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Employee Directory</h1>
      <DataGrid
        data={data}
        columns={columns}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
      />
    </div>
  );
}
```

## Column Configuration

Columns define how your data is displayed and interacted with. Here are the most common column types:

### Text Columns

```tsx
const textColumns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    sortable: true,
    filterable: true,
  },
  { key: "email", title: "Email", type: "text", filterable: true },
  { key: "description", title: "Description", type: "text" },
];
```

### Number Columns

```tsx
const numberColumns = [
  { key: "id", title: "ID", type: "number" },
  {
    key: "quantity",
    title: "Quantity",
    type: "number",
    sortable: true,
    filterable: true,
  },
  {
    key: "price",
    title: "Price",
    type: "currency",
    sortable: true,
    filterable: true,
  },
];
```

### Date Columns

```tsx
const dateColumns = [
  {
    key: "createdAt",
    title: "Created",
    type: "date",
    sortable: true,
    filterable: true,
  },
  {
    key: "updatedAt",
    title: "Updated",
    type: "date",
    sortable: true,
    filterable: true,
  },
];
```

## Filtering

Enable filtering by setting `filterable: true` on columns:

```tsx
const columns = [
  { key: "name", title: "Name", type: "text", filterable: true },
  {
    key: "department",
    title: "Department",
    type: "text",
    filterType: "multiSelect",
    filterOptions: ["Engineering", "Marketing", "Sales"],
    filterable: true,
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    filterType: "numberRange",
    filterable: true,
  },
  {
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    filterType: "dateRange",
    filterable: true,
  },
];
```

### Filter Types

- **text**: Simple text search (default)
- **multiSelect**: Dropdown with multiple selection options
- **numberRange**: Number range with min/max inputs
- **dateRange**: Date range picker

## Grouping

Enable grouping to organize data by columns:

```tsx
<DataGrid data={data} columns={columns} allowGrouping={true} />
```

Users can drag columns to the grouping panel to create groups. You can also set up default grouping:

```tsx
const defaultGroups = [
  { columnKey: 'department', title: 'Department', sortDirection: 'asc', expanded: true }
]

<DataGrid
  data={data}
  columns={columns}
  allowGrouping={true}
  defaultGroups={defaultGroups}
/>
```

## Selection

Enable row selection with checkboxes:

```tsx
<DataGrid
  data={data}
  columns={columns}
  allowSelection={true}
  onSelectionChange={(selectedRows) => {
    console.log("Selected rows:", selectedRows);
  }}
/>
```

## Export

Enable export functionality:

```tsx
<DataGrid data={data} columns={columns} allowExport={true} />
```

This enables export to multiple formats: CSV, Excel, JSON, XML, PDF, HTML, SQL, Markdown, and Text.

## Column Management

Enable column resizing and reordering:

```tsx
<DataGrid
  data={data}
  columns={columns}
  allowColumnResize={true}
  allowColumnReorder={true}
  onColumnOrderChange={(newOrder) => {
    console.log("New column order:", newOrder);
  }}
/>
```

## Custom Renderers

Create custom cell content:

```tsx
const columns = [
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

## Grouped Headers

Organize columns into logical sections:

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
    key: "employment",
    title: "Employment Details",
    columns: [
      { key: "department", title: "Department", type: "text" },
      { key: "salary", title: "Salary", type: "currency" },
    ],
  },
];
```

## Complete Example

Here's a complete example with all features enabled:

```tsx
import DataGrid from "@/components/data-grid";
import { Badge } from "@/components/ui/badge";

const data = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
    salary: 75000,
    status: "Active",
    progress: 85,
    hireDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    department: "Marketing",
    salary: 65000,
    status: "Active",
    progress: 92,
    hireDate: "2023-03-20",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    department: "Engineering",
    salary: 80000,
    status: "Inactive",
    progress: 45,
    hireDate: "2022-11-10",
  },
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
    key: "department",
    title: "Department",
    type: "text",
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Engineering", "Marketing", "Sales", "HR"],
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
  {
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    sortable: true,
    filterable: true,
    filterType: "dateRange",
  },
];

export default function CompleteExample() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Employee Management</h1>
      <DataGrid
        data={data}
        columns={columns}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        onSelectionChange={(selectedRows) => {
          console.log("Selected rows:", selectedRows);
        }}
        onColumnOrderChange={(newOrder) => {
          console.log("New column order:", newOrder);
        }}
      />
    </div>
  );
}
```

## Next Steps

Now that you have the basics working, you can explore:

- [Advanced Filtering](/guide/filtering) - Learn about complex filtering scenarios
- [Grouping & Aggregation](/guide/grouping) - Master data grouping features
- [Custom Renderers](/guide/custom-renderers) - Create custom cell content
- [Keyboard Shortcuts](/guide/keyboard-shortcuts) - Improve user experience
- [Examples](/examples/) - See more complex implementations

## Common Patterns

### Loading State

```tsx
const [loading, setLoading] = useState(true);
const [data, setData] = useState([]);

useEffect(() => {
  fetchData()
    .then(setData)
    .finally(() => setLoading(false));
}, []);

if (loading) {
  return <div>Loading...</div>;
}

return <DataGrid data={data} columns={columns} />;
```

### Error Handling

```tsx
const [error, setError] = useState(null);

if (error) {
  return <div>Error: {error.message}</div>;
}

return <DataGrid data={data} columns={columns} />;
```

### Empty State

```tsx
{
  data.length === 0 ? (
    <div>No data available</div>
  ) : (
    <DataGrid data={data} columns={columns} />
  );
}
```
