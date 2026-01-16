# Complete File Structure

This document provides a visual overview of the entire project structure.

## 📂 Root Directory

```
nextjs-shadcn-dashboard/
│
├── 📁 src/                          # Source code directory
│   ├── 📁 app/                      # Next.js App Router (routes)
│   │   ├── 📁 dashboard/            # Dashboard route
│   │   │   ├── 📄 layout.js        # Dashboard layout wrapper
│   │   │   └── 📄 page.js          # Dashboard page (/dashboard)
│   │   ├── 📄 layout.js            # Root layout (fonts, metadata)
│   │   ├── 📄 page.js              # Home page (/)
│   │   ├── 📄 globals.css          # Global styles + theme variables
│   │   └── 🖼️  favicon.ico         # Site favicon
│   │
│   ├── 📁 components/              # React components
│   │   ├── 📁 ui/                  # shadcn/ui components (primitives)
│   │   │   ├── 📄 button.jsx      # Button with variants
│   │   │   ├── 📄 card.jsx        # Card components
│   │   │   ├── 📄 badge.jsx       # Badge for status
│   │   │   └── 📄 table.jsx       # Table components
│   │   │
│   │   └── 📁 dashboard/           # Dashboard feature components
│   │       ├── 📄 header.jsx      # Top navigation header
│   │       ├── 📄 sidebar-nav.jsx # Sidebar navigation
│   │       ├── 📄 stats-cards.jsx # Metrics cards
│   │       ├── 📄 sales-chart.jsx # Chart visualization
│   │       └── 📄 recent-sales.jsx # Recent activity list
│   │
│   ├── 📁 lib/                     # Utility functions
│   │   └── 📄 utils.js            # Helper utilities (cn, etc.)
│   │
│   └── 📁 constants/               # Configuration files
│       └── 📄 navigation.js       # Navigation structure
│
├── 📁 public/                       # Static assets (served at /)
│
├── 📁 node_modules/                 # Dependencies (gitignored)
│
├── 📁 .next/                        # Build output (gitignored)
│
├── 📄 .gitignore                   # Git ignore rules
├── 📄 components.json              # shadcn/ui configuration
├── 📄 jsconfig.json                # JavaScript path aliases
├── 📄 next.config.mjs              # Next.js configuration
├── 📄 package.json                 # Dependencies & scripts
├── 📄 package-lock.json            # Locked dependency versions
├── 📄 postcss.config.mjs           # PostCSS configuration
├── 📄 tailwind.config.mjs          # Tailwind CSS configuration
│
└── 📚 Documentation/
    ├── 📄 README.md                # Main documentation
    ├── 📄 QUICK_START.md           # Quick start guide
    ├── 📄 ARCHITECTURE.md          # Architectural guide
    ├── 📄 CONTRIBUTING.md          # Contribution guidelines
    ├── 📄 PROJECT_SUMMARY.md       # Project overview
    ├── 📄 PROJECT_CHECKLIST.md     # Requirements verification
    └── 📄 FILE_STRUCTURE.md        # This file
```

## 📊 Statistics

| Category | Count | Details |
|----------|-------|---------|
| **Routes** | 2 | Home (/) + Dashboard (/dashboard) |
| **Layouts** | 2 | Root layout + Dashboard layout |
| **UI Components** | 4 | Button, Card, Badge, Table |
| **Feature Components** | 5 | Header, Sidebar, Stats, Chart, Sales |
| **Utility Files** | 1 | utils.js (cn helper) |
| **Config Files** | 1 | navigation.js |
| **Total Source Files** | 17 | Includes all .js/.jsx/.css |
| **Documentation Files** | 7 | Complete guides |
| **Config Files** | 7 | Build & tooling config |

## 📝 File Descriptions

### Source Files (`src/`)

