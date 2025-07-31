# Keyboard Shortcuts

Advanced DataGrid provides comprehensive keyboard navigation and shortcuts to enhance user experience and accessibility.

## Overview

The keyboard shortcuts system is designed to:

- Improve productivity for power users
- Ensure accessibility compliance (WCAG 2.1)
- Provide alternative navigation methods
- Support screen readers and assistive technologies

## General Shortcuts

### Navigation

| Shortcut          | Action                     | Description                                        |
| ----------------- | -------------------------- | -------------------------------------------------- |
| `Tab`             | Next focusable element     | Navigate through interactive elements              |
| `Shift+Tab`       | Previous focusable element | Navigate backwards through elements                |
| `Enter` / `Space` | Activate element           | Select, open, or execute current element           |
| `Escape`          | Close/Cancel               | Close dialogs, clear selection, cancel operations  |
| `F2`              | Edit cell                  | Enter edit mode for the current cell (if editable) |

### Selection

| Shortcut       | Action           | Description                                    |
| -------------- | ---------------- | ---------------------------------------------- |
| `Ctrl+A`       | Select all       | Select all visible rows                        |
| `Ctrl+Shift+A` | Deselect all     | Clear all selections                           |
| `Space`        | Toggle selection | Toggle selection of current row                |
| `Shift+Space`  | Range selection  | Select range from last selected to current row |

### Search and Filter

| Shortcut       | Action            | Description                    |
| -------------- | ----------------- | ------------------------------ |
| `Ctrl+F`       | Focus search      | Focus the global search input  |
| `Ctrl+Shift+F` | Open filter panel | Open the advanced filter panel |
| `Delete`       | Clear filters     | Clear all active filters       |
| `Ctrl+Z`       | Undo filter       | Undo last filter change        |
| `Ctrl+Y`       | Redo filter       | Redo last undone filter change |
| `Ctrl+Shift+Z` | Redo filter (alt) | Alternative redo shortcut      |

## Pagination Shortcuts

### Page Navigation

| Shortcut | Action              | Description                        |
| -------- | ------------------- | ---------------------------------- |
| `J`      | Next page           | Go to next page                    |
| `K`      | Previous page       | Go to previous page                |
| `Home`   | First page          | Go to first page                   |
| `End`    | Last page           | Go to last page                    |
| `Alt+N`  | Next page (alt)     | Alternative next page shortcut     |
| `Alt+P`  | Previous page (alt) | Alternative previous page shortcut |
| `Alt+1`  | First page (alt)    | Alternative first page shortcut    |
| `Alt+0`  | Last page (alt)     | Alternative last page shortcut     |

### Page Size

| Shortcut | Action            | Description          |
| -------- | ----------------- | -------------------- |
| `Alt+5`  | 5 rows per page   | Set page size to 5   |
| `Alt+1`  | 10 rows per page  | Set page size to 10  |
| `Alt+2`  | 20 rows per page  | Set page size to 20  |
| `Alt+5`  | 50 rows per page  | Set page size to 50  |
| `Alt+0`  | 100 rows per page | Set page size to 100 |

## Panel Shortcuts

### Panel Navigation

| Shortcut | Action                | Description                       |
| -------- | --------------------- | --------------------------------- |
| `Alt+C`  | Toggle columns panel  | Show/hide column visibility panel |
| `Alt+F`  | Toggle filter panel   | Show/hide advanced filter panel   |
| `Alt+G`  | Toggle grouping panel | Show/hide grouping panel          |
| `Alt+S`  | Toggle settings panel | Show/hide settings panel          |

### Panel Actions

| Shortcut | Action             | Description                     |
| -------- | ------------------ | ------------------------------- |
| `Ctrl+E` | Open export dialog | Open export options dialog      |
| `Ctrl+P` | Open print dialog  | Open print options              |
| `Ctrl+S` | Save configuration | Save current grid configuration |

## View Options

### Display Modes

| Shortcut | Action              | Description                                   |
| -------- | ------------------- | --------------------------------------------- |
| `Alt+M`  | Toggle compact mode | Switch between normal and compact row display |
| `Alt+R`  | Toggle row numbers  | Show/hide row numbers                         |
| `Alt+S`  | Toggle summary row  | Show/hide summary row with totals             |
| `Alt+H`  | Toggle header       | Show/hide column headers                      |
| `Alt+G`  | Toggle groups       | Expand/collapse all groups                    |

### Column Management

| Shortcut | Action                   | Description                           |
| -------- | ------------------------ | ------------------------------------- |
| `Alt+V`  | Toggle column visibility | Open column visibility panel          |
| `Alt+R`  | Reset column order       | Reset columns to default order        |
| `Alt+A`  | Auto-size columns        | Automatically size columns to content |
| `Alt+D`  | Distribute columns       | Evenly distribute column widths       |

## Grouping Shortcuts

### Group Management

| Shortcut | Action                 | Description                    |
| -------- | ---------------------- | ------------------------------ |
| `Alt+G`  | Toggle grouping        | Enable/disable grouping mode   |
| `Alt+E`  | Expand all groups      | Expand all collapsed groups    |
| `Alt+C`  | Collapse all groups    | Collapse all expanded groups   |
| `Alt+T`  | Toggle group templates | Switch between group templates |

### Group Navigation

| Shortcut      | Action              | Description                             |
| ------------- | ------------------- | --------------------------------------- |
| `Arrow Up`    | Previous group/item | Navigate to previous group or item      |
| `Arrow Down`  | Next group/item     | Navigate to next group or item          |
| `Arrow Left`  | Collapse group      | Collapse current group                  |
| `Arrow Right` | Expand group        | Expand current group                    |
| `Enter`       | Toggle group        | Toggle expand/collapse of current group |

