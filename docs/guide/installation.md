# Installation

This guide will help you install and set up Advanced DataGrid in your React project.

## Prerequisites

Before installing Advanced DataGrid, make sure you have:

- **Node.js** 16.0 or higher
- **React** 18.0 or higher
- **TypeScript** 5.0 or higher (recommended)

## Package Installation

### Using npm

```bash
npm install @/components/data-grid
```

### Using yarn

```bash
yarn add @/components/data-grid
```

### Using pnpm

```bash
pnpm add @/components/data-grid
```

## Dependencies

Advanced DataGrid has the following peer dependencies that should be installed in your project:

```bash
npm install react react-dom lucide-react
npm install @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-checkbox @radix-ui/react-button @radix-ui/react-input @radix-ui/react-label @radix-ui/react-tabs @radix-ui/react-badge @radix-ui/react-separator @radix-ui/react-scroll-area @radix-ui/react-popover @radix-ui/react-dialog @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-hover-card @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip
npm install class-variance-authority clsx tailwind-merge
npm install date-fns react-hook-form @hookform/resolvers zod
npm install cmdk embla-carousel-react react-day-picker react-resizable-panels
npm install recharts sonner vaul input-otp
```

## UI Framework Setup

Advanced DataGrid is built on top of a UI component library. You'll need to set up the UI components in your project.

### 1. Install UI Components

Copy the `components/ui` directory from the Advanced DataGrid project to your project's components folder.

### 2. Set up Tailwind CSS

Advanced DataGrid uses Tailwind CSS for styling. Install and configure Tailwind CSS:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Configure Tailwind CSS

Update your `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

### 4. Add CSS Variables

Add the following CSS variables to your global CSS file:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 84% 4.9%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

## TypeScript Configuration

If you're using TypeScript, make sure your `tsconfig.json` includes the necessary configurations:

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

## Next.js Setup

If you're using Next.js, you might need to configure the app directory structure:

### 1. Create Components Directory

```bash
mkdir -p components/ui
```

### 2. Copy UI Components

Copy all the UI components from the Advanced DataGrid project to your `components/ui` directory.

### 3. Update Import Paths

Make sure your import paths are correctly configured. You can use the `@/` alias:

```tsx
import DataGrid from "@/components/data-grid";
import { Button } from "@/components/ui/button";
```

## Verification

To verify that Advanced DataGrid is properly installed, create a simple test component:

```tsx
import DataGrid from "@/components/data-grid";

const testData = [
  { id: 1, name: "Test Item 1", value: 100 },
  { id: 2, name: "Test Item 2", value: 200 },
];

const testColumns = [
  { key: "id", title: "ID", type: "number" },
  { key: "name", title: "Name", type: "text" },
  { key: "value", title: "Value", type: "number" },
];

export default function TestComponent() {
  return (
    <div className="p-4">
      <h1>Advanced DataGrid Test</h1>
      <DataGrid
        data={testData}
        columns={testColumns}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
      />
    </div>
  );
}
```

## Troubleshooting

### Common Issues

**1. Module not found errors**

- Make sure all dependencies are installed
- Check that import paths are correct
- Verify TypeScript configuration

**2. Styling issues**

- Ensure Tailwind CSS is properly configured
- Check that CSS variables are defined
- Verify that the UI components are copied correctly

**3. TypeScript errors**

- Make sure TypeScript is configured correctly
- Check that all type definitions are available
- Verify import/export statements

**4. Radix UI component errors**

- Ensure all Radix UI dependencies are installed
- Check that components are properly imported
- Verify that CSS is loaded correctly

### Getting Help

If you encounter any issues during installation:

1. Check the [Troubleshooting](/guide/troubleshooting) guide
2. Review the [Examples](/examples/) for working implementations
3. Open an issue on GitHub with detailed error information

## Next Steps

Once you have Advanced DataGrid installed and working, you can:

- Read the [Quick Start](/guide/quick-start) guide for basic usage
- Explore the [Examples](/examples/) for more complex implementations
- Check out the [API Reference](/api/) for detailed component documentation
