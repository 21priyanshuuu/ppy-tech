import { LayoutDashboard, Users, TrendingUp, FileText, Settings, HelpCircle, BarChart3, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Users, label: "Investors", href: "/investors" },
  { icon: TrendingUp, label: "Transactions", href: "/transactions" },
  { icon: BarChart3, label: "Reports", href: "/reports" },
  { icon: Wallet, label: "Schemes", href: "/schemes" },
  { icon: FileText, label: "Documents", href: "/documents" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: HelpCircle, label: "Help", href: "/help" },
]

interface DashboardSidebarProps {
  currentPath?: string
}

export function DashboardSidebar({ currentPath = "/" }: DashboardSidebarProps) {
  return (
    <aside className="hidden md:block w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen">
      <nav className="p-4 space-y-2">
        {sidebarItems.map((item) => {
          const isActive = currentPath === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start dark:text-gray-300 dark:hover:text-white"
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
