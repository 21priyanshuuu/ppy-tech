"use client"

import { useState } from "react"
import { Search, Filter, MoreHorizontal, Phone, Mail, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Investor } from "@/types/dashboard"

interface InvestorsTableProps {
  investors: Investor[]
}

export function InvestorsTable({ investors }: InvestorsTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "dormant">("all")

  const filteredInvestors = investors.filter((investor) => {
    const matchesSearch =
      investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      investor.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || investor.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <Card className="dark:bg-gray-800 dark:border-gray-700">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="dark:text-white">Investors List</CardTitle>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search investors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64 dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="dark:border-gray-600 bg-transparent">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>All Investors</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("active")}>Active Only</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("dormant")}>Dormant Only</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border dark:border-gray-700 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="dark:border-gray-700">
                <TableHead className="dark:text-gray-300">Investor</TableHead>
                <TableHead className="dark:text-gray-300 hidden sm:table-cell">Contact</TableHead>
                <TableHead className="dark:text-gray-300">Investment</TableHead>
                <TableHead className="dark:text-gray-300 hidden md:table-cell">Schemes</TableHead>
                <TableHead className="dark:text-gray-300">Status</TableHead>
                <TableHead className="dark:text-gray-300 hidden lg:table-cell">Join Date</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvestors.map((investor) => (
                <TableRow key={investor.id} className="dark:border-gray-700">
                  <TableCell>
                    <div>
                      <div className="font-medium dark:text-white">{investor.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">ID: {investor.id}</div>
                      <div className="sm:hidden mt-1 space-y-1">
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <Mail className="w-3 h-3 mr-1" />
                          {investor.email}
                        </div>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <Phone className="w-3 h-3 mr-1" />
                          {investor.phone}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm dark:text-gray-300">
                        <Mail className="w-3 h-3 mr-1 text-gray-400" />
                        {investor.email}
                      </div>
                      <div className="flex items-center text-sm dark:text-gray-300">
                        <Phone className="w-3 h-3 mr-1 text-gray-400" />
                        {investor.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium dark:text-white">{formatCurrency(investor.totalInvestment)}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="space-y-1">
                      {investor.schemes.slice(0, 2).map((scheme) => (
                        <Badge key={scheme} variant="secondary" className="text-xs">
                          {scheme}
                        </Badge>
                      ))}
                      {investor.schemes.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{investor.schemes.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={investor.status === "active" ? "default" : "secondary"}
                      className={
                        investor.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                      }
                    >
                      {investor.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <div className="flex items-center text-sm dark:text-gray-300">
                      <Calendar className="w-3 h-3 mr-1 text-gray-400" />
                      {formatDate(investor.joinDate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Investor</DropdownMenuItem>
                        <DropdownMenuItem>View Transactions</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Deactivate</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredInvestors.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <div className="text-lg font-medium mb-2">No investors found</div>
            <div className="text-sm">Try adjusting your search or filter criteria</div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
