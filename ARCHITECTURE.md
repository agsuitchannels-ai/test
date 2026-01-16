# Architecture Guide

This document explains the architectural decisions and patterns used in this Next.js project.

## Table of Contents

1. [Project Philosophy](#project-philosophy)
2. [Directory Structure](#directory-structure)
3. [Component Architecture](#component-architecture)
4. [Styling Strategy](#styling-strategy)
5. [Code Organization Patterns](#code-organization-patterns)
6. [Performance Considerations](#performance-considerations)

## Project Philosophy

This project follows these core principles:

1. **Separation of Concerns** - UI components are separated from business logic
2. **Composition Over Configuration** - Build complex UIs from simple, reusable components
3. **Scalability First** - Structure that works for both small and large teams
4. **Developer Experience** - Easy to navigate and maintain
5. **Type Safety** - JSDoc comments for better IDE support (can be converted to TypeScript)

## Directory Structure

### `/src/app` - Route Definitions

The `app` directory uses Next.js App Router conventions:

```
app/
├── layout.js          # Root layout (wraps entire app)
├── page.js            # Home route (/)
└── dashboard/         # Dashboard feature
    ├── layout.js      # Dashboard-specific layout
    └── page.js        # Dashboard route (/dashboard)
```

**Key Concepts:**
- Each folder represents a route segment
- `page.js` exports the UI for that route
- `layout.js` wraps child pages and persists across navigation
- Nested layouts enable feature-specific shells

**When to use:**
- Creating new routes
- Adding loading/error states
- Implementing route-specific layouts

### `/src/components/ui` - Design System

Contains primitive UI components from shadcn/ui:

```
components/ui/
├── button.jsx         # Button with variants
├── card.jsx           # Card container components
├── badge.jsx          # Status indicators
└── table.jsx          # Data table components
```

**Characteristics:**
- No business logic
- Highly reusable
- Styled with Tailwind CSS
- Use class-variance-authority for variants
- Accept className prop for customization

**When to add components here:**
- Generic UI elements (buttons, inputs, modals)
- Components used across multiple features
- Design system primitives

**When NOT to add:**
- Feature-specific components
- Components with business logic
- One-off custom components

### `/src/components/[feature]` - Feature Components

Feature-specific components organized by domain:

```
components/dashboard/
├── header.jsx         # Dashboard header
├── sidebar-nav.jsx    # Navigation sidebar
├── stats-cards.jsx    # Metrics display
├── sales-chart.jsx    # Chart component
└── recent-sales.jsx   # Sales list
```

**Characteristics:**
- Contain business logic
- Compose UI primitives
- Feature-scoped
- Can have sub-folders for complex features

**Scaling Pattern:**

```
components/
├── ui/                # Shared design system
├── auth/              # Authentication feature
│   ├── login-form.jsx
│   ├── signup-form.jsx
│   └── password-reset.jsx
├── dashboard/         # Dashboard feature
├── analytics/         # Analytics feature
└── settings/          # Settings feature
```

### `/src/lib` - Utilities & Helpers

Shared utility functions and helpers:

```
lib/
├── utils.js           # Common utilities (cn helper)
├── api.js             # API client (future)
├── formatters.js      # Data formatters (future)
└── validators.js      # Validation logic (future)
```

**What belongs here:**
- Pure functions
- Helper utilities
- API clients
- Data transformers
- Framework-agnostic code

**What doesn't belong here:**
- React components
- Hooks (use `/src/hooks` instead)
- Configuration (use `/src/constants` instead)

### `/src/constants` - Configuration

Centralized configuration and constants:

```
constants/
├── navigation.js      # Navigation structure
├── api-endpoints.js   # API URLs (future)
└── feature-flags.js   # Feature toggles (future)
```

**Benefits:**
- Single source of truth
- Easy to update globally
- Type-safe with JSDoc
- Version control friendly

## Component Architecture

### Component Types

#### 1. Server Components (Default)

```javascript
// app/dashboard/page.js
export default async function DashboardPage() {
  const data = await fetchData() // Can fetch data directly
  return <DashboardContent data={data} />
}
```

**Use when:**
- No interactivity needed
- Fetching data
- SEO is important
- Reducing JavaScript bundle size

#### 2. Client Components

```javascript
"use client"

export function InteractiveComponent() {
  const [state, setState] = useState()
  return <button onClick={() => setState(...)}>Click</button>
}
```

**Use when:**
- Need React hooks (useState, useEffect, etc.)
- Event handlers required
- Browser APIs needed
- Third-party libraries require client-side

### Component Composition Pattern

Build complex UIs from simple components:

```javascript
// ❌ Bad: Monolithic component
function Dashboard() {
  return (
    <div>
      {/* 500 lines of JSX */}
    </div>
  )
}

// ✅ Good: Composed components
function Dashboard() {
  return (
    <>
      <DashboardHeader />
      <StatsCards />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <SalesChart />
        <RecentSales />
      </div>
    </>
  )
}
```

### Props Pattern

Use composition and props for flexibility:

```javascript
// ❌ Rigid: Hard-coded content
function Card() {
  return (
    <div className="card">
      <h2>Title</h2>
      <p>Content</p>
    </div>
  )
}

// ✅ Flexible: Accepts content via props
function Card({ title, description, children }) {
  return (
    <div className="card">
      {title && <h2>{title}</h2>}
      {description && <p>{description}</p>}
      {children}
    </div>
  )
}
```

## Styling Strategy

### Tailwind CSS + CSS Variables

Combine Tailwind utilities with CSS variables for theming:

```css
/* globals.css */
:root {
  --primary: 222.2 47.4% 11.2%;
}

.dark {
  --primary: 210 40% 98%;
}
```

```javascript
// Component
<div className="bg-primary text-primary-foreground" />
```

### Class Variance Authority

Define component variants elegantly:

```javascript
import { cva } from "class-variance-authority"

const buttonVariants = cva(
  "base-classes", // Always applied
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border border-input bg-background",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### The `cn` Utility

Merge Tailwind classes safely:

```javascript
import { cn } from "@/lib/utils"

function Component({ className }) {
  return (
    <div className={cn(
      "base-classes",
      condition && "conditional-class",
      className // Allow overrides
    )} />
  )
}
```

## Code Organization Patterns

### File Naming Conventions

- **Components:** `kebab-case.jsx` (e.g., `sidebar-nav.jsx`)
- **Utilities:** `kebab-case.js` (e.g., `format-date.js`)
- **Constants:** `kebab-case.js` (e.g., `api-endpoints.js`)
- **Routes:** Next.js conventions (`page.js`, `layout.js`)

### Import Organization

```javascript
// 1. External dependencies
import { useState } from "react"
import Link from "next/link"

// 2. Internal components
import { Button } from "@/components/ui/button"
import { Header } from "@/components/dashboard/header"

// 3. Utilities and constants
import { cn } from "@/lib/utils"
import { navigationItems } from "@/constants/navigation"

// 4. Styles (if any)
import styles from "./component.module.css"
```

### Component Structure

```javascript
// 1. Imports
import { useState } from "react"
import { Button } from "@/components/ui/button"

// 2. Constants (component-scoped)
const DEFAULT_COUNT = 0

// 3. Helper functions
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.value, 0)
}

// 4. Main component
export function MyComponent({ initialValue }) {
  // Hooks
  const [count, setCount] = useState(initialValue || DEFAULT_COUNT)
  
  // Event handlers
  const handleClick = () => {
    setCount(prev => prev + 1)
  }
  
  // Render
  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={handleClick}>Increment</Button>
    </div>
  )
}

// 5. Sub-components (if small and related)
function SubComponent() {
  return <div>Sub</div>
}
```

## Performance Considerations

### Code Splitting

Next.js automatically splits code by route. Use dynamic imports for heavy components:

```javascript
import dynamic from "next/dynamic"

const HeavyChart = dynamic(() => import("./heavy-chart"), {
  loading: () => <div>Loading...</div>,
  ssr: false, // Disable server-side rendering if needed
})
```

### Image Optimization

Use Next.js Image component:

```javascript
import Image from "next/image"

<Image
  src="/photo.jpg"
  alt="Description"
  width={500}
  height={300}
  priority // For above-the-fold images
/>
```

### Font Optimization

Already configured in root layout:

```javascript
import { Geist, Geist_Mono } from "next/font/google"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})
```

## Best Practices Checklist

✅ **Component Organization**
- [ ] UI components in `/components/ui`
- [ ] Feature components in `/components/[feature]`
- [ ] One component per file (with exceptions)
- [ ] Meaningful component names

✅ **Code Quality**
- [ ] Use TypeScript or JSDoc for type safety
- [ ] Add comments explaining "why", not "what"
- [ ] Keep components small and focused
- [ ] Extract reusable logic to utilities

✅ **Styling**
- [ ] Use Tailwind CSS utilities
- [ ] Leverage CSS variables for theming
- [ ] Use `cn` helper for class merging
- [ ] Responsive design with Tailwind breakpoints

✅ **Performance**
- [ ] Use Server Components by default
- [ ] Client Components only when needed
- [ ] Optimize images with Next.js Image
- [ ] Dynamic imports for heavy components

✅ **Accessibility**
- [ ] Semantic HTML elements
- [ ] ARIA labels where needed
- [ ] Keyboard navigation support
- [ ] Sufficient color contrast

---

## Questions or Suggestions?

This architecture is designed to scale. As your app grows, feel free to:

- Add new directories (e.g., `/hooks`, `/types`, `/services`)
- Introduce sub-features with nested directories
- Extract shared logic into separate packages
- Implement domain-driven design if needed

The key is consistency and clear boundaries between different parts of your application.
