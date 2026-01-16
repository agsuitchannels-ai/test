# Next.js Dashboard with shadcn/ui

A comprehensive Next.js project demonstrating a **scalable file structure** for large applications using **shadcn/ui** components, **Tailwind CSS**, and the **Next.js App Router**.

## 🚀 Features

- ✅ **Scalable File Structure** - Organized for large projects with clear separation of concerns
- ✅ **shadcn/ui Components** - Pre-built, customizable components
- ✅ **Tailwind CSS** - Utility-first CSS with custom theming
- ✅ **Dark Mode Support** - Built-in theme switching capability
- ✅ **Next.js App Router** - Modern routing with layouts and server components
- ✅ **TypeScript Ready** - Can be easily converted to TypeScript
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Best Practices** - Component composition, utility functions, and more

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.js            # Root layout (fonts, metadata)
│   ├── page.js              # Home page
│   ├── globals.css          # Global styles & CSS variables
│   └── dashboard/           # Dashboard feature
│       ├── layout.js        # Dashboard-specific layout
│       └── page.js          # Dashboard page
│
├── components/              # React components
│   ├── ui/                  # shadcn/ui components (reusable primitives)
│   │   ├── button.jsx       # Button component with variants
│   │   ├── card.jsx         # Card components (Card, CardHeader, etc.)
│   │   ├── badge.jsx        # Badge component for status indicators
│   │   └── table.jsx        # Table components for data display
│   │
│   └── dashboard/           # Feature-specific components
│       ├── header.jsx       # Dashboard header with nav and user menu
│       ├── sidebar-nav.jsx  # Sidebar navigation with active states
│       ├── stats-cards.jsx  # Metric cards for dashboard
│       ├── sales-chart.jsx  # Sales visualization component
│       └── recent-sales.jsx # Recent transactions list
│
├── lib/                     # Utility functions
│   └── utils.js             # Common utilities (cn helper, etc.)
│
└── constants/               # Configuration & constants
    └── navigation.js        # Navigation structure and routes

public/                      # Static assets
components.json              # shadcn/ui configuration
tailwind.config.mjs         # Tailwind CSS configuration
jsconfig.json               # JavaScript/path configuration
```

## 🏗️ Architecture Decisions

### Why This Structure?

1. **`src/app/` - Next.js App Router**
   - Each folder can have its own `layout.js` and `page.js`
   - Layouts wrap child pages and persist across navigation
   - Supports nested layouts for complex applications
   - Co-location of route-specific components

2. **`src/components/ui/` - Design System**
   - Contains reusable primitive components from shadcn/ui
   - Should not contain business logic
   - Can be used across different features
   - Easy to update or replace

3. **`src/components/[feature]/` - Feature Components**
   - Organized by feature (dashboard, auth, settings, etc.)
   - Contains business logic and feature-specific UI
   - Composes UI components to create complex interfaces
   - Easy to find and maintain related components

4. **`src/lib/` - Utilities**
   - Shared utility functions
   - Helper functions like `cn()` for class merging
   - API clients, formatters, validators
   - Framework-agnostic code

5. **`src/constants/` - Configuration**
   - Navigation structures
   - API endpoints
   - Feature flags
   - Centralized configuration for easy updates

## 🎨 shadcn/ui Components

This project uses shadcn/ui, a collection of re-usable components built with Radix UI and Tailwind CSS.

### Key Concepts

- **Copy-Paste Components**: Components are copied into your project, giving you full control
- **Customizable**: Built with Tailwind CSS, easy to customize
- **Accessible**: Built on Radix UI primitives for accessibility
- **No Runtime**: Components become part of your codebase

### Adding New Components

To add more shadcn/ui components:

```bash
# Using the CLI (when available)
npx shadcn-ui@latest add [component-name]

