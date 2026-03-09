# Hub-Repo Styling Setup - Morleys Structure Replicated

This project uses the exact same styling structure as the Morleys Admin Portal, adapted for Hub-Repo with black and silver theme.

## Configuration Files

### 1. `app/globals.css`
```css
/* Tailwind Directives - Must be at the top */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Import DaisyUI styles - Required for v5 */
@import "daisyui/daisyui.css";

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

### 2. `tailwind.config.js`
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'hub-black': '#000000',
        'hub-silver': '#c0c0c0',
        'hub-light-silver': '#e5e5e5',
        'hub-dark-silver': '#1f1f1f',
      },
    },
  },
  safelist: [
    'btn', 'btn-primary', 'btn-secondary', 'btn-ghost', 'btn-outline',
    'card', 'card-body', 'card-title', 'card-actions',
    'navbar', 'navbar-start', 'navbar-center', 'navbar-end',
    'menu', 'menu-horizontal', 'dropdown', 'dropdown-content',
    'badge', 'badge-secondary', 'loading', 'loading-spinner',
    'bg-base-100', 'bg-base-200', 'bg-base-300',
    'text-base-content', 'text-primary', 'shadow-xl', 'shadow-2xl',
  ],
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        dark: {
          "primary": "#000000",
          "secondary": "#c0c0c0",
          "accent": "#ffffff",
          "neutral": "#1f1f1f",
          "base-100": "#0a0a0a",
          "base-200": "#1a1a1a",
          "base-300": "#2a2a2a",
          "info": "#3abff8",
          "success": "#36d399",
          "warning": "#fbbd23",
          "error": "#f87272",
        },
        light: {
          "primary": "#000000",
          "secondary": "#c0c0c0",
          "accent": "#ffffff",
          "neutral": "#e5e5e5",
          "base-100": "#ffffff",
          "base-200": "#f5f5f5",
          "base-300": "#e5e5e5",
          "info": "#3abff8",
          "success": "#36d399",
          "warning": "#fbbd23",
          "error": "#f87272",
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

## Key Differences from Morleys

1. **DaisyUI Version**: We use v5.5.18 (Morleys uses v4.12.10)
   - v5 requires importing `daisyui/daisyui.css` directly
   - v4 relies solely on the plugin

2. **Theme**: Black and silver theme instead of red theme

3. **Custom Colors**: `hub-black`, `hub-silver` instead of `morleys-red`

## Usage

### DaisyUI Components
```tsx
<button className="btn btn-primary">Primary Button</button>
<div className="card bg-base-100">Card Content</div>
<div className="navbar bg-base-100">Navbar</div>
```

### Custom Component Classes
```tsx
<button className="btn-hub">Hub Button</button>
<div className="card-hub">Hub Card</div>
<input className="input-hub" />
```

### Theme Colors
```tsx
<div className="bg-primary text-white">Black background</div>
<div className="bg-secondary text-base-content">Silver background</div>
<div className="bg-base-100">Base background</div>
```

## Verification

After build, CSS file should be ~850KB+ with all DaisyUI styles included.
