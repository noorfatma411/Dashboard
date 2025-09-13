'use client'

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardContent } from "@/components/dashboard-content"

export default function Dashboard() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <DashboardHeader />
      <DashboardContent />
    </div>
  )
}
