"use client"

import { useState } from "react"
import {
  Menu,
  LayoutDashboard,
  Users,
  TrendingUp,
  FileText,
  Settings,
  HelpCircle,
  BarChart3,
  Wallet,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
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

interface MobileSidebarProps {
  currentPath?: string
}

export function MobileSidebar({ currentPath = "/" }: MobileSidebarProps) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden text-white hover:bg-white/10">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-sm font-bold text-white">D</span>
            </div>
            <span className="font-semibold">Dashboard</span>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => {
            const isActive = currentPath === item.href
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                <Button variant={isActive ? "secondary" : "ghost"} className="w-full justify-start">
                  <item.icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
