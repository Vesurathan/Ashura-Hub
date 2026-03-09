# CSS Not Loading - Troubleshooting Guide

If CSS styles are not loading, follow these steps:

## Step 1: Clear All Caches
```bash
rm -rf .next
rm -rf node_modules/.cache
```

## Step 2: Restart Dev Server
```bash
# Stop the current server (Ctrl+C)
npm run dev
```

## Step 3: Clear Browser Cache
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows/Linux)
- Or open DevTools → Network tab → Check "Disable cache"

## Step 4: Verify CSS is Loading
1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by "CSS"
4. Reload the page
5. Check if `globals.css` is being loaded

## Step 5: Check Console for Errors
- Open browser DevTools → Console tab
- Look for any CSS-related errors

## Step 6: Verify Configuration Files

### Check `app/globals.css` contains:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Check `app/layout.tsx` imports CSS:
```tsx
import "./globals.css";
```

### Check `tailwind.config.js` has correct content paths:
```js
content: [
  './app/**/*.{js,ts,jsx,tsx,mdx}',
  './components/**/*.{js,ts,jsx,tsx,mdx}',
]
```

### Check `postcss.config.mjs`:
```js
plugins: {
  tailwindcss: {},
  autoprefixer: {},
}
```

## Step 7: Test with Simple HTML
If styles still don't load, test with a simple Tailwind class:
```tsx
<div className="bg-red-500 p-4 text-white">
  This should be red with padding
</div>
```

## Common Issues

### Issue: CSS file not found
**Solution**: Ensure `app/globals.css` exists and is imported in `layout.tsx`

### Issue: Tailwind classes not working
**Solution**: 
1. Check `tailwind.config.js` content paths include your files
2. Restart dev server after changing config

### Issue: DaisyUI components not styled
**Solution**: 
1. Verify `daisyui` is in `package.json`
2. Check `tailwind.config.js` has `plugins: [require('daisyui')]`
3. Restart dev server

### Issue: Styles work in dev but not production
**Solution**: Run `npm run build` to check for build errors

## Still Not Working?

1. Check Node.js version: `node --version` (should be 18+)
2. Reinstall dependencies: `rm -rf node_modules package-lock.json && npm install`
3. Check for conflicting CSS imports
4. Verify no other CSS frameworks are interfering
