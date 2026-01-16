# Quick Start Guide

Get up and running with this Next.js + shadcn/ui project in minutes.

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm
- A code editor (VS Code recommended)

## Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Run the development server:**

```bash
npm run dev
```

3. **Open your browser:**

Visit [http://localhost:3000](http://localhost:3000)

## Project Tour

### Home Page (/)

- Landing page with project overview
- Features grid
- File structure visualization
- Link to dashboard demo

### Dashboard (/dashboard)

- Complete dashboard layout
- Stats cards showing metrics
- Sales chart visualization
- Recent sales list
- Responsive sidebar navigation

## Common Tasks

### 1. Add a New shadcn Component

Install a new component from shadcn/ui:

```bash
# Example: Adding a Dialog component
# Copy from https://ui.shadcn.com/docs/components/dialog
# Save to src/components/ui/dialog.jsx
```

Or manually create following the pattern in existing components.

### 2. Create a New Page

```bash
# Create a new route
mkdir -p src/app/my-page
touch src/app/my-page/page.js
```

```javascript
// src/app/my-page/page.js
export default function MyPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold">My Page</h1>
    </div>
  )
}
```

### 3. Add to Navigation

Update `src/constants/navigation.js`:

```javascript
export const navigationItems = [
  // ... existing items
  {
    title: "My Page",
    href: "/my-page",
    icon: "FileText", // Icon name from lucide-react
  },
]
```

### 4. Create a Feature Component

```bash
# Create feature directory
mkdir -p src/components/my-feature
touch src/components/my-feature/my-component.jsx
```

```javascript
// src/components/my-feature/my-component.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Component</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Component content here</p>
        <Button className="mt-4">Action</Button>
      </CardContent>
    </Card>
  )
}
```

### 5. Customize Theme Colors

Edit `src/app/globals.css`:

```css
:root {
  /* Change primary color */
  --primary: 220 90% 50%; /* HSL values */
  
  /* Change other colors */
  --secondary: 200 50% 90%;
  --accent: 280 70% 60%;
}
```

### 6. Add Client Interactivity

```javascript
"use client" // Mark as client component

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function InteractiveComponent() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>
        Increment
      </Button>
    </div>
  )
}
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting (if configured)
npm run lint
```

## Project Structure Quick Reference

```
src/
├── app/                    # Routes & pages
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   ├── globals.css        # Global styles
│   └── dashboard/         # Dashboard route
│
├── components/
│   ├── ui/                # shadcn components
│   └── dashboard/         # Dashboard components
│
├── lib/
│   └── utils.js           # Utility functions
│
└── constants/
    └── navigation.js      # Nav configuration
```

## File Naming Conventions

- **Routes:** `page.js`, `layout.js`
- **Components:** `kebab-case.jsx` (e.g., `my-component.jsx`)
- **Utilities:** `kebab-case.js` (e.g., `format-date.js`)

## Import Paths

Use the `@/` alias for cleaner imports:

```javascript
// ✅ Good
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// ❌ Avoid
import { Button } from "../../components/ui/button"
import { cn } from "../../../lib/utils"
```

## Styling Guidelines

### Using Tailwind Classes

```javascript
<div className="flex items-center justify-between p-4 bg-primary text-primary-foreground rounded-lg">
  Content
</div>
```

### Responsive Design

```javascript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Responsive grid */}
</div>
```

### Conditional Classes

```javascript
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  isActive && "active-class",
  isDisabled && "disabled-class"
)} />
```

## Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Module Not Found

Check your imports use the `@/` alias:

```javascript
// ✅ Correct
import { Button } from "@/components/ui/button"

// ❌ Wrong
import { Button } from "../components/ui/button"
```

### Styles Not Applying

1. Check Tailwind classes are spelled correctly
2. Ensure `globals.css` is imported in root layout
3. Verify `tailwind.config.mjs` includes correct content paths

## Next Steps

1. ✅ Explore the dashboard at `/dashboard`
2. ✅ Customize theme colors in `globals.css`
3. ✅ Add your own components in `src/components`
4. ✅ Create new routes in `src/app`
5. ✅ Read `ARCHITECTURE.md` for deeper understanding
6. ✅ Check out [shadcn/ui docs](https://ui.shadcn.com) for more components

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com/docs/components)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/icons/)

## Need Help?

- Check `README.md` for comprehensive documentation
- Read `ARCHITECTURE.md` for architectural guidance
- Visit shadcn/ui documentation for component examples
- Explore the code - it's well-commented!

Happy coding! 🚀
