import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Folder, Component, Palette, Zap } from "lucide-react"

/**
 * Home Page
 * 
 * Landing page that introduces the project and provides navigation
 * to the dashboard demo.
 */
export default function Home() {
  const features = [
    {
      icon: Folder,
      title: "Scalable File Structure",
      description: "Organized with src/app, components/ui, components/dashboard, lib, and constants directories"
    },
    {
      icon: Component,
      title: "shadcn/ui Components",
      description: "Pre-built, customizable components like Button, Card, Badge, and Table"
    },
    {
      icon: Palette,
      title: "Theming Support",
      description: "Built-in dark mode support with CSS variables and Tailwind CSS"
    },
    {
      icon: Zap,
      title: "Best Practices",
      description: "Demonstrates component composition, utility functions, and navigation patterns"
    }
  ]

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            Next.js Dashboard with{" "}
            <span className="text-primary">shadcn/ui</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            A comprehensive example demonstrating scalable file structure for large projects
            using shadcn/ui components, Tailwind CSS, and Next.js App Router.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/dashboard">
                View Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="https://ui.shadcn.com" target="_blank">
                shadcn/ui Docs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16 bg-muted/50">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Key Features
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <Icon className="h-10 w-10 mb-2 text-primary" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* File Structure Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Project Structure
          </h2>
          <Card>
            <CardContent className="p-6">
              <pre className="text-sm overflow-x-auto">
{`src/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   ├── dashboard/
│   │   ├── layout.js      # Dashboard layout
│   │   └── page.js        # Dashboard page
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # shadcn components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── badge.jsx
│   │   └── table.jsx
│   └── dashboard/         # Feature components
│       ├── header.jsx
│       ├── sidebar-nav.jsx
│       ├── stats-cards.jsx
│       ├── sales-chart.jsx
│       └── recent-sales.jsx
├── lib/
│   └── utils.js           # Utility functions
└── constants/
    └── navigation.js      # Navigation config`}
              </pre>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
