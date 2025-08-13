"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useState } from "react"

interface Scheme {
  name: string
  percentage: number
  nav: number
}

interface AssetsUnderManagementProps {
  totalValue?: number
  equity?: number
  cash?: number
  debt?: number
  topSchemes?: Scheme[]
}

const chartConfig = {
  equity: {
    label: "Equity",
    color: "hsl(var(--chart-1))",
  },
  cash: {
    label: "Cash",
    color: "hsl(var(--chart-2))",
  },
  debt: {
    label: "Debt",
    color: "hsl(var(--chart-3))",
  },
}

// Sample data for demonstration
const defaultProps = {
  totalValue: 142.8,
  equity: 85.2,
  cash: 32.1,
  debt: 25.5,
  topSchemes: [
    { name: "HDFC Top 100 Fund", percentage: 28.5, nav: 856 },
    { name: "SBI Large & Mid Cap Fund", percentage: 22.8, nav: 432 },
    { name: "ICICI Prudential Blue Chip", percentage: 18.4, nav: 678 },
    { name: "Axis Long Term Equity", percentage: 15.2, nav: 324 },
    { name: "DSP Equity Fund", percentage: 12.1, nav: 521 }
  ]
}

export function AssetsUnderManagement(props: AssetsUnderManagementProps) {
  const { totalValue, equity, cash, debt, topSchemes } = { ...defaultProps, ...props }
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const chartData = [
    { name: "Equity", value: equity, fill: "var(--color-chart-1)" },
    { name: "Cash", value: cash, fill: "var(--color-chart-2)" },
    { name: "Debt", value: debt, fill: "var(--color-chart-3)" },
  ]

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white/95 backdrop-blur-sm border border-gray-200/50 rounded-lg p-3 shadow-xl">
          <div className="flex items-center space-x-2 mb-1">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: data.fill === "var(--color-chart-1)" ? "#3B82F6" : 
                                         data.fill === "var(--color-chart-2)" ? "#10B981" : "#F59E0B" }}
            />
            <span className="font-medium text-gray-800">{data.name}</span>
          </div>
          <div className="text-sm text-gray-600">
            ₹{data.value.toFixed(1)} Crore
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Assets Under Management</CardTitle>
        <div className="flex items-center justify-between">
          <Badge variant="outline">Today</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Enhanced Pie Chart */}
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                ₹ {totalValue.toFixed(1)} <span className="text-lg font-normal">Crore</span>
              </div>
            </div>

            <ChartContainer config={chartConfig} className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    {/* Enhanced gradients */}
                    <linearGradient id="equityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                    <linearGradient id="cashGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#34D399" />
                      <stop offset="50%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="debtGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FBBF24" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    
                    {/* Shadow filter */}
                    <filter id="dropshadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                      <feOffset dx="2" dy="4" result="offset"/>
                      <feComponentTransfer>
                        <feFuncA type="linear" slope="0.2"/>
                      </feComponentTransfer>
                      <feMerge> 
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/> 
                      </feMerge>
                    </filter>
                    
                    {/* Glow filter for hover */}
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  <Pie
                    data={chartData.map((item, index) => ({
                      ...item,
                      fill: index === 0 ? "url(#equityGradient)" : 
                            index === 1 ? "url(#cashGradient)" : 
                            "url(#debtGradient)"
                    }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={hoveredIndex !== null ? 105 : 100}
                    paddingAngle={2}
                    dataKey="value"
                    onMouseEnter={(_, index) => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    filter="url(#dropshadow)"
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === 0 ? "url(#equityGradient)" : 
                              index === 1 ? "url(#cashGradient)" : 
                              "url(#debtGradient)"}
                        stroke="#ffffff"
                        strokeWidth={hoveredIndex === index ? 3 : 1}
                        filter={hoveredIndex === index ? "url(#glow)" : "url(#dropshadow)"}
                        style={{
                          transformOrigin: 'center',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>

            {/* Legend - keeping original style but enhanced colors */}
            <div className="flex justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full shadow-sm" style={{background: "linear-gradient(135deg, #34D399, #10B981)"}}></div>
                <span className="text-sm">Cash</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full shadow-sm" style={{background: "linear-gradient(135deg, #60A5FA, #3B82F6)"}}></div>
                <span className="text-sm">Equity</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full shadow-sm" style={{background: "linear-gradient(135deg, #FBBF24, #F59E0B)"}}></div>
                <span className="text-sm">Debt</span>
              </div>
            </div>
          </div>

          {/* Top Schemes - keeping original exactly */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Equity</h3>
              <span className="text-sm text-gray-500">Nov</span>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-medium text-gray-600">Top 5 Schemes</div>
              {topSchemes.map((scheme, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm hover:text-blue-600 hover:underline cursor-pointer">
                      {scheme.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{scheme.percentage}%</div>
                    <div className="text-xs text-gray-500">₹{scheme.nav}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Fund Information Cards - keeping original exactly */}
            <div className="grid grid-cols-1 gap-3 mt-6">
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <div className="font-medium text-sm">HDFC Mid Cap</div>
                    <div className="text-xs text-gray-600">90% of your investors can benefit from HDFC Mid cap.</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <div className="font-medium text-sm">HDFC Equity Fund</div>
                    <div className="text-xs text-gray-600">
                      80% of your investors have invested in HDFC Equity Fund.
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <div className="font-medium text-sm">Capital builder</div>
                    <div className="text-xs text-gray-600">
                      20% of your investors can benefit from HDFC Capital Builder Plan.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}