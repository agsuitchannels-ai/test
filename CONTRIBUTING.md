# Contributing Guide

Thank you for your interest in contributing to this project! This guide will help you understand how to add features and maintain code quality.

## Development Setup

1. **Fork and clone the repository**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start development server:**
   ```bash
   npm run dev
   ```

## Code Style Guidelines

### JavaScript/JSX

- Use functional components with hooks
- Use `const` for component definitions
- Destructure props in function parameters
- Add JSDoc comments for complex functions

**Example:**

```javascript
/**
 * Displays user statistics in a card format
 * 
 * @param {Object} props
 * @param {string} props.title - Card title
 * @param {number} props.value - Statistic value
 * @param {string} props.change - Change indicator text
 */
export function StatCard({ title, value, change }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground">{change}</p>
      </CardContent>
    </Card>
  )
}
```

### Component Guidelines

#### 1. Keep Components Small

Each component should have a single responsibility:

```javascript
// ✅ Good: Focused component
export function UserAvatar({ name, image }) {
  return (
    <div className="flex items-center space-x-2">
      <img src={image} alt={name} className="h-8 w-8 rounded-full" />
      <span>{name}</span>
    </div>
  )
}

// ❌ Bad: Too many responsibilities
export function UserSection({ user, posts, comments, settings }) {
  // 200 lines of mixed logic
}
```

#### 2. Use Composition

Build complex UIs from simple components:

```javascript
// ✅ Good: Composable
export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" />
      <StatsCards />
      <ChartsSection />
    </div>
  )
}
```

#### 3. Props Over Configuration

Prefer explicit props over complex configuration objects:

```javascript
// ✅ Good: Clear props
<Button variant="primary" size="lg" disabled={loading}>
  Submit
</Button>

// ❌ Less clear: Config object
<Button config={{ variant: "primary", size: "lg", disabled: loading }}>
  Submit
</Button>
```

### Styling Guidelines

#### Use Tailwind CSS

Always use Tailwind utilities instead of custom CSS:

```javascript
// ✅ Good: Tailwind utilities
<div className="flex items-center justify-between p-4 bg-primary text-primary-foreground rounded-lg">

// ❌ Avoid: Custom styles
<div style={{ display: "flex", padding: "16px" }}>
```

#### Use the `cn` Helper

For conditional classes, always use the `cn` helper:

```javascript
import { cn } from "@/lib/utils"

// ✅ Good: Using cn
<div className={cn(
  "base-class",
  isActive && "active-class",
  className
)} />

// ❌ Bad: Manual concatenation
<div className={`base-class ${isActive ? "active-class" : ""} ${className}`} />
```

#### Responsive Design

Use Tailwind's responsive prefixes:

```javascript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns */}
</div>
```

### File Organization

#### Where to Put New Files

**UI Components** (`src/components/ui/`)
- Generic, reusable components
- No business logic
- Part of the design system

```bash
src/components/ui/
├── button.jsx
├── card.jsx
└── dialog.jsx  # ← Add new UI component here
```

**Feature Components** (`src/components/[feature]/`)
- Feature-specific components
- Contains business logic
- Composes UI components

```bash
src/components/
├── dashboard/
├── auth/
└── analytics/  # ← Add new feature here
```

**Utilities** (`src/lib/`)
- Pure functions
- Helper utilities
- No React code

```bash
src/lib/
├── utils.js
├── api.js       # ← Add API client here
└── formatters.js # ← Add formatters here
```

**Constants** (`src/constants/`)
- Configuration
- Static data
- Feature flags

```bash
src/constants/
├── navigation.js
└── api-endpoints.js  # ← Add configs here
```

## Adding New Features

### 1. Adding a New Route

```bash
# Create route directory
mkdir -p src/app/new-route

# Create page
touch src/app/new-route/page.js
```

```javascript
// src/app/new-route/page.js
export const metadata = {
  title: "New Route",
  description: "Description of the new route",
}

export default function NewRoutePage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold">New Route</h1>
    </div>
  )
}
```

### 2. Adding a New Component

```bash
# Create component file
touch src/components/my-feature/my-component.jsx
```

```javascript
// src/components/my-feature/my-component.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * Description of what this component does
 */
export function MyComponent({ title, content }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{content}</p>
      </CardContent>
    </Card>
  )
}
```

### 3. Adding a shadcn/ui Component

Visit [shadcn/ui components](https://ui.shadcn.com/docs/components) and copy the component code:

```bash
# Create the component file
touch src/components/ui/dialog.jsx

# Copy the component code from shadcn/ui docs
# Paste into the file
# Save and use in your app
```

### 4. Adding to Navigation

Edit `src/constants/navigation.js`:

```javascript
export const navigationItems = [
  // ... existing items
  {
    title: "New Page",
    href: "/new-page",
    icon: "FileText", // Icon name from lucide-react
  },
]
```

The sidebar will automatically pick up the new item.

## Testing Your Changes

### Manual Testing

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Test your changes:**
   - Navigate to your new route
   - Test responsive design (resize browser)
   - Test interactions (clicks, forms, etc.)

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run production build:**
   ```bash
   npm start
   ```

### Checklist

Before submitting changes:

- [ ] Code follows style guidelines
- [ ] Components are properly organized
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] No console errors or warnings
- [ ] Production build succeeds (`npm run build`)
- [ ] Comments explain "why", not "what"

## Common Patterns

### Server vs Client Components

**Use Server Components (default) when:**
- No interactivity needed
- Fetching data from APIs
- Reading from databases
- Accessing environment variables

```javascript
// Server Component (no "use client")
export default async function Page() {
  const data = await fetch("...")
  return <div>{data.title}</div>
}
```

**Use Client Components when:**
- Using React hooks (useState, useEffect, etc.)
- Event handlers needed (onClick, onChange, etc.)
- Browser APIs required (localStorage, window, etc.)
- Using third-party libraries that depend on browser APIs

```javascript
"use client"

import { useState } from "react"

export function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

### Data Fetching

**In Server Components:**

```javascript
export default async function Page() {
  const data = await fetch("https://api.example.com/data", {
    cache: "no-store", // or "force-cache", "revalidate"
  })
  const json = await data.json()
  
  return <div>{json.title}</div>
}
```

**In Client Components:**

```javascript
"use client"

import { useState, useEffect } from "react"

export function DataComponent() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetch("https://api.example.com/data")
      .then(res => res.json())
      .then(setData)
  }, [])
  
  if (!data) return <div>Loading...</div>
  return <div>{data.title}</div>
}
```

### Form Handling

```javascript
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "" })
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full p-2 border rounded"
      />
      <Button type="submit">Submit</Button>
    </form>
  )
}
```

## Common Issues

### "Module not found" errors

**Solution:** Check your imports use the `@/` alias:

```javascript
// ✅ Correct
import { Button } from "@/components/ui/button"

// ❌ Wrong
import { Button } from "../components/ui/button"
```

### Styles not applying

**Solutions:**
1. Check Tailwind class names are spelled correctly
2. Ensure `globals.css` is imported in root layout
3. Verify classes aren't being overridden
4. Use browser dev tools to inspect computed styles

### Build errors

**Solution:** Clear Next.js cache:

```bash
rm -rf .next
npm run build
```

## Questions?

- Check the `README.md` for comprehensive documentation
- Read `ARCHITECTURE.md` for architectural guidance
- Explore existing components for examples
- Ask questions in issues or discussions

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Thank you for contributing! 🎉
