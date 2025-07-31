# Filtering

Advanced DataGrid provides a powerful and flexible filtering system that supports multiple filter types, operators, and advanced features.

## Overview

The filtering system allows users to:

- Filter data by multiple columns simultaneously
- Use different filter types for different data types
- Combine filters with AND/OR operators
- Save and reuse filter presets
- Undo/redo filter changes
- Export filtered data

## Filter Types

### Text Filter

The default filter type for text columns. Supports partial matching and case-insensitive search.

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    filterable: true,
  },
  {
    key: "description",
    title: "Description",
    type: "text",
    filterable: true,
  },
];
```

**Features:**

- Partial text matching
- Case-insensitive search
- Multiple words (searches for all words)
- Real-time filtering as you type

### Multi-Select Filter

Dropdown with multiple selection options. Perfect for categorical data.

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

**Features:**

- Multiple selection from predefined options
- Select all/none options
- Clear individual selections
- Visual indicators for selected items

### Number Range Filter

Filter numeric values within a specified range.

```tsx
const columns = [
  {
    key: "salary",
    title: "Salary",
    type: "currency",
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "age",
    title: "Age",
    type: "number",
    filterable: true,
    filterType: "numberRange",
  },
  {
    key: "quantity",
    title: "Quantity",
    type: "number",
    filterable: true,
    filterType: "numberRange",
  },
];
```

**Features:**

- Min/max value inputs
- Inclusive range filtering
- Auto-formatting for currency and numbers
- Clear range button

### Date Range Filter

Filter date values within a specified range.

```tsx
const columns = [
  {
    key: "hireDate",
    title: "Hire Date",
    type: "date",
    filterable: true,
    filterType: "dateRange",
  },
  {
    key: "createdAt",
    title: "Created",
    type: "date",
    filterable: true,
    filterType: "dateRange",
  },
  {
    key: "updatedAt",
    title: "Updated",
    type: "date",
    filterable: true,
    filterType: "dateRange",
  },
];
```

**Features:**

- Date picker interface
- From/to date selection
- Relative date options (Today, Last 7 days, etc.)
- Clear date range button

## Filter Operators

### AND Operator (Default)

All filters must match for a row to be included.

```tsx
// Example: Department = 'Engineering' AND Salary > 50000
const filters = {
  department: ["Engineering"],
  salary: { min: 50000 },
};
```

### OR Operator

Any filter can match for a row to be included.

```tsx
// Example: Department = 'Engineering' OR Department = 'Marketing'
const filters = {
  department: ["Engineering", "Marketing"],
};
```

### Switching Operators

Users can switch between AND/OR operators using the filter summary panel or keyboard shortcuts.

```tsx
<DataGrid
  data={data}
  columns={columns}
  filterOperator="OR" // Default operator
  onFilterChange={(filters, operator) => {
    console.log("Filters:", filters);
    console.log("Operator:", operator);
  }}
/>
```

## Filter Configuration

### Column-Level Configuration

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    filterable: true, // Enable filtering
    filterType: "text", // Specify filter type (optional, defaults to 'text')
    filterOptions: [], // Options for multiSelect filters
    filterPlaceholder: "Search names...", // Custom placeholder
    filterDebounceMs: 300, // Debounce delay for text filters
  },
];
```

### Global Filter Configuration

```tsx
<DataGrid
  data={data}
  columns={columns}
  filterOperator="AND" // Default operator
  defaultFilters={{
    // Initial filter values
    status: ["Active"],
    department: ["Engineering"],
  }}
  onFilterChange={(filters, operator) => {
    // Handle filter changes
  }}
/>
```

## Filter Presets

Save and reuse common filter combinations.

### Creating Presets

```tsx
const filterPresets = [
  {
    id: "active-engineers",
    name: "Active Engineers",
    filters: {
      status: ["Active"],
      department: ["Engineering"],
    },
    filterOperator: "AND",
  },
  {
    id: "high-salary",
    name: "High Salary Employees",
    filters: {
      salary: { min: 80000 },
    },
    filterOperator: "AND",
  },
];
```

### Using Presets

```tsx
<DataGrid
  data={data}
  columns={columns}
  filterPresets={filterPresets}
  onFilterPresetSave={(preset) => {
    // Save preset to storage
    console.log("Saving preset:", preset);
  }}
  onFilterPresetLoad={(preset) => {
    // Load preset
    console.log("Loading preset:", preset);
  }}
/>
```

## Filter History

### Undo/Redo Functionality

The filtering system maintains a history of filter changes, allowing users to undo and redo actions.

**Keyboard Shortcuts:**

- `Ctrl+Z` - Undo filter change
- `Ctrl+Y` or `Ctrl+Shift+Z` - Redo filter change

**Programmatic Control:**

