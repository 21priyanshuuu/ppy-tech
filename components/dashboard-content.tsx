import { TransactionSnapshot } from "@/components/transaction-snapshot"
import { AssetsUnderManagement } from "@/components/assets-under-management"
import { TodosSection } from "@/components/todos-section"
import { MarketOverview } from "@/components/market-overview"
import { LeadsOverview } from "@/components/leads-overview"
import { fetchDashboardData } from "@/lib/api"

export async function DashboardContent() {
  const dashboardData = await fetchDashboardData()

  return (
    <div className="space-y-6">
      <TransactionSnapshot
        inflow={dashboardData.transactionSnapshot.inflow}
        outflow={dashboardData.transactionSnapshot.outflow}
        inflowCount={dashboardData.transactionSnapshot.inflowCount}
        outflowCount={dashboardData.transactionSnapshot.outflowCount}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AssetsUnderManagement
            totalValue={dashboardData.assetsUnderManagement.totalValue}
            equity={dashboardData.assetsUnderManagement.equity}
            cash={dashboardData.assetsUnderManagement.cash}
            debt={dashboardData.assetsUnderManagement.debt}
            topSchemes={dashboardData.assetsUnderManagement.topSchemes}
          />
        </div>
        <div>
          {/* Updated TodosSection to use context-based state management */}
          <TodosSection todos={dashboardData.todos} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MarketOverview marketData={dashboardData.marketData} />
        <LeadsOverview
          totalInvestors={dashboardData.leadsOverview.totalInvestors}
          activeInvestors={dashboardData.leadsOverview.activeInvestors}
          dormantInvestors={dashboardData.leadsOverview.dormantInvestors}
          channels={dashboardData.leadsOverview.channels}
          prospectComposition={dashboardData.leadsOverview.prospectComposition}
        />
      </div>
    </div>
  )
}