#### App Directory (`src/app/`)
| File | Purpose | Type |
|------|---------|------|
| `layout.js` | Root layout with fonts and metadata | Server Component |
| `page.js` | Home page with features showcase | Server Component |
| `globals.css` | Global styles and CSS variables | Stylesheet |
| `dashboard/layout.js` | Dashboard layout with header/sidebar | Server Component |
| `dashboard/page.js` | Dashboard page with metrics | Server Component |

#### UI Components (`src/components/ui/`)
| File | Purpose | Lines |
|------|---------|-------|
| `button.jsx` | Button with variants (default, outline, ghost, etc.) | ~50 |
| `card.jsx` | Card container with header, content, footer | ~65 |
| `badge.jsx` | Badge for status indicators | ~35 |
| `table.jsx` | Table components for data display | ~95 |

#### Dashboard Components (`src/components/dashboard/`)
| File | Purpose | Lines |
|------|---------|-------|
| `header.jsx` | Top navigation with logo and actions | ~50 |
| `sidebar-nav.jsx` | Sidebar with navigation links | ~60 |
| `stats-cards.jsx` | Grid of metric cards | ~60 |
| `sales-chart.jsx` | Sales visualization chart | ~50 |
| `recent-sales.jsx` | List of recent transactions | ~70 |

#### Libraries & Constants
| File | Purpose | Lines |
|------|---------|-------|
| `lib/utils.js` | cn() helper for class merging | ~15 |
| `constants/navigation.js` | Navigation configuration | ~50 |

### Configuration Files

| File | Purpose |
|------|---------|
| `components.json` | shadcn/ui configuration (style, paths) |
| `jsconfig.json` | JavaScript config with path aliases |
| `next.config.mjs` | Next.js configuration |
| `package.json` | Dependencies and npm scripts |
| `postcss.config.mjs` | PostCSS configuration |
| `tailwind.config.mjs` | Tailwind CSS configuration |
| `.gitignore` | Files to ignore in version control |

### Documentation Files

| File | Purpose | Lines |
|------|---------|-------|
| `README.md` | Comprehensive project documentation | ~370 |
| `QUICK_START.md` | Quick start guide | ~250 |
| `ARCHITECTURE.md` | Architectural decisions | ~450 |
| `CONTRIBUTING.md` | Contribution guidelines | ~400 |
| `PROJECT_SUMMARY.md` | High-level overview | ~350 |
| `PROJECT_CHECKLIST.md` | Requirements verification | ~300 |
| `FILE_STRUCTURE.md` | This file | ~150 |

## 🎯 Key Directories Explained

### `/src/app` - App Router
- **Purpose:** Define routes and pages
- **Pattern:** Folder-based routing
- **Key Files:** `layout.js`, `page.js`
- **Special Files:** `loading.js`, `error.js`, `not-found.js`

### `/src/components/ui` - Design System
- **Purpose:** Reusable UI primitives
- **Pattern:** Single-purpose components
- **Characteristics:** No business logic, highly reusable
- **Source:** shadcn/ui components

### `/src/components/[feature]` - Feature Components
- **Purpose:** Feature-specific components
- **Pattern:** Organized by feature domain
- **Characteristics:** Compose UI primitives, contain business logic
- **Example:** `dashboard/`, `auth/`, `settings/`

### `/src/lib` - Utilities
- **Purpose:** Helper functions and utilities
- **Pattern:** Pure functions
- **Characteristics:** Framework-agnostic, reusable
- **Examples:** API clients, formatters, validators

### `/src/constants` - Configuration
- **Purpose:** Centralized configuration
- **Pattern:** Exported constants
- **Characteristics:** Single source of truth
- **Examples:** Navigation, API endpoints, feature flags

## 🔍 File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| **Route Files** | Next.js convention | `page.js`, `layout.js` |
| **Components** | kebab-case.jsx | `sidebar-nav.jsx` |
| **Utilities** | kebab-case.js | `format-date.js` |
| **Constants** | kebab-case.js | `api-endpoints.js` |
| **Styles** | kebab-case.css | `globals.css` |

