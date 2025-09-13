import { Search, Bell, ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function DashboardHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>Home</span>
          <span>›</span>
          <span className="text-gray-900 font-medium">Dashboard v2</span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Search anything..." className="pl-10 w-80 bg-gray-50 border-gray-200" />
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-gray-600">
              <div className="w-8 h-6 bg-gray-300 rounded"></div>
              <ChevronDown className="h-4 w-4 ml-1" />
            </Button>

            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4 text-gray-600" />
            </Button>

            <Button variant="ghost" size="sm">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-gray-600" />
              </div>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
