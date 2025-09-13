import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

interface EmptyWidgetProps {
  title: string
}

export function EmptyWidget({ title }: EmptyWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium text-gray-900">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center h-32 text-gray-400">
          <BarChart3 className="h-12 w-12 mb-2" />
          <span className="text-sm">No Graph data available!</span>
        </div>
      </CardContent>
    </Card>
  )
}
