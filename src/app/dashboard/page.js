import { Button } from "@/components/ui/button"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { SalesChart } from "@/components/dashboard/sales-chart"
import { RecentSales } from "@/components/dashboard/recent-sales"
import { Download } from "lucide-react"

/**
 * Dashboard Page
 * 
 * Main dashboard view that composes multiple feature components:
 * - Stats cards for key metrics
 * - Sales chart visualization
 * - Recent sales list
 * 
 * Architecture Notes:
 * - Uses composition pattern for complex UIs
 * - Each section is a separate component for maintainability
 * - Components can be reordered or removed easily
 * - In a real app, data would be fetched here and passed as props
 * 
 * Scaling Considerations:
 * - Could be made async to fetch server-side data
 * - Could use React Server Components for better performance
 * - Could implement loading states and error boundaries
 */
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your metrics.
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Stats Section */}
      <StatsCards />

      {/* Charts and Tables Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <SalesChart />
        <RecentSales />
      </div>
    </div>
  )
}
