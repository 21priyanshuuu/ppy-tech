import { Search, Bell, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"
import { MobileSidebar } from "@/components/mobile-sidebar"

interface DashboardHeaderProps {
  currentPath?: string
}

export function DashboardHeader({ currentPath }: DashboardHeaderProps) {
  return (
    <header className="bg-blue-900 text-white px-4 md:px-6 py-4 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Added mobile sidebar for responsive navigation */}
          <MobileSidebar currentPath={currentPath} />
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-sm font-bold">D</span>
            </div>
            <span className="font-semibold hidden sm:block">Distributor Logo</span>
          </div>
        </div>

        {/* Made search bar responsive with better mobile layout */}
        <div className="flex-1 max-w-md mx-4 md:mx-8 hidden sm:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search Investor, Scheme, Transaction etc..."
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-300 dark:bg-gray-800 dark:border-gray-600"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Hide action buttons on mobile for cleaner layout */}
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hidden lg:flex">
            Initiate Transaction
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hidden lg:flex">
            Add Investor
          </Button>
          <div className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </div>
          <div className="relative hidden sm:block">
            <Settings className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-orange-500 text-xs rounded-full w-4 h-4 flex items-center justify-center">
              5
            </span>
          </div>
          <ThemeToggle />
          <Avatar className="w-8 h-8">
            <AvatarImage src="/generic-user-avatar.png" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Added mobile search bar below header */}
      <div className="mt-4 sm:hidden">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search..."
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-300 dark:bg-gray-800 dark:border-gray-600"
          />
        </div>
      </div>
    </header>
  )
}
