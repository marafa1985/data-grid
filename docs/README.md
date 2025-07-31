# Advanced DataGrid Documentation

This directory contains the VitePress documentation for the Advanced DataGrid component.

## Overview

The documentation is built using [VitePress](https://vitepress.dev/), a modern static site generator designed specifically for technical documentation.

## Structure

```
docs/
├── .vitepress/
│   └── config.ts          # VitePress configuration
├── guide/                 # User guides and tutorials
│   ├── index.md          # Introduction
│   ├── installation.md   # Installation guide
│   ├── quick-start.md    # Quick start guide
│   ├── filtering.md      # Filtering documentation
│   └── keyboard-shortcuts.md # Keyboard shortcuts guide
├── api/                  # API reference
│   ├── index.md          # DataGrid props
│   └── column.md         # Column interface
├── examples/             # Code examples
│   └── index.md          # Examples overview
├── index.md              # Landing page
└── README.md             # This file
```

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run docs:dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run docs:build
```

The built files will be in `docs/.vitepress/dist/`.

### Preview Production Build

```bash
npm run docs:preview
```

## Development

### Adding New Pages

1. Create a new `.md` file in the appropriate directory
2. Add frontmatter with metadata:

```markdown
---
title: Page Title
description: Page description
---

# Page Title

Content goes here...
```

3. Update the sidebar configuration in `.vitepress/config.ts`

### Styling

The documentation uses Tailwind CSS for styling. You can customize the theme by modifying the CSS variables in the configuration.

### Components

You can use Vue components in your markdown files. Place them in the `.vitepress/theme/` directory.

## Content Guidelines

### Writing Style

- Use clear, concise language
- Include code examples for all features
- Provide practical use cases
- Include troubleshooting sections where appropriate

### Code Examples

- Use TypeScript for all code examples
- Include complete, runnable examples
- Add comments to explain complex logic
- Use consistent formatting

### Images and Assets

- Place images in the `public/` directory
- Use descriptive filenames
- Optimize images for web
- Include alt text for accessibility

## Deployment

### GitHub Pages

1. Build the documentation:

```bash
npm run docs:build
```

2. Deploy to GitHub Pages:

```bash
npm run deploy
```

### Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run docs:build`
3. Set publish directory: `docs/.vitepress/dist`

### Vercel

1. Connect your repository to Vercel
2. Set build command: `npm run docs:build`
3. Set output directory: `docs/.vitepress/dist`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally with `npm run docs:dev`
5. Submit a pull request

## Troubleshooting

### Common Issues

**Build fails**

- Check that all dependencies are installed
- Verify Node.js version is 18.0 or higher
- Clear node_modules and reinstall

**Styling issues**

- Ensure Tailwind CSS is properly configured
- Check that CSS variables are defined
- Verify import paths are correct

**Navigation not working**

- Check sidebar configuration in `config.ts`
- Verify file paths and frontmatter
- Clear browser cache

### Getting Help

- Check the [VitePress documentation](https://vitepress.dev/)
- Review existing documentation files
- Open an issue on GitHub

## License

This documentation is released under the same license as the Advanced DataGrid component.
