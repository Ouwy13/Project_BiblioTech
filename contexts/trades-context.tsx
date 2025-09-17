"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth-context"
import { useGamification } from "./gamification-context"

export type TradeStatus = "pending" | "accepted" | "in_progress" | "completed" | "cancelled" | "rejected"

export interface Trade {
  id: string
  requesterId: string
  requesterName: string
  requesterAvatar: string
  ownerId: string
  ownerName: string
  ownerAvatar: string
  bookId: string
  bookTitle: string
  bookAuthor: string
  bookCover: string
  requestedBookId?: string
  requestedBookTitle?: string
  requestedBookAuthor?: string
  requestedBookCover?: string
  status: TradeStatus
  message: string
  createdAt: Date
  updatedAt: Date
  meetingLocation?: string
  meetingDate?: Date
  rating?: {
    requesterRating?: number
    ownerRating?: number
    requesterComment?: string
    ownerComment?: string
  }
}

interface TradesContextType {
  trades: Trade[]
  myTrades: Trade[]
  requestTrade: (bookId: string, message: string, requestedBookId?: string) => void
  acceptTrade: (tradeId: string, meetingLocation?: string, meetingDate?: Date) => void
  rejectTrade: (tradeId: string, reason?: string) => void
  completeTrade: (tradeId: string) => void
  cancelTrade: (tradeId: string) => void
  rateTrade: (tradeId: string, rating: number, comment?: string) => void
  getTradesByStatus: (status: TradeStatus) => Trade[]
  getTradesForBook: (bookId: string) => Trade[]
}

const TradesContext = createContext<TradesContextType | undefined>(undefined)

export function TradesProvider({ children }: { children: React.ReactNode }) {
  const [trades, setTrades] = useState<Trade[]>([])
  const { user } = useAuth()
  const { addPoints, unlockAchievement } = useGamification()

  // Load trades from localStorage on mount
  useEffect(() => {
    const savedTrades = localStorage.getItem("clube-livro-trades")
    if (savedTrades) {
      const parsedTrades = JSON.parse(savedTrades).map((trade: any) => ({
        ...trade,
        createdAt: new Date(trade.createdAt),
        updatedAt: new Date(trade.updatedAt),
        meetingDate: trade.meetingDate ? new Date(trade.meetingDate) : undefined,
      }))
      setTrades(parsedTrades)
    }
  }, [])

  // Save trades to localStorage whenever trades change
  useEffect(() => {
    localStorage.setItem("clube-livro-trades", JSON.stringify(trades))
  }, [trades])

  const myTrades = trades.filter((trade) => trade.requesterId === user?.id || trade.ownerId === user?.id)

  const requestTrade = (bookId: string, message: string, requestedBookId?: string) => {
    if (!user) return

    // Get book details from localStorage
    const savedBooks = localStorage.getItem("clube-livro-books")
    const books = savedBooks ? JSON.parse(savedBooks) : []
    const book = books.find((b: any) => b.id === bookId)
    const requestedBook = requestedBookId ? books.find((b: any) => b.id === requestedBookId) : undefined

    if (!book) return

    const newTrade: Trade = {
      id: Date.now().toString(),
      requesterId: user.id,
      requesterName: user.name,
      requesterAvatar: user.avatar,
      ownerId: book.ownerId,
      ownerName: book.ownerName,
      ownerAvatar: book.ownerAvatar,
      bookId: book.id,
      bookTitle: book.title,
      bookAuthor: book.author,
      bookCover: book.cover,
      requestedBookId: requestedBook?.id,
      requestedBookTitle: requestedBook?.title,
      requestedBookAuthor: requestedBook?.author,
      requestedBookCover: requestedBook?.cover,
      status: "pending",
      message,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setTrades((prev) => [...prev, newTrade])
    addPoints(5) // Points for requesting a trade
  }

  const acceptTrade = (tradeId: string, meetingLocation?: string, meetingDate?: Date) => {
    setTrades((prev) =>
      prev.map((trade) =>
        trade.id === tradeId
          ? {
              ...trade,
              status: "accepted" as TradeStatus,
              updatedAt: new Date(),
              meetingLocation,
              meetingDate,
            }
          : trade,
      ),
    )
    addPoints(10) // Points for accepting a trade
  }

  const rejectTrade = (tradeId: string, reason?: string) => {
    setTrades((prev) =>
      prev.map((trade) =>
        trade.id === tradeId
          ? {
              ...trade,
              status: "rejected" as TradeStatus,
              updatedAt: new Date(),
              message: reason || trade.message,
            }
          : trade,
      ),
    )
  }

  const completeTrade = (tradeId: string) => {
    setTrades((prev) =>
      prev.map((trade) =>
        trade.id === tradeId
          ? {
              ...trade,
              status: "completed" as TradeStatus,
              updatedAt: new Date(),
            }
          : trade,
      ),
    )
    addPoints(25) // Points for completing a trade
    unlockAchievement("first_trade")

    // Check for multiple trades achievement
    const completedTrades = trades.filter((t) => t.status === "completed").length + 1
    if (completedTrades >= 5) {
      unlockAchievement("trade_master")
    }
  }

  const cancelTrade = (tradeId: string) => {
    setTrades((prev) =>
      prev.map((trade) =>
        trade.id === tradeId
          ? {
              ...trade,
              status: "cancelled" as TradeStatus,
              updatedAt: new Date(),
            }
          : trade,
      ),
    )
  }

  const rateTrade = (tradeId: string, rating: number, comment?: string) => {
    if (!user) return

    setTrades((prev) =>
      prev.map((trade) => {
        if (trade.id === tradeId) {
          const isRequester = trade.requesterId === user.id
          return {
            ...trade,
            rating: {
              ...trade.rating,
              [isRequester ? "requesterRating" : "ownerRating"]: rating,
              [isRequester ? "requesterComment" : "ownerComment"]: comment,
            },
            updatedAt: new Date(),
          }
        }
        return trade
      }),
    )
    addPoints(5) // Points for rating a trade
  }

  const getTradesByStatus = (status: TradeStatus) => {
    return myTrades.filter((trade) => trade.status === status)
  }

  const getTradesForBook = (bookId: string) => {
    return trades.filter((trade) => trade.bookId === bookId)
  }

  return (
    <TradesContext.Provider
      value={{
        trades,
        myTrades,
        requestTrade,
        acceptTrade,
        rejectTrade,
        completeTrade,
        cancelTrade,
        rateTrade,
        getTradesByStatus,
        getTradesForBook,
      }}
    >
      {children}
    </TradesContext.Provider>
  )
}

export function useTrades() {
  const context = useContext(TradesContext)
  if (context === undefined) {
    throw new Error("useTrades must be used within a TradesProvider")
  }
  return context
}