## 📦 Dependencies

### Production Dependencies (7)
```json
{
  "class-variance-authority": "^0.7.1",   // Component variants
  "clsx": "^2.1.1",                       // Class name utility
  "lucide-react": "^0.562.0",             // Icons
  "next": "16.1.2",                        // Framework
  "react": "19.2.3",                       // React library
  "react-dom": "19.2.3",                   // React DOM
  "tailwind-merge": "^3.4.0"              // Merge Tailwind classes
}
```

### Development Dependencies (2)
```json
{
  "@tailwindcss/postcss": "^4",           // Tailwind PostCSS
  "tailwindcss": "^4"                      // Tailwind CSS
}
```

## 🚀 Build Output

After running `npm run build`:

```
.next/
├── cache/                    # Build cache
├── server/                   # Server-side code
├── static/                   # Static assets
├── build/                    # Optimized build
└── standalone/               # Standalone output (if enabled)
```

## 📈 Lines of Code

| Category | Files | Lines | Percentage |
|----------|-------|-------|------------|
| **Components** | 9 | ~535 | 42% |
| **Pages** | 5 | ~400 | 31% |
| **Utilities** | 1 | ~15 | 1% |
| **Config** | 7 | ~150 | 12% |
| **Documentation** | 7 | ~2,270 | 14% |
| **Total** | 29 | ~3,370 | 100% |

## 🎨 Import Structure

### Typical Import Order

```javascript
// 1. External dependencies
import { useState } from "react"
import Link from "next/link"
import { Icon } from "lucide-react"

// 2. Internal UI components
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent } from "@/components/ui/card"

// 3. Internal feature components
import { Header } from "@/components/dashboard/header"

// 4. Utilities and constants
import { cn } from "@/lib/utils"
import { navigationItems } from "@/constants/navigation"

// 5. Styles (if any)
import "./styles.css"
```

## 🔗 Import Aliases

Configured in `jsconfig.json`:

```json
{
  "@/*": ["./src/*"]
}
```

**Usage Examples:**
- `@/components/ui/button` → `src/components/ui/button.jsx`
- `@/lib/utils` → `src/lib/utils.js`
- `@/constants/navigation` → `src/constants/navigation.js`

## 📋 Quick Reference

### Adding a New Page
```bash
mkdir -p src/app/my-page
touch src/app/my-page/page.js
```

### Adding a UI Component
```bash
touch src/components/ui/my-component.jsx
```

### Adding a Feature Component
```bash
mkdir -p src/components/my-feature
touch src/components/my-feature/my-component.jsx
```

### Adding a Utility
```bash
touch src/lib/my-utility.js
```

### Adding a Constant
```bash
touch src/constants/my-config.js
```

## 🎯 Navigation Flow

```
User visits /
└─> src/app/layout.js (Root Layout)
    └─> src/app/page.js (Home Page)

User visits /dashboard
└─> src/app/layout.js (Root Layout)
    └─> src/app/dashboard/layout.js (Dashboard Layout)
        ├─> src/components/dashboard/header.jsx
        ├─> src/components/dashboard/sidebar-nav.jsx
        └─> src/app/dashboard/page.js (Dashboard Page)
            ├─> src/components/dashboard/stats-cards.jsx
            ├─> src/components/dashboard/sales-chart.jsx
            └─> src/components/dashboard/recent-sales.jsx
```

## 💡 Tips

- **Keep it organized:** Follow the established structure
- **Use aliases:** Always use `@/` for imports
- **Document changes:** Update relevant docs when adding features
- **Follow conventions:** Maintain naming consistency
- **Component size:** Keep files under 200 lines when possible
- **Single responsibility:** One component, one purpose

---

**Need to find a specific file?** Use the table of contents above or search this document!

**Want to add a new file?** Follow the patterns shown in the structure!
