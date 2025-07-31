# Examples

This section provides comprehensive examples of Advanced DataGrid in action. Each example demonstrates different features and use cases.

## Basic Examples

### Simple Data Grid

A basic data grid with minimal configuration.

```tsx
import DataGrid from "@/components/data-grid";

const data = [
  { id: 1, name: "Product A", price: 29.99, category: "Electronics" },
  { id: 2, name: "Product B", price: 49.99, category: "Clothing" },
  { id: 3, name: "Product C", price: 19.99, category: "Books" },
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
  {
    key: "price",
    title: "Price",
    type: "currency",
    sortable: true,
    filterable: true,
  },
  {
    key: "category",
    title: "Category",
    type: "text",
    sortable: true,
    filterable: true,
  },
];

export default function SimpleExample() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Product Catalog</h1>
      <DataGrid
        data={data}
        columns={columns}
        allowSelection={true}
        allowExport={true}
      />
    </div>
  );
}
```

### Employee Directory

A more comprehensive example with all basic features enabled.

```tsx
import DataGrid from "@/components/data-grid";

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
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    department: "Marketing",
    salary: 65000,
    hireDate: "2023-03-20",
    status: "Active",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    department: "Engineering",
    salary: 80000,
    hireDate: "2022-11-10",
    status: "Inactive",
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
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    sortable: true,
    filterable: true,
    filterType: "dateRange",
  },
  {
    key: "status",
    title: "Status",
    type: "text",
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Active", "Inactive"],
  },
];

export default function EmployeeDirectory() {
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
        onSelectionChange={(selectedRows) => {
          console.log("Selected employees:", selectedRows);
        }}
      />
    </div>
  );
}
```

## Advanced Examples

### Sales Dashboard

A complex example with custom renderers, grouping, and aggregations.

```tsx
import DataGrid from "@/components/data-grid";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const data = [
  {
    id: 1,
    product: "Laptop",
    category: "Electronics",
    region: "North America",
    sales: 125000,
    target: 100000,
    profit: 25000,
    date: "2024-01-15",
  },
  {
    id: 2,
    product: "Smartphone",
    category: "Electronics",
    region: "Europe",
    sales: 98000,
    target: 120000,
    profit: 19600,
    date: "2024-01-15",
  },
  {
    id: 3,
    product: "T-Shirt",
    category: "Clothing",
    region: "North America",
    sales: 45000,
    target: 50000,
    profit: 9000,
    date: "2024-01-15",
  },
];

const columns = [
  { key: "id", title: "ID", type: "number" },
  {
    key: "product",
    title: "Product",
    type: "text",
    sortable: true,
    filterable: true,
  },
  {
    key: "category",
    title: "Category",
    type: "text",
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Electronics", "Clothing", "Books", "Home"],
  },
  {
    key: "region",
    title: "Region",
    type: "text",
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["North America", "Europe", "Asia", "South America"],
  },
  {
    key: "sales",
    title: "Sales",
    type: "currency",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "target",
    title: "Target",
    type: "currency",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "profit",
    title: "Profit",
    type: "currency",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "performance",
    title: "Performance",
    render: (row) => {
      const percentage = (row.sales / row.target) * 100;
      const variant =
        percentage >= 100
          ? "default"
          : percentage >= 80
          ? "secondary"
          : "destructive";

      return (
        <div className="flex items-center gap-2">
          <Progress value={Math.min(percentage, 100)} className="w-20" />
          <Badge variant={variant}>{percentage.toFixed(1)}%</Badge>
        </div>
      );
    },
  },
  {
    key: "date",
    title: "Date",
    type: "date",
    sortable: true,
    filterable: true,
    filterType: "dateRange",
  },
];

const defaultGroups = [
  {
    columnKey: "category",
    title: "Category",
    sortDirection: "asc",
    expanded: true,
  },
  {
    columnKey: "region",
    title: "Region",
    sortDirection: "asc",
    expanded: true,
  },
];

const aggregationConfig = [
  { columnKey: "sales", functions: ["sum", "avg"] },
  { columnKey: "profit", functions: ["sum", "avg"] },
  { columnKey: "target", functions: ["sum"] },
];

export default function SalesDashboard() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Sales Dashboard</h1>
      <DataGrid
        data={data}
        columns={columns}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        defaultGroups={defaultGroups}
        aggregationConfig={aggregationConfig}
        showSummaryRow={true}
        onSelectionChange={(selectedRows) => {
          console.log("Selected sales records:", selectedRows);
        }}
      />
    </div>
  );
}
```

### Project Management

An example with complex data relationships and custom renderers.

