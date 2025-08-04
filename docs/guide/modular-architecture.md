# Data Grid Modular Architecture

This document describes the new modular architecture for the Advanced Data Grid component, which has been split into smaller, more manageable components following the Atomic Design pattern.

## Overview

The original `data-grid.tsx` file (2,590 lines) has been refactored into a modular structure with:

- **Custom Hook**: `useDataGrid` - Contains all the complex logic and state management
- **Organism Components**: High-level components that compose multiple molecules
- **Molecule Components**: Mid-level components that compose atoms
- **Atom Components**: Basic UI components (already existed)

## File Structure

```
components/
├── data-grid.tsx (original - 2,590 lines)
├── data-grid-new.tsx (new modular version - ~200 lines)
├── organisms/
│   ├── data-grid-toolbar.tsx
│   ├── data-grid-table.tsx
│   ├── data-grid-pagination.tsx
│   ├── data-grid-keyboard-help.tsx
│   └── data-grid-advanced-settings.tsx
├── molecules/ (existing)
└── atoms/ (existing)

hooks/
└── use-data-grid.ts (custom hook with all logic)

docs/
└── modular-architecture.md (this file)
```

## Component Breakdown

### 1. Custom Hook: `useDataGrid`

**Location**: `hooks/use-data-grid.ts`
**Lines**: ~1,200 lines
**Purpose**: Contains all the complex logic, state management, and event handlers

**Key Features**:

- State management for all grid functionality
- Sorting, filtering, and pagination logic
- Column resizing and reordering
- Grouping and aggregation
- Keyboard shortcuts
- File import/export operations
- History management (undo/redo)

**Returns**: An object with all state, computed values, and event handlers

### 2. Organism Components

#### `DataGridToolbar`

**Location**: `components/organisms/data-grid-toolbar.tsx`
**Purpose**: Handles the main toolbar with search, page size, and action buttons

**Features**:

- Global search input
- Page size selector
- Show/Hide controls dropdown
- Column and filter panel toggles
- Export button
- Keyboard help button

#### `DataGridTable`

**Location**: `components/organisms/data-grid-table.tsx`
**Purpose**: Renders the main data table with headers and rows

**Features**:

- Multi-level header rendering
- Row and group rendering
- Column pinning and resizing
- Drag and drop for column reordering
- Summary row
- Empty state handling

#### `DataGridPagination`

**Location**: `components/organisms/data-grid-pagination.tsx`
**Purpose**: Handles pagination controls

**Features**:

- Page navigation buttons
- Page info display
- First/last page shortcuts

#### `DataGridKeyboardHelp`

**Location**: `components/organisms/data-grid-keyboard-help.tsx`
**Purpose**: Displays keyboard shortcuts help dialog

**Features**:

- Categorized shortcuts
- Tips and usage information
- Responsive layout

#### `DataGridAdvancedSettings`

**Location**: `components/organisms/data-grid-advanced-settings.tsx`
**Purpose**: Manages the advanced settings panel with tabs

**Features**:

- Filter presets
- Group aggregations
- Group templates
- Group filtering
- Group sorting

### 3. Main Component: `DataGrid`

**Location**: `components/data-grid-new.tsx`
**Purpose**: Orchestrates all the components and provides the main interface

**Features**:

- Uses the `useDataGrid` hook for all logic
- Composes organism components
- Handles prop passing and event delegation
- Maintains clean separation of concerns

## Benefits of the New Architecture

### 1. **Maintainability**

- Each component has a single responsibility
- Easier to locate and fix bugs
- Simpler to add new features

### 2. **Reusability**

- Components can be used independently
- Custom hooks can be reused in other projects
- Better testability

### 3. **Performance**

- Smaller bundle sizes when importing specific components
- Better code splitting opportunities
- Reduced re-renders through focused components

### 4. **Developer Experience**

- Easier to understand and navigate
- Better IDE support with smaller files
- Clearer component boundaries

### 5. **Team Collaboration**

- Multiple developers can work on different components
- Reduced merge conflicts
- Clear ownership of components

## Migration Guide

### From Old to New

1. **Replace the import**:

   ```tsx
   // Old
   import DataGrid from "@/components/data-grid";

   // New
   import DataGrid from "@/components/data-grid-new";
   ```

2. **Props remain the same**:

   ```tsx
   <DataGrid
     data={data}
     columns={columns}
     pageSize={10}
     allowSelection={true}
     allowGrouping={true}
     allowExport={true}
     allowColumnResize={true}
     allowColumnReorder={true}
   />
   ```

3. **All functionality is preserved**:
   - Sorting, filtering, pagination
   - Column resizing and reordering
   - Grouping and aggregation
   - Keyboard shortcuts
   - Export/import functionality

## Usage Examples

### Basic Usage

```tsx
import DataGrid from "@/components/data-grid-new";

const MyComponent = () => {
  const data = [
    /* your data */
  ];
  const columns = [
    /* your columns */
  ];

  return (
    <DataGrid
      data={data}
      columns={columns}
      pageSize={25}
      allowSelection={true}
      allowExport={true}
    />
  );
};
```

### Using Individual Components

```tsx
import { DataGridToolbar } from "@/components/organisms/data-grid-toolbar";
import { useDataGrid } from "@/hooks/use-data-grid";

const CustomGrid = () => {
  const gridLogic = useDataGrid({
    data,
    columns,
    allowSelection: true,
  });

  return (
    <div>
      <DataGridToolbar
        globalFilter={gridLogic.globalFilter}
        onGlobalFilterChange={gridLogic.setGlobalFilter}
        // ... other props
      />
      {/* Custom table implementation */}
    </div>
  );
};
```

## Future Enhancements

1. **TypeScript Improvements**: Better type definitions for all components
2. **Performance Optimizations**: React.memo and useMemo optimizations
3. **Accessibility**: Enhanced ARIA labels and keyboard navigation
4. **Testing**: Comprehensive unit and integration tests
5. **Documentation**: Storybook stories for each component
6. **Theming**: Better theme support and customization options

## Contributing

When contributing to the data grid:

1. **Add new features** to the appropriate organism component
2. **Modify logic** in the `useDataGrid` hook
3. **Create new components** following the atomic design pattern
4. **Update documentation** for any new components or features
5. **Add tests** for new functionality

## Conclusion

The new modular architecture provides a much more maintainable and scalable foundation for the Advanced Data Grid component. The separation of concerns makes it easier to understand, modify, and extend the functionality while preserving all existing features.
