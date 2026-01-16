import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * Sales Chart Component
 * 
 * Placeholder for a chart visualization.
 * In a production app, you would use a charting library like:
 * - Recharts
 * - Chart.js
 * - Victory
 * - Tremor
 * 
 * This demonstrates the card structure for displaying complex data visualizations.
 */
export function SalesChart() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  const data = [1200, 1900, 1500, 2100, 2400, 2800]

  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Sales Overview</CardTitle>
        <CardDescription>
          Monthly sales performance for the current year
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        {/* Simple bar chart visualization */}
        <div className="h-[300px] flex items-end justify-between space-x-2 px-4">
          {months.map((month, i) => {
            const height = (data[i] / Math.max(...data)) * 100
            return (
              <div key={month} className="flex flex-col items-center flex-1">
                <div 
                  className="w-full bg-primary rounded-t-md transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                  title={`$${data[i]}`}
                />
                <p className="text-xs text-muted-foreground mt-2">{month}</p>
              </div>
            )
          })}
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground">
            In a production app, integrate a proper charting library here
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
