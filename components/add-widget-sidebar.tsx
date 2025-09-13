"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, BarChart3, PieChart, LineChart, TrendingUp } from "lucide-react"

interface AddWidgetSidebarProps {
  isOpen: boolean
  onClose: () => void
  onAddWidget: (widgetData: { name: string; text: string; type: string }) => void
  categoryName: string
}

export function AddWidgetSidebar({ isOpen, onClose, onAddWidget, categoryName }: AddWidgetSidebarProps) {
  const [widgetName, setWidgetName] = useState("")
  const [widgetText, setWidgetText] = useState("")
  const [widgetType, setWidgetType] = useState("text")

  const widgetTypes = [
    { value: "text", label: "Text Widget", icon: <div className="w-4 h-4 bg-gray-400 rounded" /> },
    { value: "chart", label: "Bar Chart", icon: <BarChart3 className="w-4 h-4" /> },
    { value: "pie", label: "Pie Chart", icon: <PieChart className="w-4 h-4" /> },
    { value: "line", label: "Line Chart", icon: <LineChart className="w-4 h-4" /> },
    { value: "metric", label: "Metric Card", icon: <TrendingUp className="w-4 h-4" /> },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (widgetName.trim() && widgetText.trim()) {
      onAddWidget({
        name: widgetName.trim(),
        text: widgetText.trim(),
        type: widgetType,
      })
      setWidgetName("")
      setWidgetText("")
      setWidgetType("text")
      onClose()
    }
  }

  const handleClose = () => {
    setWidgetName("")
    setWidgetText("")
    setWidgetType("text")
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={handleClose} />

      <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 transform transition-transform duration-300">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-lg font-semibold">Add Widget to {categoryName}</h2>
            <Button variant="ghost" size="sm" onClick={handleClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="widget-name">Widget Name</Label>
                <Input
                  id="widget-name"
                  placeholder="Enter widget name"
                  value={widgetName}
                  onChange={(e) => setWidgetName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="widget-type">Widget Type</Label>
                <Select value={widgetType} onValueChange={setWidgetType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select widget type" />
                  </SelectTrigger>
                  <SelectContent>
                    {widgetTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center space-x-2">
                          {type.icon}
                          <span>{type.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="widget-text">{widgetType === "text" ? "Widget Content" : "Chart Description"}</Label>
                <Textarea
                  id="widget-text"
                  placeholder={
                    widgetType === "text"
                      ? "Enter widget content or description"
                      : "Enter chart description or data source"
                  }
                  value={widgetText}
                  onChange={(e) => setWidgetText(e.target.value)}
                  rows={4}
                  required
                />
              </div>

              {widgetType !== "text" && (
                <div className="space-y-2">
                  <Label>Preview</Label>
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-center h-24 text-gray-500">
                      {widgetTypes.find((t) => t.value === widgetType)?.icon}
                      <span className="ml-2 text-sm">
                        {widgetTypes.find((t) => t.value === widgetType)?.label} Preview
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="border-t p-6">
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>Add Widget</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
