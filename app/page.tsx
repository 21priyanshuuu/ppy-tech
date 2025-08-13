import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardContent } from "@/components/dashboard-content"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardHeader currentPath="/" />
      <div className="flex">
        {/* Hide sidebar on mobile, show only on desktop */}
        <DashboardSidebar currentPath="/" />
        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
            <Suspense fallback={<div className="text-center py-8 dark:text-white">Loading...</div>}>
              <DashboardContent />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}
