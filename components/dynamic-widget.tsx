"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, BarChart3, PieChart, LineChart, TrendingUp } from "lucide-react"

interface Widget {
  id: string
  name: string
  text: string
  type: string // Added type field to interface
  category: string
}

interface DynamicWidgetProps {
  widget: Widget
  onRemove: () => void
}

function renderWidgetContent(widget: Widget) {
  switch (widget.type) {
    case "chart":
      return (
        <div className="flex flex-col items-center justify-center h-32 bg-blue-50 rounded-lg">
          <BarChart3 className="h-8 w-8 text-blue-600 mb-2" />
          <p className="text-sm text-gray-600 text-center">{widget.text}</p>
          <div className="mt-2 text-xs text-gray-500">Sample Bar Chart Data</div>
        </div>
      )
    case "pie":
      return (
        <div className="flex flex-col items-center justify-center h-32 bg-green-50 rounded-lg">
          <PieChart className="h-8 w-8 text-green-600 mb-2" />
          <p className="text-sm text-gray-600 text-center">{widget.text}</p>
          <div className="mt-2 text-xs text-gray-500">Sample Pie Chart Data</div>
        </div>
      )
    case "line":
      return (
        <div className="flex flex-col items-center justify-center h-32 bg-purple-50 rounded-lg">
          <LineChart className="h-8 w-8 text-purple-600 mb-2" />
          <p className="text-sm text-gray-600 text-center">{widget.text}</p>
          <div className="mt-2 text-xs text-gray-500">Sample Line Chart Data</div>
        </div>
      )
    case "metric":
      return (
        <div className="flex flex-col items-center justify-center h-32 bg-orange-50 rounded-lg">
          <TrendingUp className="h-8 w-8 text-orange-600 mb-2" />
          <div className="text-2xl font-bold text-gray-900">1,234</div>
          <p className="text-sm text-gray-600 text-center">{widget.text}</p>
          <div className="mt-1 text-xs text-green-600">+12% from last week</div>
        </div>
      )
    default:
      return <div className="text-sm text-gray-600 min-h-[80px] flex items-center justify-center">{widget.text}</div>
  }
}

export function DynamicWidget({ widget, onRemove }: DynamicWidgetProps) {
  return (
    <Card className="relative">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-gray-700">{widget.name}</CardTitle>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-gray-400 hover:text-red-500" onClick={onRemove}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>{renderWidgetContent(widget)}</CardContent>
    </Card>
  )
}