## Export Shortcuts

### Export Actions

| Shortcut       | Action        | Description                  |
| -------------- | ------------- | ---------------------------- |
| `Ctrl+E`       | Export dialog | Open export options dialog   |
| `Ctrl+Shift+C` | Export CSV    | Quick export to CSV format   |
| `Ctrl+Shift+X` | Export Excel  | Quick export to Excel format |
| `Ctrl+Shift+J` | Export JSON   | Quick export to JSON format  |
| `Ctrl+Shift+P` | Export PDF    | Quick export to PDF format   |

## Accessibility Features

### Screen Reader Support

The component includes comprehensive ARIA labels and roles:

```tsx
<DataGrid
  data={data}
  columns={columns}
  aria-label="Employee data table"
  aria-describedby="table-description"
  role="grid"
/>
```

### Focus Management

- **Logical tab order**: Elements are arranged in a logical tab sequence
- **Focus indicators**: Clear visual indicators for focused elements
- **Focus trapping**: Focus is trapped within dialogs and panels
- **Focus restoration**: Focus returns to the last active element when dialogs close

### High Contrast Support

The component supports high contrast mode and provides:

- High contrast color schemes
- Clear focus indicators
- Sufficient color contrast ratios
- Alternative visual cues

## Customizing Shortcuts

### Disabling Shortcuts

```tsx
<DataGrid
  data={data}
  columns={columns}
  keyboardShortcuts={false} // Disable all shortcuts
  shortcuts={{
    navigation: false, // Disable navigation shortcuts
    selection: false, // Disable selection shortcuts
    filtering: false, // Disable filtering shortcuts
    export: false, // Disable export shortcuts
  }}
/>
```

### Custom Shortcuts

```tsx
<DataGrid
  data={data}
  columns={columns}
  shortcuts={{
    // Custom shortcuts
    "Ctrl+Shift+S": "saveData",
    "Alt+Q": "quickFilter",
    F1: "showHelp",
  }}
  onShortcut={(shortcut, action) => {
    console.log("Shortcut pressed:", shortcut, action);
    // Handle custom shortcuts
    switch (action) {
      case "saveData":
        saveCurrentData();
        break;
      case "quickFilter":
        openQuickFilter();
        break;
      case "showHelp":
        showHelpDialog();
        break;
    }
  }}
/>
```

## Mobile Support

### Touch Gestures

On mobile devices, the component supports:

- **Tap**: Select row or activate element
- **Long press**: Context menu or selection mode
- **Swipe**: Navigate between pages or panels
- **Pinch**: Zoom in/out (if supported)
- **Pull to refresh**: Refresh data (if implemented)

### Mobile Shortcuts

| Gesture              | Action          | Description                    |
| -------------------- | --------------- | ------------------------------ |
| **Tap**              | Select/Activate | Select row or activate element |
| **Double tap**       | Edit/Expand     | Edit cell or expand group      |
| **Long press**       | Context menu    | Open context menu              |
| **Swipe left/right** | Navigate        | Navigate between pages         |
| **Swipe up/down**    | Scroll          | Scroll through data            |

## Help and Discovery

### Help Dialog

Press `?` or `F1` to open the keyboard shortcuts help dialog:

```tsx
<DataGrid
  data={data}
  columns={columns}
  showHelpShortcut={true}
  helpContent={{
    title: "Keyboard Shortcuts",
    sections: [
      {
        title: "Navigation",
        shortcuts: [
          { key: "Tab", description: "Next element" },
          { key: "Shift+Tab", description: "Previous element" },
        ],
      },
    ],
  }}
/>
```

### Tooltips

Hover over interactive elements to see tooltips with keyboard shortcuts:

```tsx
<DataGrid
  data={data}
  columns={columns}
  showShortcutTooltips={true}
  tooltipDelay={500}
/>
```

## Best Practices

### 1. Consistency

- Use standard shortcuts where possible (Ctrl+C, Ctrl+V, etc.)
- Maintain consistency across your application
- Follow platform conventions (Cmd on Mac, Ctrl on Windows/Linux)

### 2. Discoverability

- Provide help documentation
- Show shortcuts in tooltips
- Include shortcuts in context menus
- Offer a help dialog (accessible via ? key)

### 3. Accessibility

- Ensure all functionality is accessible via keyboard
- Provide clear focus indicators
- Support screen readers
- Test with assistive technologies

### 4. User Preferences

```tsx
const [userPreferences, setUserPreferences] = useState({
  shortcutsEnabled: true,
  soundEnabled: false,
  animationEnabled: true
})

<DataGrid
  data={data}
  columns={columns}
  keyboardShortcuts={userPreferences.shortcutsEnabled}
  onPreferencesChange={setUserPreferences}
/>
```

## Troubleshooting

### Common Issues

**Q: Shortcuts are not working**
A: Check that `keyboardShortcuts={true}` is set and no other elements are capturing the events.

**Q: Shortcuts conflict with browser shortcuts**
A: Use `Alt+` or `Ctrl+Shift+` combinations to avoid conflicts.

**Q: Mobile shortcuts don't work**
A: Ensure touch events are properly handled and not blocked by other elements.

**Q: Screen reader doesn't announce changes**
A: Verify ARIA labels and live regions are properly configured.

### Debugging

Enable shortcut debugging:

```tsx
<DataGrid
  data={data}
  columns={columns}
  debugShortcuts={true}
  onShortcut={(shortcut, action) => {
    console.log("Shortcut:", shortcut, "Action:", action);
  }}
/>
```
