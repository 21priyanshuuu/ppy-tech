"use client"

import type React from "react"

import { createContext, useContext, useReducer, type ReactNode } from "react"
import type { TodoItem } from "@/types/dashboard"

interface DashboardState {
  todos: TodoItem[]
  filters: {
    scheme?: string
    status?: string
  }
  theme: "light" | "dark"
}

type DashboardAction =
  | { type: "UPDATE_TODO"; payload: { id: string; status: "wished" | "reminded" } }
  | { type: "SET_TODOS"; payload: TodoItem[] }
  | { type: "SET_FILTER"; payload: { key: string; value: string } }
  | { type: "TOGGLE_THEME" }
  | { type: "SET_THEME"; payload: "light" | "dark" }

const initialState: DashboardState = {
  todos: [],
  filters: {},
  theme: "light",
}

function dashboardReducer(state: DashboardState, action: DashboardAction): DashboardState {
  switch (action.type) {
    case "UPDATE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id ? { ...todo, status: action.payload.status } : todo,
        ),
      }
    case "SET_TODOS":
      return {
        ...state,
        todos: action.payload,
      }
    case "SET_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.key]: action.payload.value,
        },
      }
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      }
    case "SET_THEME":
      return {
        ...state,
        theme: action.payload,
      }
    default:
      return state
  }
}

const DashboardContext = createContext<{
  state: DashboardState
  dispatch: React.Dispatch<DashboardAction>
} | null>(null)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState)

  return <DashboardContext.Provider value={{ state, dispatch }}>{children}</DashboardContext.Provider>
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider")
  }
  return context
}
