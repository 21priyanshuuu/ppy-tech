"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useState } from "react"

interface LeadChannel {
  name: string
  percentage: number
  count: number
}

interface LeadsOverviewProps {
  totalInvestors?: number
  activeInvestors?: number
  dormantInvestors?: number
  channels?: LeadChannel[]
  prospectComposition?: {
    sip: number
    due: number
    expired: number
    ceased: number
    lumpsum: number
    fundsRolledOver: number
  }
}

const chartConfig = {
  email: {
    label: "Email",
    color: "hsl(var(--chart-1))",
  },
  social: {
    label: "Social Media",
    color: "hsl(var(--chart-2))",
  },
  whatsapp: {
    label: "WhatsApp",
    color: "hsl(var(--chart-3))",
  },
}

// Sample data for demonstration
const defaultProps = {
  totalInvestors: 2847,
  activeInvestors: 2156,
  dormantInvestors: 691,
  channels: [
    { name: "Email", percentage: 45, count: 1281 },
    { name: "Social Media", percentage: 35, count: 996 },
    { name: "WhatsApp", percentage: 20, count: 570 }
  ],
  prospectComposition: {
    sip: 245,
    due: 89,
    expired: 34,
    ceased: 12,
    lumpsum: 167,
    fundsRolledOver: 78
  }
}

// Mock line chart data
const lineChartData = [
  { month: "Jan", value: 4000 },
  { month: "Feb", value: 3000 },
  { month: "Mar", value: 2000 },
  { month: "Apr", value: 2780 },
  { month: "May", value: 1890 },
  { month: "Jun", value: 2390 },
]

export function LeadsOverview(props: LeadsOverviewProps) {
  const {
    totalInvestors,
    activeInvestors,
    dormantInvestors,
    channels,
    prospectComposition,
  } = { ...defaultProps, ...props }
  
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const channelData = channels.map((channel, index) => ({
    name: channel.name,
    value: channel.percentage,
    count: channel.count,
    fill: `var(--color-chart-${index + 1})`,
  }))

  const CustomPieTooltip = ({ active, payload }: any) => {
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
            {data.value}% ({data.count} leads)
          </div>
        </div>
      )
    }
    return null
  }

  const CustomLineTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm border border-gray-200/50 rounded-lg p-3 shadow-xl">
          <div className="font-medium text-gray-800">{label}</div>
          <div className="text-sm text-blue-600">
            {payload[0].value} prospects
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Leads Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Enhanced Channels Pie Chart */}
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-sm font-medium text-gray-600 mb-2">Channels</div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold">{totalInvestors}</div>
                  <div className="text-xs text-gray-500">Total Investors</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-600">{activeInvestors}</div>
                  <div className="text-xs text-gray-500">Active</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-600">{dormantInvestors}</div>
                  <div className="text-xs text-gray-500">Dormant</div>
                </div>
              </div>
            </div>

            <ChartContainer config={chartConfig} className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    {/* Enhanced gradients for channels */}
                    <linearGradient id="emailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                    <linearGradient id="socialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#34D399" />
                      <stop offset="50%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="whatsappGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
                    data={channelData.map((item, index) => ({
                      ...item,
                      fill: index === 0 ? "url(#emailGradient)" : 
                            index === 1 ? "url(#socialGradient)" : 
                            "url(#whatsappGradient)"
                    }))}
                    cx="50%" 
                    cy="50%" 
                    outerRadius={hoveredIndex !== null ? 65 : 60} 
                    paddingAngle={2} 
                    dataKey="value"
                    onMouseEnter={(_, index) => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    filter="url(#dropshadow)"
                  >
                    {channelData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === 0 ? "url(#emailGradient)" : 
                              index === 1 ? "url(#socialGradient)" : 
                              "url(#whatsappGradient)"}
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
                  <ChartTooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>

            {/* Enhanced Channel Legend */}
            <div className="space-y-1">
              {channels.map((channel, index) => (
                <div key={channel.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full shadow-sm" 
                      style={{
                        background: index === 0 ? "linear-gradient(135deg, #60A5FA, #3B82F6)" : 
                                   index === 1 ? "linear-gradient(135deg, #34D399, #10B981)" : 
                                   "linear-gradient(135deg, #FBBF24, #F59E0B)"
                      }}
                    ></div>
                    <span>{channel.name}</span>
                  </div>
                  <span className="font-medium">{channel.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Prospect Composition & Line Chart */}
          <div className="space-y-4">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-3">Prospect Composition</div>
              <ChartContainer config={{}} className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineChartData}>
                    <defs>
                      <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                      </linearGradient>
                      <filter id="lineShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3B82F6" floodOpacity="0.3"/>
                      </filter>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.6} />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: '#6B7280' }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: '#6B7280' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      dot={{ 
                        fill: "#3B82F6", 
                        strokeWidth: 2, 
                        stroke: "#ffffff",
                        r: 4,
                        filter: "url(#lineShadow)"
                      }}
                      activeDot={{ 
                        r: 6, 
                        fill: "#1D4ED8",
                        stroke: "#ffffff",
                        strokeWidth: 2,
                        filter: "url(#lineShadow)"
                      }}
                      filter="url(#lineShadow)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>

            {/* Prospect Stats - keeping original exactly */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">SIP</span>
                <span className="font-medium">{prospectComposition.sip}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">DUE</span>
                <span className="font-medium">{prospectComposition.due}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">EXPIRED</span>
                <span className="font-medium">{prospectComposition.expired}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">CEASED</span>
                <span className="font-medium">{prospectComposition.ceased}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">LUMPSUM</span>
                <span className="font-medium">{prospectComposition.lumpsum}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">FUNDS ROLLED OVER</span>
                <span className="font-medium">{prospectComposition.fundsRolledOver}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}