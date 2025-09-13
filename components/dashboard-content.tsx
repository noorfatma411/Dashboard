"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Settings, MoreHorizontal, Clock } from "lucide-react"
import { CloudAccountsChart } from "@/components/cloud-accounts-chart"
import { RiskAssessmentChart } from "@/components/risk-assessment-chart"
import { EmptyWidget } from "@/components/empty-widget"
import { AddWidgetSidebar } from "@/components/add-widget-sidebar"
import { ManageCategoriesDialog } from "@/components/manage-categories-dialog"
import { DynamicWidget } from "@/components/dynamic-widget"

interface Widget {
  id: string
  name: string
  text: string
  type: string // Added type field for widget types
  category: string
}

interface Category {
  id: string
  name: string
  widgets: Widget[]
}

export function DashboardContent() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: "cspm",
      name: "CSPM Executive Dashboard",
      widgets: [],
    },
    {
      id: "cwpp",
      name: "CWPP Dashboard",
      widgets: [],
    },
  ])

  const [isAddWidgetOpen, setIsAddWidgetOpen] = useState(false)
  const [isManageCategoriesOpen, setIsManageCategoriesOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("")

  const handleAddWidget = (categoryId: string, widgetData: { name: string; text: string; type: string }) => {
    const newWidget: Widget = {
      id: Date.now().toString(),
      name: widgetData.name,
      text: widgetData.text,
      type: widgetData.type,
      category: categoryId,
    }

    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId ? { ...category, widgets: [...category.widgets, newWidget] } : category,
      ),
    )
  }

  const handleRemoveWidget = (categoryId: string, widgetId: string) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId
          ? { ...category, widgets: category.widgets.filter((w) => w.id !== widgetId) }
          : category,
      ),
    )
  }

  const openAddWidget = (categoryId: string) => {
    setSelectedCategory(categoryId)
    setIsAddWidgetOpen(true)
  }

  const cspmCategory = categories.find((c) => c.id === "cspm")
  const cwppCategory = categories.find((c) => c.id === "cwpp")

  return (
    <div className="p-6 space-y-6">
      {/* Dashboard Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">CNAPP Dashboard</h1>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={() => setIsManageCategoriesOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Widget
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="bg-blue-50 text-blue-700 border-blue-200">
            <Clock className="h-4 w-4 mr-2" />
            Last 2 days
          </Button>
        </div>
      </div>

      {/* CSPM Executive Dashboard */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-gray-900">{cspmCategory?.name}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CloudAccountsChart />
          <RiskAssessmentChart />

          {cspmCategory?.widgets.map((widget) => (
            <DynamicWidget key={widget.id} widget={widget} onRemove={() => handleRemoveWidget("cspm", widget.id)} />
          ))}

          <div className="flex items-center justify-center">
            <Button
              variant="ghost"
              className="text-gray-500 border-2 border-dashed border-gray-300 h-32 w-full"
              onClick={() => openAddWidget("cspm")}
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Widget
            </Button>
          </div>
        </div>
      </div>

      {/* CWPP Dashboard */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-gray-900">{cwppCategory?.name}:</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <EmptyWidget title="Top 5 Namespace Specific Alerts" />
          <EmptyWidget title="Workload Alerts" />

          {cwppCategory?.widgets.map((widget) => (
            <DynamicWidget key={widget.id} widget={widget} onRemove={() => handleRemoveWidget("cwpp", widget.id)} />
          ))}

          <div className="flex items-center justify-center">
            <Button
              variant="ghost"
              className="text-gray-500 border-2 border-dashed border-gray-300 h-32 w-full"
              onClick={() => openAddWidget("cwpp")}
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Widget
            </Button>
          </div>
        </div>
      </div>

      <AddWidgetSidebar
        isOpen={isAddWidgetOpen}
        onClose={() => setIsAddWidgetOpen(false)}
        onAddWidget={(widgetData) => {
          handleAddWidget(selectedCategory, widgetData)
          setIsAddWidgetOpen(false)
        }}
        categoryName={categories.find((c) => c.id === selectedCategory)?.name || ""}
      />

      <ManageCategoriesDialog
        isOpen={isManageCategoriesOpen}
        onClose={() => setIsManageCategoriesOpen(false)}
        categories={categories}
        onRemoveWidget={handleRemoveWidget}
      />
    </div>
  )
}
