"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth-context"

export type NotificationType =
  | "trade_request"
  | "trade_accepted"
  | "trade_completed"
  | "new_message"
  | "book_liked"
  | "achievement"
  | "system"

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  createdAt: Date
  data?: any // Additional data for the notification
}

interface NotificationsContextType {
  notifications: Notification[]
  unreadCount: number
  addNotification: (type: NotificationType, title: string, message: string, data?: any) => void
  markAsRead: (notificationId: string) => void
  markAllAsRead: () => void
  deleteNotification: (notificationId: string) => void
  clearAll: () => void
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined)

export function NotificationsProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const { user } = useAuth()

  // Load notifications from localStorage on mount
  useEffect(() => {
    if (user) {
      const savedNotifications = localStorage.getItem(`clube-livro-notifications-${user.id}`)
      if (savedNotifications) {
        const parsedNotifications = JSON.parse(savedNotifications).map((notification: any) => ({
          ...notification,
          createdAt: new Date(notification.createdAt),
        }))
        setNotifications(parsedNotifications)
      }
    }
  }, [user])

  // Save notifications to localStorage whenever notifications change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`clube-livro-notifications-${user.id}`, JSON.stringify(notifications))
    }
  }, [notifications, user])

  const unreadCount = notifications.filter((n) => !n.read).length

  const addNotification = (type: NotificationType, title: string, message: string, data?: any) => {
    if (!user) return

    const newNotification: Notification = {
      id: Date.now().toString(),
      userId: user.id,
      type,
      title,
      message,
      read: false,
      createdAt: new Date(),
      data,
    }

    setNotifications((prev) => [newNotification, ...prev])
  }

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === notificationId ? { ...notification, read: true } : notification)),
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })))
  }

  const deleteNotification = (notificationId: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== notificationId))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAll,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationsContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationsProvider")
  }
  return context
}
