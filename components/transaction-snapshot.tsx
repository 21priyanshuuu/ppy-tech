'use client'

import { ArrowUpCircle, ArrowDownCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"

interface TransactionSnapshotProps {
  inflow?: number
  outflow?: number
  inflowCount?: number
  outflowCount?: number
}

// Sample data for demonstration
const defaultProps = {
  inflow: 87.45,
  outflow: 32.18,
  inflowCount: 234,
  outflowCount: 89
}

export function TransactionSnapshot({ 
  inflow = defaultProps.inflow, 
  outflow = defaultProps.outflow, 
  inflowCount = defaultProps.inflowCount, 
  outflowCount = defaultProps.outflowCount 
}: TransactionSnapshotProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [animatedInflow, setAnimatedInflow] = useState(0)
  const [animatedOutflow, setAnimatedOutflow] = useState(0)
  const [animatedInflowCount, setAnimatedInflowCount] = useState(0)
  const [animatedOutflowCount, setAnimatedOutflowCount] = useState(0)

  // Counter animation effect
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const inflowStep = inflow / steps
    const outflowStep = outflow / steps
    const inflowCountStep = inflowCount / steps
    const outflowCountStep = outflowCount / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      setAnimatedInflow(Math.min(inflowStep * currentStep, inflow))
      setAnimatedOutflow(Math.min(outflowStep * currentStep, outflow))
      setAnimatedInflowCount(Math.min(Math.floor(inflowCountStep * currentStep), inflowCount))
      setAnimatedOutflowCount(Math.min(Math.floor(outflowCountStep * currentStep), outflowCount))

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inflow, outflow, inflowCount, outflowCount])

  return (
    <Card className="dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg font-semibold dark:text-white">Transaction Snapshot</CardTitle>
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200 transition-colors">Online</Badge>
          <Badge className="bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200 transition-colors">Offline</Badge>
          <Badge className="bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 transition-colors">Today</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {/* Enhanced Inflow */}
          <div 
            className="relative flex items-center space-x-4 p-4 bg-gradient-to-br from-green-50 via-emerald-25 to-green-50 dark:from-green-900/20 dark:via-green-800/10 dark:to-green-900/20 rounded-lg border border-green-200/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group overflow-hidden"
            onMouseEnter={() => setHoveredCard('inflow')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Floating particles effect */}
            <div className="absolute top-2 right-2 w-2 h-2 bg-green-400 rounded-full opacity-50 animate-pulse"></div>
            <div className="absolute bottom-3 right-6 w-1 h-1 bg-emerald-300 rounded-full opacity-30 animate-pulse" style={{animationDelay: '0.5s'}}></div>
            
            <div className="relative flex flex-col items-center">
              <div className="relative">
                <ArrowUpCircle className={`w-8 h-8 text-green-500 mb-2 transition-all duration-300 drop-shadow-md ${
                  hoveredCard === 'inflow' ? 'scale-125 text-green-400' : ''
                }`} />
                {/* Pulse ring on hover */}
                {hoveredCard === 'inflow' && (
                  <div className="absolute inset-0 w-8 h-8 border-2 border-green-400 rounded-full animate-ping"></div>
                )}
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">INFLOW</span>
            </div>
            
            <div className="relative">
              <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent dark:from-green-400 dark:to-emerald-400">
                {animatedInflow.toFixed(2)} <span className="text-sm font-normal text-gray-600 dark:text-gray-400">Crore</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {animatedInflowCount} Transactions
              </div>
            </div>
          </div>

          {/* Enhanced Outflow */}
          <div 
            className="relative flex items-center space-x-4 p-4 bg-gradient-to-br from-red-50 via-rose-25 to-red-50 dark:from-red-900/20 dark:via-red-800/10 dark:to-red-900/20 rounded-lg border border-red-200/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group overflow-hidden"
            onMouseEnter={() => setHoveredCard('outflow')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-rose-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Floating particles effect */}
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full opacity-50 animate-pulse"></div>
            <div className="absolute bottom-3 right-6 w-1 h-1 bg-rose-300 rounded-full opacity-30 animate-pulse" style={{animationDelay: '0.5s'}}></div>
            
            <div className="relative flex flex-col items-center">
              <div className="relative">
                <ArrowDownCircle className={`w-8 h-8 text-red-500 mb-2 transition-all duration-300 drop-shadow-md ${
                  hoveredCard === 'outflow' ? 'scale-125 text-red-400' : ''
                }`} />
                {/* Pulse ring on hover */}
                {hoveredCard === 'outflow' && (
                  <div className="absolute inset-0 w-8 h-8 border-2 border-red-400 rounded-full animate-ping"></div>
                )}
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">OUTFLOW</span>
            </div>
            
            <div className="relative">
              <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent dark:from-red-400 dark:to-rose-400">
                {animatedOutflow.toFixed(2)} <span className="text-sm font-normal text-gray-600 dark:text-gray-400">Crore</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {animatedOutflowCount} Transactions
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Status Indicators */}
        <div className="mt-6 pt-4 border-t dark:border-gray-700">
          <div className="text-sm font-medium mb-3 dark:text-white">STATUS</div>
          <div className="flex flex-wrap gap-2">
            <Badge 
              className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 border-blue-200 dark:from-blue-900 dark:to-blue-800 dark:text-blue-200 dark:border-blue-700 hover:shadow-md transition-all duration-300 hover:scale-105"
            >
              150 processed
            </Badge>
            <Badge
              className="bg-gradient-to-r from-yellow-100 to-amber-50 text-yellow-800 border-yellow-200 dark:from-yellow-900 dark:to-yellow-800 dark:text-yellow-200 dark:border-yellow-700 hover:shadow-md transition-all duration-300 hover:scale-105"
            >
              36 expired
            </Badge>
            <Badge 
              className="bg-gradient-to-r from-red-100 to-rose-50 text-red-800 border-red-200 dark:from-red-900 dark:to-red-800 dark:text-red-200 dark:border-red-700 hover:shadow-md transition-all duration-300 hover:scale-105"
            >
              15 errored
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}