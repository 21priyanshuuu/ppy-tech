"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDashboard } from "@/components/dashboard-context"
import { useEffect } from "react"

export function ThemeToggle() {
  const { state, dispatch } = useDashboard()

  useEffect(() => {
    // Apply theme to document
    if (state.theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [state.theme])

  const toggleTheme = () => {
    dispatch({ type: "TOGGLE_THEME" })
  }

  return (
    <Button variant="ghost" size="sm" onClick={toggleTheme} className="text-white hover:bg-white/10">
      {state.theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </Button>
  )
}
