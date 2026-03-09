export default function TestCSS() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold text-red-500 bg-yellow-200 p-4 rounded">
          CSS Test Page
        </h1>
        
        <div className="bg-blue-500 text-white p-4 rounded">
          <p className="text-xl">If this box is blue with white text, Tailwind CSS is working!</p>
        </div>

        <div className="bg-green-500 text-white p-4 rounded">
          <p className="text-xl">If this box is green, Tailwind utilities are working!</p>
        </div>

        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-primary">DaisyUI Test</h2>
            <p>If you see a styled card, DaisyUI is working!</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Primary Button</button>
              <button className="btn btn-secondary">Secondary Button</button>
            </div>
          </div>
        </div>

        <div className="alert alert-info">
          <span>If this alert is styled, DaisyUI components work!</span>
        </div>

        <div className="bg-red-500 p-4 text-white rounded">
          <p><strong>If you see ONLY this red box and nothing else is styled, CSS is not loading.</strong></p>
          <p>Check:</p>
          <ul className="list-disc list-inside mt-2">
            <li>Browser DevTools → Network tab → Look for globals.css</li>
            <li>Browser DevTools → Console tab → Look for errors</li>
            <li>Restart dev server: npm run dev</li>
            <li>Clear browser cache: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
