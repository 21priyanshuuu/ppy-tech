"use client"

import { useEffect, useState } from "react"
import { Calendar, Clock, CheckCircle, Eye } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Since we don't have the context, we'll create a mock interface and data
interface TodoItem {
  id: string
  title: string
  description: string
  type: "birthday" | "transaction"
  status: "pending" | "wished" | "reminded"
}

interface TodosSectionProps {
  todos?: TodoItem[]
}

// Sample data for demonstration
const defaultTodos: TodoItem[] = [
  {
    id: "1",
    title: "Birthday Reminder",
    description: "John Doe's birthday is today",
    type: "birthday",
    status: "pending"
  },
  {
    id: "2",
    title: "Transaction Follow-up",
    description: "Follow up on pending SIP transaction for client ABC",
    type: "transaction",
    status: "pending"
  },
  {
    id: "3",
    title: "Birthday Reminder",
    description: "Sarah Smith's birthday is today",
    type: "birthday",
    status: "wished"
  },
  {
    id: "4",
    title: "Payment Reminder",
    description: "Reminder sent for overdue payment to client XYZ",
    type: "transaction",
    status: "reminded"
  }
]

export function TodosSection({ todos = defaultTodos }: TodosSectionProps) {
  const [stateTodos, setStateTodos] = useState(todos)
  const [hoveredTodo, setHoveredTodo] = useState<string | null>(null)

  // Initialize todos
  useEffect(() => {
    setStateTodos(todos)
  }, [todos])

  const handleWish = (id: string, name: string) => {
    setStateTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, status: "wished" as const } : todo
      )
    )
    // Mock toast success message
    console.log(`🎉 Birthday wish sent to ${name}!`)
  }

  const handleRemind = (id: string, description: string) => {
    setStateTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, status: "reminded" as const } : todo
      )
    )
    // Mock toast success message
    console.log(`✅ Reminder sent successfully!`)
  }

  const pendingCount = stateTodos.filter((todo) => todo.status === "pending").length

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-slate-50 via-white to-blue-50/30">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>To-Do's</span>
            </div>
            {pendingCount > 0 && (
              <Badge className="ml-3 bg-gradient-to-r from-red-500 to-red-600 text-white border-0 shadow-md animate-pulse">
                {pendingCount}
              </Badge>
            )}
          </CardTitle>
          <Button 
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
            size="sm"
          >
            <Eye className="w-4 h-4 mr-1" />
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 p-6">
        {stateTodos.map((todo, index) => {
          // Extract name from description for birthday wishes
          const nameMatch = todo.description.match(/^(.+?)'s birthday/)
          const name = nameMatch ? nameMatch[1] : "someone"

          return (
            <div 
              key={todo.id} 
              className={`relative border-b border-gray-100 pb-4 last:border-b-0 last:pb-0 transition-all duration-300 rounded-lg p-3 -m-3 ${
                hoveredTodo === todo.id ? 'bg-gradient-to-r from-gray-50 via-white to-blue-50/20 shadow-md transform -translate-y-0.5' : 'hover:bg-gray-25'
              }`}
              onMouseEnter={() => setHoveredTodo(todo.id)}
              onMouseLeave={() => setHoveredTodo(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Subtle glow effect */}
              <div className={`absolute inset-0 rounded-lg bg-gradient-to-r transition-opacity duration-300 ${
                todo.type === 'birthday' 
                  ? 'from-blue-500/5 to-purple-500/5' 
                  : 'from-orange-500/5 to-amber-500/5'
              } ${hoveredTodo === todo.id ? 'opacity-100' : 'opacity-0'}`}></div>
              
              <div className="relative flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="relative">
                      {todo.type === "birthday" ? (
                        <Calendar className={`w-4 h-4 text-blue-500 transition-all duration-300 drop-shadow-sm ${
                          hoveredTodo === todo.id ? 'scale-110 text-blue-400' : ''
                        }`} />
                      ) : (
                        <Clock className={`w-4 h-4 text-orange-500 transition-all duration-300 drop-shadow-sm ${
                          hoveredTodo === todo.id ? 'scale-110 text-orange-400' : ''
                        }`} />
                      )}
                      {/* Pulse ring for pending items */}
                      {todo.status === 'pending' && hoveredTodo === todo.id && (
                        <div className={`absolute inset-0 w-4 h-4 border-2 rounded-full animate-ping ${
                          todo.type === 'birthday' ? 'border-blue-400' : 'border-orange-400'
                        }`}></div>
                      )}
                    </div>
                    
                    <span className="font-medium text-sm">{todo.title}</span>
                    
                    {todo.status !== "pending" && (
                      <div className="relative">
                        <CheckCircle className="w-4 h-4 text-green-500 drop-shadow-sm" />
                        <div className="absolute inset-0 w-4 h-4 border-2 border-green-300 rounded-full animate-ping opacity-30"></div>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 ml-6 transition-colors duration-300">
                    {todo.description}
                  </p>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  {todo.type === "birthday" && todo.status === "pending" && (
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                      onClick={() => handleWish(todo.id, name)}
                    >
                      🎉 Wish
                    </Button>
                  )}
                  
                  {todo.type === "transaction" && todo.status === "pending" && (
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                      onClick={() => handleRemind(todo.id, todo.description)}
                    >
                      📨 Remind
                    </Button>
                  )}
                  
                  {todo.status === "wished" && (
                    <Badge className="bg-gradient-to-r from-green-100 to-emerald-50 text-green-800 border-green-200 shadow-sm">
                      ✨ Wished
                    </Badge>
                  )}
                  
                  {todo.status === "reminded" && (
                    <Badge className="bg-gradient-to-r from-blue-100 to-indigo-50 text-blue-800 border-blue-200 shadow-sm">
                      📧 Reminded
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          )
        })}

        {stateTodos.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="relative inline-block mb-4">
              <CheckCircle className="w-12 h-12 mx-auto text-gray-300" />
              <div className="absolute inset-0 w-12 h-12 border-4 border-green-200 rounded-full animate-ping opacity-20"></div>
            </div>
            <p className="text-lg font-medium mb-2">All caught up!</p>
            <p className="text-sm">No pending tasks at the moment.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}