# Hub-Repo Styling Configuration
## Morleys Admin Portal Structure - Replicated

This project follows the exact same styling structure as the Morleys Admin Portal, adapted for Hub-Repo with black and silver theme.

---

## Complete Configuration Files

### 1. `app/globals.css`

```css
/* Import DaisyUI styles - Must be first */
@import "daisyui/daisyui.css";

/* Tailwind Directives */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Base Layer - Global styles */
@layer base {
  html {
    font-family: Arial, Helvetica, sans-serif;
  }
  
  :root {
    --background: #ffffff;
    --foreground: #171717;
  }
  
  @media (prefers-color-scheme: dark) {
    :root {
      --background: #0a0a0a;
      --foreground: #ededed;
    }
  }
  
  body {
    background: var(--background);
    color: var(--foreground);
  }
}

/* Components Layer - Reusable component classes */
@layer components {
  .btn-hub {
    @apply bg-primary hover:bg-primary/90 text-white border-none;
  }
  
  .card-hub {
    @apply bg-base-100 border border-base-300 shadow-sm rounded-lg;
  }
  
  .input-hub {
    @apply border-base-300 focus:border-primary focus:ring-primary;
  }
}
```

**Key Points:**
- `@import` must come before `@tailwind` directives
- `@layer base` for global styles
- `@layer components` for custom reusable classes using `@apply`

---

### 2. `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Content paths - Tailwind scans these files for class names
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  
  // Theme customization
  theme: {
    extend: {
      // Custom brand colors
      colors: {
        'hub-black': '#000000',
        'hub-silver': '#c0c0c0',
        'hub-light-silver': '#e5e5e5',
        'hub-dark-silver': '#1f1f1f',
      },
    },
  },
  
  // Safelist to ensure DaisyUI classes are always included
  safelist: [
    // Buttons
    'btn',
    'btn-primary',
    'btn-secondary',
    'btn-ghost',
    'btn-outline',
    // Cards
    'card',
    'card-body',
    'card-title',
    'card-actions',
    // Navbar
    'navbar',
    'navbar-start',
    'navbar-center',
    'navbar-end',
    // Menu
    'menu',
    'menu-horizontal',
    // Dropdown
    'dropdown',
    'dropdown-content',
    'dropdown-end',
    // Badge
    'badge',
    'badge-secondary',
    // Loading
    'loading',
    'loading-spinner',
    'loading-lg',
    // Hero
    'hero',
    'hero-content',
    // Base colors
    'bg-base-100',
    'bg-base-200',
    'bg-base-300',
    'text-base-content',
    'text-primary',
    // Shadows
    'shadow-xl',
    'shadow-2xl',
  ],
  
  // DaisyUI plugin
  plugins: [require('daisyui')],
  
  // DaisyUI configuration
  daisyui: {
    themes: [
      {
        dark: {
          "primary": "#000000",        // Black
          "secondary": "#c0c0c0",      // Silver
          "accent": "#ffffff",         // White
          "neutral": "#1f1f1f",        // Dark gray
          "base-100": "#0a0a0a",       // Very dark background
          "base-200": "#1a1a1a",       // Dark gray background
          "base-300": "#2a2a2a",       // Medium gray background
          "info": "#3abff8",          // Blue
          "success": "#36d399",       // Green
          "warning": "#fbbd23",       // Orange
          "error": "#f87272",         // Red
        },
        light: {
          "primary": "#000000",        // Black
          "secondary": "#c0c0c0",      // Silver
          "accent": "#ffffff",         // White
          "neutral": "#e5e5e5",        // Light gray
          "base-100": "#ffffff",       // White background
          "base-200": "#f5f5f5",       // Light gray background
          "base-300": "#e5e5e5",       // Medium gray background
          "info": "#3abff8",          // Blue
          "success": "#36d399",       // Green
          "warning": "#fbbd23",       // Orange
          "error": "#f87272",         // Red
        },
      },
    ],
    darkTheme: 'dark',
    base: true,
    styled: true,
    utils: true,
    prefix: '',
    logs: false,
    themeRoot: ':root',
  },
};
```

**Key Points:**
- Content paths for class scanning
- Custom brand colors in `theme.extend.colors`
- Safelist ensures DaisyUI classes are included
- DaisyUI plugin enabled
- Theme configuration with black/silver colors

---

### 3. `postcss.config.mjs`

```javascript
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