```tsx
import DataGrid from "@/components/data-grid";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const data = [
  {
    id: 1,
    name: "Website Redesign",
    status: "In Progress",
    priority: "High",
    assignee: "John Doe",
    assigneeAvatar: "/avatars/john.jpg",
    progress: 75,
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    budget: 50000,
    spent: 37500,
    tasks: 24,
    completed: 18,
  },
  {
    id: 2,
    name: "Mobile App Development",
    status: "Planning",
    priority: "Medium",
    assignee: "Jane Smith",
    assigneeAvatar: "/avatars/jane.jpg",
    progress: 25,
    startDate: "2024-02-01",
    endDate: "2024-06-30",
    budget: 100000,
    spent: 25000,
    tasks: 45,
    completed: 11,
  },
];

const columns = [
  { key: "id", title: "ID", type: "number" },
  {
    key: "name",
    title: "Project Name",
    type: "text",
    sortable: true,
    filterable: true,
  },
  {
    key: "status",
    title: "Status",
    render: (row) => {
      const variants = {
        Planning: "secondary",
        "In Progress": "default",
        Completed: "default",
        "On Hold": "destructive",
      };
      return <Badge variant={variants[row.status]}>{row.status}</Badge>;
    },
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Planning", "In Progress", "Completed", "On Hold"],
  },
  {
    key: "priority",
    title: "Priority",
    render: (row) => {
      const variants = {
        Low: "secondary",
        Medium: "default",
        High: "destructive",
      };
      return <Badge variant={variants[row.priority]}>{row.priority}</Badge>;
    },
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Low", "Medium", "High"],
  },
  {
    key: "assignee",
    title: "Assignee",
    render: (row) => (
      <div className="flex items-center gap-2">
        <Avatar className="w-6 h-6">
          <AvatarImage src={row.assigneeAvatar} />
          <AvatarFallback>
            {row.assignee
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <span>{row.assignee}</span>
      </div>
    ),
    sortable: true,
    filterable: true,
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
        <span className="text-sm w-12">{row.progress}%</span>
      </div>
    ),
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "budget",
    title: "Budget",
    type: "currency",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "spent",
    title: "Spent",
    type: "currency",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "tasks",
    title: "Tasks",
    render: (row) => (
      <span>
        {row.completed}/{row.tasks}
      </span>
    ),
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "startDate",
    title: "Start Date",
    type: "date",
    sortable: true,
    filterable: true,
    filterType: "dateRange",
  },
  {
    key: "endDate",
    title: "End Date",
    type: "date",
    sortable: true,
    filterable: true,
    filterType: "dateRange",
  },
];

export default function ProjectManagement() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Project Management</h1>
      <DataGrid
        data={data}
        columns={columns}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        showSummaryRow={true}
        onSelectionChange={(selectedRows) => {
          console.log("Selected projects:", selectedRows);
        }}
      />
    </div>
  );
}
```

## Interactive Examples

### Real-time Data

An example showing how to handle real-time data updates.

```tsx
import { useState, useEffect } from "react";
import DataGrid from "@/components/data-grid";

export default function RealTimeExample() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setData((prevData) =>
        prevData.map((item) => ({
          ...item,
          value: Math.random() * 100,
          timestamp: new Date().toISOString(),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Initial data load
    const loadData = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setData([
        {
          id: 1,
          name: "Sensor A",
          value: 45.2,
          status: "Active",
          timestamp: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Sensor B",
          value: 67.8,
          status: "Active",
          timestamp: new Date().toISOString(),
        },
        {
          id: 3,
          name: "Sensor C",
          value: 23.1,
          status: "Inactive",
          timestamp: new Date().toISOString(),
        },
      ]);
      setLoading(false);
    };

    loadData();
  }, []);

  const columns = [
    { key: "id", title: "ID", type: "number" },
    {
      key: "name",
      title: "Sensor Name",
      type: "text",
      sortable: true,
      filterable: true,
    },
    {
      key: "value",
      title: "Value",
      type: "number",
      sortable: true,
      filterable: true,
      filterType: "numberRange",
    },
    {
      key: "status",
      title: "Status",
      type: "text",
      sortable: true,
      filterable: true,
      filterType: "multiSelect",
      filterOptions: ["Active", "Inactive"],
    },
    {
      key: "timestamp",
      title: "Last Update",
      type: "date",
      sortable: true,
      filterable: true,
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Real-time Sensor Data</h1>
      <DataGrid
        data={data}
        columns={columns}
        loading={loading}
        allowSelection={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        onSelectionChange={(selectedRows) => {
          console.log("Selected sensors:", selectedRows);
        }}
      />
    </div>
  );
}
```

## Customization Examples

### Themed Data Grid

An example with custom styling and themes.

```tsx
import DataGrid from "@/components/data-grid";

const data = [
  { id: 1, name: "Theme A", category: "Light", downloads: 1500, rating: 4.5 },
  { id: 2, name: "Theme B", category: "Dark", downloads: 2300, rating: 4.8 },
  { id: 3, name: "Theme C", category: "Light", downloads: 800, rating: 4.2 },
];

const columns = [
  { key: "id", title: "ID", type: "number" },
  {
    key: "name",
    title: "Theme Name",
    type: "text",
    sortable: true,
    filterable: true,
  },
  {
    key: "category",
    title: "Category",
    type: "text",
    sortable: true,
    filterable: true,
    filterType: "multiSelect",
    filterOptions: ["Light", "Dark", "Colorful"],
  },
  {
    key: "downloads",
    title: "Downloads",
    type: "number",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "rating",
    title: "Rating",
    type: "number",
    sortable: true,
    filterable: true,
    filterType: "numberRange",
  },
];

export default function ThemedExample() {
  return (
    <div className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-purple-800">Theme Gallery</h1>
      <DataGrid
        data={data}
        columns={columns}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        className="bg-white rounded-lg shadow-lg border border-purple-200"
        onSelectionChange={(selectedRows) => {
          console.log("Selected themes:", selectedRows);
        }}
      />
    </div>
  );
}
```

## Next Steps

Explore more examples:

- [Simple Example](/examples/simple) - Basic product catalog
- [Advanced Example](/examples/advanced) - Employee directory with all features
- [Custom Renderers](/examples/custom-renderers) - Custom cell content examples
- [Grouping & Aggregation](/examples/grouping) - Advanced grouping features

Each example demonstrates different aspects of Advanced DataGrid and can be used as a starting point for your own implementations.