# Or manually copy from https://ui.shadcn.com/docs/components
```

### Available Components in This Project

- **Button** - Various button styles and sizes
- **Card** - Container component with header, content, footer
- **Badge** - Status indicators and tags
- **Table** - Data table components

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Development

### Adding a New Page

1. Create a new folder in `src/app/`:
```bash
mkdir -p src/app/new-page
```

2. Add a `page.js`:
```javascript
export default function NewPage() {
  return <div>New Page</div>
}
```

3. Optionally add a layout:
```javascript
// src/app/new-page/layout.js
export default function NewPageLayout({ children }) {
  return <div>{children}</div>
}
```

### Adding a New Feature Component

1. Create a new file in `src/components/[feature]/`:
```bash
mkdir -p src/components/my-feature
touch src/components/my-feature/my-component.jsx
```

2. Build your component using UI primitives:
```javascript
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Component</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click Me</Button>
      </CardContent>
    </Card>
  )
}
```

### Adding Navigation Items

Edit `src/constants/navigation.js`:

```javascript
export const navigationItems = [
  // ... existing items
  {
    title: "New Page",
    href: "/new-page",
    icon: "IconName", // From lucide-react
  },
]
```

## 🎨 Customization

### Theming

Customize colors in `src/app/globals.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --secondary: 210 40% 96.1%;
  /* ... other variables */
}
```

### Tailwind Configuration

Modify `tailwind.config.mjs` for custom breakpoints, colors, or plugins.

### Component Variants

Components use `class-variance-authority` for variants:

```javascript
// Example: Adding a new button variant
const buttonVariants = cva(
  "base-classes",
  {
    variants: {
      variant: {
        // ... existing variants
        custom: "bg-custom text-custom-foreground",
      },
    },
  }
)
```

## 📚 Best Practices Demonstrated

### 1. Component Composition
Break down complex UIs into smaller, reusable components:
```javascript
<DashboardPage>
  <StatsCards />
  <SalesChart />
  <RecentSales />
</DashboardPage>
```

### 2. Utility Functions
Use the `cn()` helper to merge Tailwind classes:
```javascript
import { cn } from "@/lib/utils"

<div className={cn("base-class", variant && "variant-class", className)} />
```

### 3. Centralized Configuration
Keep configuration in constants:
```javascript
import { navigationItems } from "@/constants/navigation"
```

### 4. Server and Client Components
```javascript
// Server Component (default)
export default function ServerPage() {
  const data = await fetchData()
  return <div>{data}</div>
}

// Client Component (for interactivity)
"use client"
export function ClientComponent() {
  const [state, setState] = useState()
  return <button onClick={() => setState(...)}>Click</button>
}
```

### 5. Layout Composition
Use layouts for persistent UI:
```javascript
// app/dashboard/layout.js
export default function DashboardLayout({ children }) {
  return (
    <div>
      <Header />
      <Sidebar />
      <main>{children}</main>
    </div>
  )
}
```

## 🔄 Scaling Your Application

### Adding More Features

1. **Create feature directories** in `src/components/[feature]`
2. **Add corresponding routes** in `src/app/[feature]`
3. **Update navigation** in `src/constants/navigation.js`
4. **Add feature-specific utilities** in `src/lib/[feature].js`

### Organizing Large Codebases

As your app grows, consider:

```
src/
├── components/
│   ├── ui/              # Design system
│   ├── auth/            # Authentication components
│   ├── dashboard/       # Dashboard feature
│   ├── analytics/       # Analytics feature
│   ├── customers/       # Customers feature
│   └── products/        # Products feature
│
├── lib/
│   ├── utils.js         # General utilities
│   ├── api.js           # API client
│   ├── auth.js          # Auth utilities
│   └── formatters.js    # Data formatters
│
├── hooks/               # Custom React hooks
│   ├── use-user.js
│   └── use-data.js
│
├── constants/
│   ├── navigation.js
│   ├── api-endpoints.js
│   └── feature-flags.js
│
└── types/              # TypeScript types (if using TS)
    └── index.ts
```

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs/primitives)

## 📝 License

MIT License - feel free to use this project as a template for your own applications.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using Next.js, shadcn/ui, and Tailwind CSS
