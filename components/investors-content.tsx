import { fetchInvestors } from "@/lib/api"
import { InvestorsTable } from "@/components/investors-table"

interface InvestorsContentProps {
  scheme?: string
}

export async function InvestorsContent({ scheme }: InvestorsContentProps) {
  const { investors, total } = await fetchInvestors(scheme)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {investors.length} of {total} investors
        </div>
      </div>
      <InvestorsTable investors={investors} />
    </div>
  )
}
