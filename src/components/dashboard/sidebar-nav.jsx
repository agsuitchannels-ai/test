"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  BarChart, 
  Users, 
  Package, 
  Settings 
} from "lucide-react"
import { cn } from "@/lib/utils"
import { navigationItems } from "@/constants/navigation"

/**
 * Icon map for navigation items
 * Maps icon names from constants to actual Lucide icon components
 */
const iconMap = {
  LayoutDashboard,
  BarChart,
  Users,
  Package,
  Settings,
}

/**
 * Sidebar Navigation Component
 * 
 * Renders the main navigation sidebar with:
 * - Active state highlighting
 * - Icons for each route
 * - Responsive design (can be hidden on mobile)
 * 
 * Uses client component for usePathname hook
 */
export function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav className="hidden md:flex flex-col space-y-1 w-64 border-r bg-background p-4">
      {navigationItems.map((item) => {
        const Icon = iconMap[item.icon]
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            {Icon && <Icon className="h-5 w-5" />}
            <span>{item.title}</span>
          </Link>
        )
      })}
    </nav>
  )
}
