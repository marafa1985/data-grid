"use client";

import DataGrid from "@/components/data-grid-new";
import { Badge } from "@/components/ui/badge";

// Sample employee data
const employeeData = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@company.com",
    department: "Engineering",
    position: "Senior Developer",
    salary: 95000,
    startDate: "2020-03-15",
    status: "Active",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@company.com",
    department: "Marketing",
    position: "Marketing Manager",
    salary: 78000,
    startDate: "2019-07-22",
    status: "Active",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@company.com",
    department: "Sales",
    position: "Sales Representative",
    salary: 65000,
    startDate: "2021-01-10",
    status: "Active",
    rating: 4.2,
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah.wilson@company.com",
    department: "HR",
    position: "HR Specialist",
    salary: 58000,
    startDate: "2020-11-05",
    status: "On Leave",
    rating: 4.6,
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.brown@company.com",
    department: "Engineering",
    position: "DevOps Engineer",
    salary: 88000,
    startDate: "2019-09-18",
    status: "Active",
    rating: 4.7,
  },
  {
    id: 6,
    name: "Lisa Garcia",
    email: "lisa.garcia@company.com",
    department: "Design",
    position: "UX Designer",
    salary: 72000,
    startDate: "2021-04-12",
    status: "Active",
    rating: 4.4,
  },
  {
    id: 7,
    name: "Tom Anderson",
    email: "tom.anderson@company.com",
    department: "Finance",
    position: "Financial Analyst",
    salary: 68000,
    startDate: "2020-08-30",
    status: "Active",
    rating: 4.1,
  },
  {
    id: 8,
    name: "Emily Davis",
    email: "emily.davis@company.com",
    department: "Marketing",
    position: "Content Specialist",
    salary: 55000,
    startDate: "2021-06-14",
    status: "Inactive",
    rating: 4.0,
  },
  {
    id: 9,
    name: "Chris Lee",
    email: "chris.lee@company.com",
    department: "Engineering",
    position: "Frontend Developer",
    salary: 82000,
    startDate: "2020-12-01",
    status: "Active",
    rating: 4.3,
  },
  {
    id: 10,
    name: "Anna Martinez",
    email: "anna.martinez@company.com",
    department: "Sales",
    position: "Account Manager",
    salary: 75000,
    startDate: "2019-05-20",
    status: "Active",
    rating: 4.9,
  },
];

// Column configuration with custom renderers
const employeeColumns = [
  {
    key: "id",
    title: "ID",
    type: "number" as const,
    width: 60,
    sortable: true,
  },
  {
    key: "name",
    title: "Full Name",
    type: "text" as const,
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    key: "email",
    title: "Email",
    type: "text" as const,
    filterable: true,
    width: 200,
  },
  {
    key: "department",
    title: "Department",
    type: "text" as const,
    filterable: true,
    filterType: "multiSelect" as const,
    filterOptions: [
      "Engineering",
      "Marketing",
      "Sales",
      "HR",
      "Design",
      "Finance",
    ],
    width: 120,
  },
  {
    key: "position",
    title: "Position",
    type: "text" as const,
    filterable: true,
    width: 150,
  },
  {
    key: "salary",
    title: "Salary",
    type: "currency" as const,
    sortable: true,
    filterable: true,
    filterType: "numberRange" as const,
    width: 120,
  },
  {
    key: "startDate",
    title: "Start Date",
    type: "date" as const,
    sortable: true,
    filterable: true,
    filterType: "dateRange" as const,
    width: 120,
  },
  {
    key: "status",
    title: "Status",
    type: "text" as const,
    filterable: true,
    filterType: "multiSelect" as const,
    filterOptions: ["Active", "Inactive", "On Leave"],
    width: 100,
    render: (row: any) => (
      <Badge
        variant={
          row.status === "Active"
            ? "default"
            : row.status === "On Leave"
            ? "secondary"
            : "destructive"
        }
      >
        {row.status}
      </Badge>
    ),
  },
  {
    key: "rating",
    title: "Rating",
    type: "number" as const,
    sortable: true,
    width: 100,
    render: (row: any) => (
      <div className="flex items-center gap-1">
        <span>{row.rating}</span>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`text-sm ${
                star <= Math.floor(row.rating)
                  ? "text-yellow-500"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    ),
  },
];

export default function BasicExample() {
  const handleColumnOrderChange = (newOrder: string[]) => {
    console.log("Column order changed:", newOrder);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">Employee Directory</h2>
        <p className="text-muted-foreground">
          A comprehensive example showcasing all major data grid features with
          employee data.
        </p>
      </div>

      <DataGrid
        data={employeeData}
        columns={employeeColumns}
        pageSize={10}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        onColumnOrderChange={handleColumnOrderChange}
      />

      <div className="text-sm text-muted-foreground space-y-2">
        <h3 className="font-semibold">Features demonstrated:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>All column types (text, number, currency, date)</li>
          <li>
            All filter types (text, multi-select, number range, date range)
          </li>
          <li>Custom renderers for status badges and star ratings</li>
          <li>
            Drag-and-drop grouping (try dragging Department to group panel)
          </li>
          <li>Column management (visibility, pinning, resizing, reordering)</li>
          <li>Export functionality with multiple format options</li>
          <li>Keyboard shortcuts (press ? for help)</li>
          <li>Row selection and bulk operations</li>
        </ul>

        <h3 className="font-semibold mt-4">Try these actions:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Drag the "Department" column header to the grouping panel</li>
          <li>Use the filter dropdowns to filter by department or status</li>
          <li>Click the "Columns" button to show/hide or pin columns</li>
          <li>Press Ctrl+F to focus the global search</li>
          <li>Press ? to see all keyboard shortcuts</li>
        </ul>
      </div>
    </div>
  );
}
