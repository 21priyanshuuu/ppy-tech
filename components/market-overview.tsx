'use client'

import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface MarketData {
  nse: {
    value: number
    change: number
    changePercent: number
  }
  bse: {
    value: number
    change: number
    changePercent: number
  }
  yesterdaysSales: number
  todaysAum: number
}

interface MarketOverviewProps {
  marketData?: MarketData
}

// Sample data for demonstration
const defaultMarketData: MarketData = {
  nse: {
    value: 24587.45,
    change: 156.23,
    changePercent: 0.64
  },
  bse: {
    value: 80234.67,
    change: -89.45,
    changePercent: -0.11
  },
  yesterdaysSales: 45678,
  todaysAum: 142.85
}

export function MarketOverview({ marketData = defaultMarketData }: MarketOverviewProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN").format(value)
  }

  const formatChange = (change: number, isPercent = false) => {
    const prefix = change >= 0 ? "+" : ""
    const suffix = isPercent ? "%" : ""
    return `${prefix}${change.toFixed(2)}${suffix}`
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Market Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enhanced NSE */}
        <div 
          className="relative flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 via-blue-25 to-blue-50 rounded-lg border border-blue-100/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer group"
          onMouseEnter={() => setHoveredCard('nse')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="relative flex items-center space-x-3">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded flex items-center justify-center shadow-md transform transition-transform duration-300 group-hover:scale-110">
              <span className="text-white text-xs font-bold">NSE</span>
            </div>
            <div>
              <div className="font-bold text-lg bg-gradient-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent">
                {formatCurrency(marketData.nse.value)}
              </div>
              <div className="text-sm text-gray-500">National Stock Exchange</div>
            </div>
          </div>
          
          <div className="relative text-right">
            <div
              className={`flex items-center space-x-1 transition-all duration-300 ${
                marketData.nse.change >= 0 ? "text-green-600" : "text-red-600"
              } ${hoveredCard === 'nse' ? 'scale-110' : ''}`}
            >
              {marketData.nse.change >= 0 ? 
                <TrendingUp className="w-4 h-4 drop-shadow-sm" /> : 
                <TrendingDown className="w-4 h-4 drop-shadow-sm" />
              }
              <span className="font-medium">{formatChange(marketData.nse.change)}</span>
            </div>
            <div className={`text-sm transition-colors duration-300 ${
              marketData.nse.changePercent >= 0 ? "text-green-600" : "text-red-600"
            }`}>
              ({formatChange(marketData.nse.changePercent, true)})
            </div>
          </div>
        </div>

        {/* Enhanced BSE */}
        <div 
          className="relative flex items-center justify-between p-4 bg-gradient-to-r from-red-50 via-red-25 to-red-50 rounded-lg border border-red-100/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer group"
          onMouseEnter={() => setHoveredCard('bse')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="relative flex items-center space-x-3">
            <div className="w-12 h-8 bg-gradient-to-r from-red-600 to-red-700 rounded flex items-center justify-center shadow-md transform transition-transform duration-300 group-hover:scale-110">
              <span className="text-white text-xs font-bold">BSE</span>
            </div>
            <div>
              <div className="font-bold text-lg bg-gradient-to-r from-red-700 to-red-600 bg-clip-text text-transparent">
                {formatCurrency(marketData.bse.value)}
              </div>
              <div className="text-sm text-gray-500">Bombay Stock Exchange</div>
            </div>
          </div>
          
          <div className="relative text-right">
            <div
              className={`flex items-center space-x-1 transition-all duration-300 ${
                marketData.bse.change >= 0 ? "text-green-600" : "text-red-600"
              } ${hoveredCard === 'bse' ? 'scale-110' : ''}`}
            >
              {marketData.bse.change >= 0 ? 
                <TrendingUp className="w-4 h-4 drop-shadow-sm" /> : 
                <TrendingDown className="w-4 h-4 drop-shadow-sm" />
              }
              <span className="font-medium">{formatChange(marketData.bse.change)}</span>
            </div>
            <div className={`text-sm transition-colors duration-300 ${
              marketData.bse.changePercent >= 0 ? "text-green-600" : "text-red-600"
            }`}>
              ({formatChange(marketData.bse.changePercent, true)})
            </div>
          </div>
        </div>

        {/* Enhanced Performance Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div 
            className="relative text-center p-4 bg-gradient-to-br from-blue-50 via-blue-25 to-indigo-50 rounded-lg border border-blue-100/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group overflow-hidden"
            onMouseEnter={() => setHoveredCard('sales')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated background elements */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="absolute bottom-0 left-0 w-12 h-12 bg-blue-300/10 rounded-full -ml-6 -mb-6 transition-transform duration-700 group-hover:scale-125"></div>
            
            <div className="relative z-10">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ₹ {formatCurrency(marketData.yesterdaysSales)}
              </div>
              <div className="text-sm text-gray-600 mt-1">Yesterday's Sales</div>
              <Badge className="mt-2 bg-green-100 text-green-800 border-green-200 shadow-sm">
                (1.5%)
              </Badge>
            </div>
          </div>

          <div 
            className="relative text-center p-4 bg-gradient-to-br from-green-50 via-green-25 to-emerald-50 rounded-lg border border-green-100/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group overflow-hidden"
            onMouseEnter={() => setHoveredCard('aum')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated background elements */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/10 rounded-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-150"></div>
            <div className="absolute bottom-0 left-0 w-12 h-12 bg-green-300/10 rounded-full -ml-6 -mb-6 transition-transform duration-700 group-hover:scale-125"></div>
            
            <div className="relative z-10">
              <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                ₹ {marketData.todaysAum.toFixed(2)}
              </div>
              <div className="text-sm text-gray-600 mt-1">Today's AUM</div>
              <Badge className="mt-2 bg-green-100 text-green-800 border-green-200 shadow-sm">
                14.31 (0.05%)
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}