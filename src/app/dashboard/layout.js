import { Header } from "@/components/dashboard/header"
import { SidebarNav } from "@/components/dashboard/sidebar-nav"

/**
 * Dashboard Layout
 * 
 * This layout wraps all dashboard pages and provides:
 * - Persistent header
 * - Sidebar navigation
 * - Main content area
 * 
 * Benefits of layout-based architecture:
 * - Consistent UI across dashboard pages
 * - Navigation state preserved across route changes
 * - Shared components only render once
 * 
 * In larger apps, you might have nested layouts for different sections
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <SidebarNav />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
