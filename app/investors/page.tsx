import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { InvestorsContent } from "@/components/investors-content"

interface InvestorsPageProps {
  searchParams: { scheme?: string }
}

export default function InvestorsPage({ searchParams }: InvestorsPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardHeader currentPath="/investors" />
      <div className="flex">
        <DashboardSidebar currentPath="/investors" />
        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Investors</h1>
              {searchParams.scheme && (
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Filtered by scheme: <span className="font-medium">{searchParams.scheme}</span>
                </div>
              )}
            </div>
            <Suspense fallback={<div className="text-center py-8 dark:text-white">Loading investors...</div>}>
              <InvestorsContent scheme={searchParams.scheme} />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}
