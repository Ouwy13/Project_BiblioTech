"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth-context"

export type UserRole = "user" | "moderator" | "admin"

export interface Report {
  id: string
  reporterId: string
  reporterName: string
  targetType: "user" | "book" | "message"
  targetId: string
  targetName: string
  category: "inappropriate_content" | "spam" | "harassment" | "fake_profile" | "other"
  description: string
  status: "pending" | "reviewed" | "resolved" | "dismissed"
  createdAt: Date
  reviewedBy?: string
  reviewedAt?: Date
  resolution?: string
}

export interface UserAction {
  id: string
  userId: string
  userName: string
  action: "warning" | "suspension" | "ban" | "unban"
  reason: string
  duration?: number // days for suspension
  performedBy: string
  performedAt: Date
  expiresAt?: Date
}

interface AdminContextType {
  userRole: UserRole
  reports: Report[]
  userActions: UserAction[]
  createReport: (report: Omit<Report, "id" | "createdAt" | "status">) => void
  reviewReport: (reportId: string, status: "resolved" | "dismissed", resolution: string) => void
  performUserAction: (action: Omit<UserAction, "id" | "performedAt">) => void
  getUserRole: (userId: string) => UserRole
  setUserRole: (userId: string, role: UserRole) => void
  isUserSuspended: (userId: string) => boolean
  isUserBanned: (userId: string) => boolean
  canPerformAction: (action: string) => boolean
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [userRole, setUserRoleState] = useState<UserRole>("user")
  const [reports, setReports] = useState<Report[]>([])
  const [userActions, setUserActions] = useState<UserAction[]>([])

  useEffect(() => {
    if (user) {
      // Load user role from localStorage
      const roles = JSON.parse(localStorage.getItem("clube-livro-user-roles") || "{}")
      setUserRoleState(roles[user.id] || "user")

      // Load reports and actions
      const savedReports = JSON.parse(localStorage.getItem("clube-livro-reports") || "[]")
      setReports(savedReports.map((r: any) => ({ ...r, createdAt: new Date(r.createdAt) })))

      const savedActions = JSON.parse(localStorage.getItem("clube-livro-user-actions") || "[]")
      setUserActions(
        savedActions.map((a: any) => ({
          ...a,
          performedAt: new Date(a.performedAt),
          expiresAt: a.expiresAt ? new Date(a.expiresAt) : undefined,
        })),
      )
    }
  }, [user])

  const createReport = (reportData: Omit<Report, "id" | "createdAt" | "status">) => {
    const newReport: Report = {
      ...reportData,
      id: Date.now().toString(),
      createdAt: new Date(),
      status: "pending",
    }

    const updatedReports = [...reports, newReport]
    setReports(updatedReports)
    localStorage.setItem("clube-livro-reports", JSON.stringify(updatedReports))
  }

  const reviewReport = (reportId: string, status: "resolved" | "dismissed", resolution: string) => {
    if (!user || !canPerformAction("review_reports")) return

    const updatedReports = reports.map((report) =>
      report.id === reportId
        ? {
            ...report,
            status,
            resolution,
            reviewedBy: user.id,
            reviewedAt: new Date(),
          }
        : report,
    )

    setReports(updatedReports)
    localStorage.setItem("clube-livro-reports", JSON.stringify(updatedReports))
  }

  const performUserAction = (actionData: Omit<UserAction, "id" | "performedAt">) => {
    if (!user || !canPerformAction("moderate_users")) return

    const newAction: UserAction = {
      ...actionData,
      id: Date.now().toString(),
      performedAt: new Date(),
      expiresAt: actionData.duration ? new Date(Date.now() + actionData.duration * 24 * 60 * 60 * 1000) : undefined,
    }

    const updatedActions = [...userActions, newAction]
    setUserActions(updatedActions)
    localStorage.setItem("clube-livro-user-actions", JSON.stringify(updatedActions))
  }

  const getUserRole = (userId: string): UserRole => {
    const roles = JSON.parse(localStorage.getItem("clube-livro-user-roles") || "{}")
    return roles[userId] || "user"
  }

  const setUserRole = (userId: string, role: UserRole) => {
    if (!user || userRole !== "admin") return

    const roles = JSON.parse(localStorage.getItem("clube-livro-user-roles") || "{}")
    roles[userId] = role
    localStorage.setItem("clube-livro-user-roles", JSON.stringify(roles))

    if (userId === user.id) {
      setUserRoleState(role)
    }
  }

  const isUserSuspended = (userId: string): boolean => {
    const suspensions = userActions.filter(
      (action) =>
        action.userId === userId && action.action === "suspension" && action.expiresAt && action.expiresAt > new Date(),
    )
    return suspensions.length > 0
  }

  const isUserBanned = (userId: string): boolean => {
    const bans = userActions.filter((action) => action.userId === userId && action.action === "ban")
    const unbans = userActions.filter((action) => action.userId === userId && action.action === "unban")
    return bans.length > unbans.length
  }

  const canPerformAction = (action: string): boolean => {
    switch (action) {
      case "create_reports":
        return true // All users can create reports
      case "review_reports":
      case "moderate_users":
        return userRole === "moderator" || userRole === "admin"
      case "manage_roles":
      case "system_settings":
        return userRole === "admin"
      default:
        return false
    }
  }

  return (
    <AdminContext.Provider
      value={{
        userRole,
        reports,
        userActions,
        createReport,
        reviewReport,
        performUserAction,
        getUserRole,
        setUserRole,
        isUserSuspended,
        isUserBanned,
        canPerformAction,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