```tsx
const [canUndo, setCanUndo] = useState(false)
const [canRedo, setCanRedo] = useState(false)

<DataGrid
  data={data}
  columns={columns}
  onFilterHistoryChange={(history) => {
    setCanUndo(history.canUndo)
    setCanRedo(history.canRedo)
  }}
/>
```

## Advanced Filtering

### Custom Filter Functions

For complex filtering logic, you can provide custom filter functions.

```tsx
const columns = [
  {
    key: "complexField",
    title: "Complex Field",
    filterable: true,
    filterFunction: (value, filterValue) => {
      // Custom filtering logic
      return value.includes(filterValue) || value.startsWith(filterValue);
    },
  },
];
```

### Dynamic Filter Options

Update filter options based on data or user input.

```tsx
const [filterOptions, setFilterOptions] = useState(["Option 1", "Option 2"]);

const columns = [
  {
    key: "dynamicField",
    title: "Dynamic Field",
    type: "text",
    filterable: true,
    filterType: "multiSelect",
    filterOptions: filterOptions,
  },
];

// Update options dynamically
useEffect(() => {
  const uniqueValues = [...new Set(data.map((item) => item.dynamicField))];
  setFilterOptions(uniqueValues);
}, [data]);
```

## Filter Events and Callbacks

### Filter Change Events

```tsx
<DataGrid
  data={data}
  columns={columns}
  onFilterChange={(filters, operator) => {
    console.log("Filters changed:", filters);
    console.log("Operator:", operator);
  }}
  onFilterApply={(filters, operator) => {
    console.log("Filters applied:", filters);
  }}
  onFilterClear={() => {
    console.log("All filters cleared");
  }}
/>
```

### Filter State Management

```tsx
const [currentFilters, setCurrentFilters] = useState({})
const [filterOperator, setFilterOperator] = useState('AND')

<DataGrid
  data={data}
  columns={columns}
  defaultFilters={currentFilters}
  filterOperator={filterOperator}
  onFilterChange={(filters, operator) => {
    setCurrentFilters(filters)
    setFilterOperator(operator)
  }}
/>
```

## Performance Considerations

### Debouncing

Text filters are automatically debounced to prevent excessive re-renders.

```tsx
const columns = [
  {
    key: "name",
    title: "Name",
    type: "text",
    filterable: true,
    filterDebounceMs: 500, // Custom debounce delay
  },
];
```

### Large Datasets

For large datasets, consider:

- Using server-side filtering
- Implementing virtual scrolling
- Limiting the number of concurrent filters
- Using efficient data structures

```tsx
// Server-side filtering example
const handleFilterChange = async (filters, operator) => {
  setLoading(true);
  try {
    const response = await fetch("/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filters, operator }),
    });
    const filteredData = await response.json();
    setData(filteredData);
  } catch (error) {
    console.error("Filter error:", error);
  } finally {
    setLoading(false);
  }
};
```

## Best Practices

### 1. Choose Appropriate Filter Types

- Use `text` for general text search
- Use `multiSelect` for categorical data with predefined options
- Use `numberRange` for numeric values
- Use `dateRange` for date values

### 2. Provide Meaningful Options

```tsx
// Good: Clear, specific options
filterOptions: ["Active", "Inactive", "Pending"];

// Avoid: Too many or unclear options
filterOptions: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
```

### 3. Use Descriptive Placeholders

```tsx
const columns = [
  {
    key: "email",
    title: "Email",
    type: "text",
    filterable: true,
    filterPlaceholder: "Search by email address...",
  },
];
```

### 4. Handle Empty States

```tsx
const [filteredData, setFilteredData] = useState(data);

useEffect(() => {
  if (Object.keys(currentFilters).length === 0) {
    setFilteredData(data);
  } else {
    // Apply filters
    const filtered = applyFilters(data, currentFilters, filterOperator);
    setFilteredData(filtered);
  }
}, [data, currentFilters, filterOperator]);
```

### 5. Provide Clear Feedback

```tsx
<DataGrid
  data={data}
  columns={columns}
  onFilterChange={(filters, operator) => {
    const activeFilters = Object.keys(filters).length;
    if (activeFilters > 0) {
      toast.success(`${activeFilters} filter(s) active`);
    }
  }}
/>
```

## Troubleshooting

### Common Issues

**Q: Filters are not working**
A: Ensure `filterable: true` is set on the column and the data type matches the filter type.

**Q: Multi-select filter shows no options**
A: Check that `filterOptions` array is provided and contains the expected values.

**Q: Date filters are not working**
A: Ensure dates are in a consistent format (ISO 8601 recommended).

**Q: Performance is slow with many filters**
A: Consider debouncing text filters and using server-side filtering for large datasets.

### Debugging

Enable debug mode to see filter operations:

```tsx
<DataGrid
  data={data}
  columns={columns}
  debug={true} // Enable debug mode
  onFilterChange={(filters, operator) => {
    console.log("Debug - Filters:", filters);
    console.log("Debug - Operator:", operator);
  }}
/>
```
