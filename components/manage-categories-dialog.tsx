"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { X } from "lucide-react"

interface Widget {
  id: string
  name: string
  text: string
  category: string
}

interface Category {
  id: string
  name: string
  widgets: Widget[]
}

interface ManageCategoriesDialogProps {
  isOpen: boolean
  onClose: () => void
  categories: Category[]
  onRemoveWidget: (categoryId: string, widgetId: string) => void
}

export function ManageCategoriesDialog({ isOpen, onClose, categories, onRemoveWidget }: ManageCategoriesDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage Widgets by Category</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {categories.map((category) => (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle className="text-lg">{category.name}</CardTitle>
              </CardHeader>
              <CardContent>
                {category.widgets.length === 0 ? (
                  <p className="text-gray-500 text-sm">No custom widgets in this category</p>
                ) : (
                  <div className="space-y-3">
                    {category.widgets.map((widget) => (
                      <div key={widget.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            id={widget.id}
                            defaultChecked={true}
                            onCheckedChange={(checked) => {
                              if (!checked) {
                                onRemoveWidget(category.id, widget.id)
                              }
                            }}
                          />
                          <div>
                            <label htmlFor={widget.id} className="font-medium text-sm cursor-pointer">
                              {widget.name}
                            </label>
                            <p className="text-xs text-gray-500 mt-1">{widget.text}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                          onClick={() => onRemoveWidget(category.id, widget.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-end">
          <Button onClick={onClose}>Done</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
