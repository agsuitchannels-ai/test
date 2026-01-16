import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

/**
 * Recent Sales Component
 * 
 * Displays a list of recent sales/transactions.
 * Demonstrates:
 * - List rendering patterns
 * - Avatar placeholders
 * - Badge usage for status
 * - Formatting currency and data
 * 
 * In a real app, this data would come from an API or database
 */
export function RecentSales() {
  const sales = [
    {
      id: 1,
      name: "Olivia Martin",
      email: "olivia.martin@email.com",
      amount: "+$1,999.00",
      status: "completed",
    },
    {
      id: 2,
      name: "Jackson Lee",
      email: "jackson.lee@email.com",
      amount: "+$39.00",
      status: "completed",
    },
    {
      id: 3,
      name: "Isabella Nguyen",
      email: "isabella.nguyen@email.com",
      amount: "+$299.00",
      status: "pending",
    },
    {
      id: 4,
      name: "William Kim",
      email: "will@email.com",
      amount: "+$99.00",
      status: "completed",
    },
    {
      id: 5,
      name: "Sofia Davis",
      email: "sofia.davis@email.com",
      amount: "+$39.00",
      status: "completed",
    },
  ]

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Recent Sales</CardTitle>
        <CardDescription>
          You made 265 sales this month.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {sales.map((sale) => (
            <div key={sale.id} className="flex items-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                {sale.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="ml-4 space-y-1 flex-1">
                <p className="text-sm font-medium leading-none">{sale.name}</p>
                <p className="text-sm text-muted-foreground">
                  {sale.email}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={sale.status === "completed" ? "default" : "secondary"}
                >
                  {sale.status}
                </Badge>
                <div className="font-medium">{sale.amount}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