**Key Points:**
- Only `tailwindcss` and `autoprefixer` plugins
- No `postcss-import` needed (handled by Next.js)

---

### 4. `app/layout.tsx`

```typescript
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Hub-Repo - Developer Template Marketplace",
  description: "Upload and sell your web and mobile application templates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
```

**Key Points:**
- Import `globals.css` in root layout
- Set `data-theme="dark"` to activate DaisyUI theme
- Apply `antialiased` class for better font rendering

---

## Usage Examples

### DaisyUI Components

```tsx
// Buttons
<button className="btn btn-primary">Primary Button</button>
<button className="btn btn-secondary">Secondary Button</button>
<button className="btn btn-outline">Outline Button</button>

// Cards
<div className="card bg-base-100 shadow-xl">
  <div className="card-body">
    <h2 className="card-title">Card Title</h2>
    <p>Card content</p>
  </div>
</div>

// Navbar
<div className="navbar bg-base-100">
  <div className="navbar-start">Start</div>
  <div className="navbar-center">Center</div>
  <div className="navbar-end">End</div>
</div>
```

### Custom Component Classes

```tsx
// Using custom .btn-hub class
<button className="btn-hub">Hub Button</button>

// Using custom .card-hub class
<div className="card-hub">Hub Card</div>

// Using custom .input-hub class
<input className="input-hub" type="text" />
```

### Theme Colors

```tsx
// Using DaisyUI semantic colors
<div className="bg-primary text-white">Black background</div>
<div className="bg-secondary text-base-content">Silver background</div>
<div className="bg-base-100">Base background</div>
<div className="text-primary">Primary text color</div>
<div className="text-base-content">Base text color</div>
```

### Combining Tailwind Utilities with DaisyUI

```tsx
// Responsive design
<div className="w-full lg:w-1/2 bg-base-100 p-4">
  Content
</div>

// Custom colors with DaisyUI
<div className="bg-hub-black text-hub-silver p-4">
  Custom brand colors
</div>
```

---

## Differences from Morleys

1. **DaisyUI Version**: 
   - Morleys: v4.12.10 (plugin-only)
   - Hub-Repo: v5.5.18 (requires CSS import)

2. **CSS Import**: 
   - Morleys: No `@import` (relies on plugin)
   - Hub-Repo: `@import "daisyui/daisyui.css"` (required for v5)

3. **Theme Colors**: 
   - Morleys: Red theme (`morleys-red`)
   - Hub-Repo: Black/silver theme (`hub-black`, `hub-silver`)

4. **PostCSS**: 
   - Morleys: No `postcss-import`
   - Hub-Repo: No `postcss-import` (same)

---

## Verification

After building, verify:

1. **CSS File Size**: Should be ~850KB+
   ```bash
   find .next/static -name "*.css" -exec wc -c {} \;
   ```

2. **DaisyUI Styles Present**: 
   ```bash
   grep -c "\.btn\|\.card\|\.navbar" .next/static/chunks/*.css
   ```

3. **Visual Check**: 
   - Buttons should be styled
   - Cards should have shadows
   - Navbar should be styled
   - Layout should be aligned

---

## Best Practices

1. ✅ Use DaisyUI semantic colors: `bg-primary`, `text-base-content`
2. ✅ Combine Tailwind utilities: `btn btn-primary w-full`
3. ✅ Create custom component classes for reusable styles
4. ✅ Use theme colors consistently
5. ✅ Keep content paths accurate in `tailwind.config.js`

---

## Troubleshooting

### Styles Not Loading
1. Clear `.next` cache: `rm -rf .next`
2. Restart dev server: `npm run dev`
3. Hard refresh browser: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)

### DaisyUI Components Not Working
1. Verify `data-theme` is set on `<html>` element
2. Check that `plugins: [require('daisyui')]` is in config
3. Ensure CSS import is before `@tailwind` directives

### Custom Colors Not Available
1. Check colors are in `theme.extend.colors`
2. Restart dev server after config changes
3. Use `bg-hub-black` not `bg-hubBlack`

---

*Configuration matches Morleys Admin Portal structure with Hub-Repo branding*
