import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Advanced DataGrid",
  description:
    "A powerful, feature-rich data grid component built with React and TypeScript",
  lang: "en-US",

  ignoreDeadLinks: true,

  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "Advanced DataGrid",

    nav: [
      { text: "Guide", link: "/guide/" },
      { text: "Components", link: "/components/" },
      { text: "Examples", link: "/examples/" },
      { text: "API", link: "/api/" },
      {
        text: "GitHub",
        link: "https://github.com/your-repo/advanced-datagrid",
      },
    ],

    sidebar: {
      "/guide/": [
        {
          text: "Getting Started",
          items: [
            { text: "Introduction", link: "/guide/" },
            { text: "Installation", link: "/guide/installation" },
            { text: "Quick Start", link: "/guide/quick-start" },
          ],
        },
        {
          text: "Core Concepts",
          items: [
            { text: "Data Structure", link: "/guide/data-structure" },
            { text: "Column Configuration", link: "/guide/columns" },
            { text: "Filtering", link: "/guide/filtering" },
            { text: "Grouping", link: "/guide/grouping" },
            { text: "Export Options", link: "/guide/export" },
          ],
        },
        {
          text: "Advanced Features",
          items: [
            { text: "Custom Renderers", link: "/guide/custom-renderers" },
            { text: "Keyboard Shortcuts", link: "/guide/keyboard-shortcuts" },
            { text: "Accessibility", link: "/guide/accessibility" },
            { text: "Performance", link: "/guide/performance" },
            {
              text: "Modular Architecture",
              link: "/guide/modular-architecture",
            },
          ],
        },
      ],
      "/components/": [
        {
          text: "Components",
          items: [
            { text: "DataGrid", link: "/components/" },
            { text: "AdvancedFilter", link: "/components/advanced-filter" },
            { text: "GroupingPanel", link: "/components/grouping-panel" },
            { text: "ExportOptions", link: "/components/export-options" },
            {
              text: "ColumnVisibilityPanel",
              link: "/components/column-visibility-panel",
            },
          ],
        },
      ],
      "/examples/": [
        {
          text: "Examples",
          items: [
            { text: "Basic Usage", link: "/examples/" },
            { text: "Simple Example", link: "/examples/simple" },
            { text: "Advanced Example", link: "/examples/advanced" },
            { text: "Custom Renderers", link: "/examples/custom-renderers" },
            { text: "Grouping & Aggregation", link: "/examples/grouping" },
          ],
        },
      ],
      "/api/": [
        {
          text: "API Reference",
          items: [
            { text: "DataGrid Props", link: "/api/" },
            { text: "Column Interface", link: "/api/column" },
            { text: "Filter Interfaces", link: "/api/filters" },
            { text: "Group Interfaces", link: "/api/groups" },
            { text: "Export Interfaces", link: "/api/export" },
          ],
        },
      ],
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/your-repo/advanced-datagrid",
      },
    ],

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2024-present Advanced DataGrid",
    },

    search: {
      provider: "local",
    },
  },

  markdown: {
    theme: "material-theme-palenight",
    lineNumbers: true,
  },
});
