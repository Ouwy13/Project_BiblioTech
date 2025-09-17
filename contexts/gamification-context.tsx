"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./auth-context"

export interface UserScore {
  userId: string
  totalScore: number
  booksTraded: number
  booksRead: number
  likesGiven: number
  likesReceived: number
  level: number
  achievements: Achievement[]
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt: string
  points: number
}

export interface BookLike {
  bookId: string
  userId: string
  likedAt: string
}

interface GamificationContextType {
  userScore: UserScore | null
  bookLikes: BookLike[]
  likeBook: (bookId: string) => void
  unlikeBook: (bookId: string) => void
  isBookLiked: (bookId: string) => boolean
  getBookLikesCount: (bookId: string) => number
  addBookRead: () => void
  addBookTraded: () => void
  getLeaderboard: () => UserScore[]
  checkAchievements: () => void
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined)

const achievements: Omit<Achievement, "unlockedAt">[] = [
  { id: "first-book", title: "Primeiro Livro", description: "Adicionou seu primeiro livro", icon: "📚", points: 10 },
  { id: "first-trade", title: "Primeira Troca", description: "Realizou sua primeira troca", icon: "🔄", points: 25 },
  { id: "bookworm", title: "Ratão de Biblioteca", description: "Leu 10 livros", icon: "🐛", points: 100 },
  { id: "social-reader", title: "Leitor Social", description: "Deu 50 likes", icon: "❤️", points: 50 },
  { id: "popular", title: "Popular", description: "Recebeu 100 likes", icon: "⭐", points: 150 },
  { id: "trader", title: "Comerciante", description: "Realizou 25 trocas", icon: "💼", points: 200 },
  { id: "master-reader", title: "Mestre Leitor", description: "Leu 50 livros", icon: "🎓", points: 300 },
]

export function GamificationProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [userScore, setUserScore] = useState<UserScore | null>(null)
  const [bookLikes, setBookLikes] = useState<BookLike[]>([])

  useEffect(() => {
    if (user) {
      // Load user score
      const savedScores = JSON.parse(localStorage.getItem("clube-livro-scores") || "[]")
      let currentUserScore = savedScores.find((s: UserScore) => s.userId === user.id)

      if (!currentUserScore) {
        currentUserScore = {
          userId: user.id,
          totalScore: 0,
          booksTraded: 0,
          booksRead: 0,
          likesGiven: 0,
          likesReceived: 0,
          level: 1,
          achievements: [],
        }
        savedScores.push(currentUserScore)
        localStorage.setItem("clube-livro-scores", JSON.stringify(savedScores))
      }

      setUserScore(currentUserScore)

      // Load book likes
      const savedLikes = JSON.parse(localStorage.getItem("clube-livro-likes") || "[]")
      setBookLikes(savedLikes)
    }
  }, [user])

  const updateUserScore = (updates: Partial<UserScore>) => {
    if (!user || !userScore) return

    const newScore = { ...userScore, ...updates }
    newScore.totalScore =
      newScore.booksTraded * 25 + newScore.booksRead * 15 + newScore.likesGiven * 2 + newScore.likesReceived * 5
    newScore.level = Math.floor(newScore.totalScore / 100) + 1

    setUserScore(newScore)

    const savedScores = JSON.parse(localStorage.getItem("clube-livro-scores") || "[]")
    const updatedScores = savedScores.map((s: UserScore) => (s.userId === user.id ? newScore : s))
    localStorage.setItem("clube-livro-scores", JSON.stringify(updatedScores))
  }

  const likeBook = (bookId: string) => {
    if (!user) return

    const newLike: BookLike = {
      bookId,
      userId: user.id,
      likedAt: new Date().toISOString(),
    }

    const updatedLikes = [...bookLikes, newLike]
    setBookLikes(updatedLikes)
    localStorage.setItem("clube-livro-likes", JSON.stringify(updatedLikes))

    // Update user score
    if (userScore) {
      updateUserScore({ likesGiven: userScore.likesGiven + 1 })
    }

    // Update book owner's score
    updateBookOwnerLikes(bookId, 1)
  }

  const unlikeBook = (bookId: string) => {
    if (!user) return

    const updatedLikes = bookLikes.filter((like) => !(like.bookId === bookId && like.userId === user.id))
    setBookLikes(updatedLikes)
    localStorage.setItem("clube-livro-likes", JSON.stringify(updatedLikes))

    // Update user score
    if (userScore) {
      updateUserScore({ likesGiven: Math.max(0, userScore.likesGiven - 1) })
    }

    // Update book owner's score
    updateBookOwnerLikes(bookId, -1)
  }

  const updateBookOwnerLikes = (bookId: string, change: number) => {
    const books = JSON.parse(localStorage.getItem("clube-livro-books") || "[]")
    const book = books.find((b: any) => b.id === bookId)
    if (!book) return

    const savedScores = JSON.parse(localStorage.getItem("clube-livro-scores") || "[]")
    const ownerScore = savedScores.find((s: UserScore) => s.userId === book.ownerId)
    if (ownerScore) {
      ownerScore.likesReceived = Math.max(0, ownerScore.likesReceived + change)
      ownerScore.totalScore =
        ownerScore.booksTraded * 25 +
        ownerScore.booksRead * 15 +
        ownerScore.likesGiven * 2 +
        ownerScore.likesReceived * 5
      ownerScore.level = Math.floor(ownerScore.totalScore / 100) + 1
      localStorage.setItem("clube-livro-scores", JSON.stringify(savedScores))
    }
  }

  const isBookLiked = (bookId: string): boolean => {
    if (!user) return false
    return bookLikes.some((like) => like.bookId === bookId && like.userId === user.id)
  }

  const getBookLikesCount = (bookId: string): number => {
    return bookLikes.filter((like) => like.bookId === bookId).length
  }

  const addBookRead = () => {
    if (!userScore) return
    updateUserScore({ booksRead: userScore.booksRead + 1 })
    checkAchievements()
  }

  const addBookTraded = () => {
    if (!userScore) return
    updateUserScore({ booksTraded: userScore.booksTraded + 1 })
    checkAchievements()
  }

  const getLeaderboard = (): UserScore[] => {
    const savedScores = JSON.parse(localStorage.getItem("clube-livro-scores") || "[]")
    return savedScores.sort((a: UserScore, b: UserScore) => b.totalScore - a.totalScore).slice(0, 10)
  }

  const checkAchievements = () => {
    if (!userScore) return

    const newAchievements: Achievement[] = []

    achievements.forEach((achievement) => {
      const alreadyUnlocked = userScore.achievements.some((a) => a.id === achievement.id)
      if (alreadyUnlocked) return

      let shouldUnlock = false

      switch (achievement.id) {
        case "first-trade":
          shouldUnlock = userScore.booksTraded >= 1
          break
        case "bookworm":
          shouldUnlock = userScore.booksRead >= 10
          break
        case "social-reader":
          shouldUnlock = userScore.likesGiven >= 50
          break
        case "popular":
          shouldUnlock = userScore.likesReceived >= 100
          break
        case "trader":
          shouldUnlock = userScore.booksTraded >= 25
          break
        case "master-reader":
          shouldUnlock = userScore.booksRead >= 50
          break
      }

      if (shouldUnlock) {
        newAchievements.push({
          ...achievement,
          unlockedAt: new Date().toISOString(),
        })
      }
    })

    if (newAchievements.length > 0) {
      const updatedAchievements = [...userScore.achievements, ...newAchievements]
      updateUserScore({ achievements: updatedAchievements })
    }
  }

  return (
    <GamificationContext.Provider
      value={{
        userScore,
        bookLikes,
        likeBook,
        unlikeBook,
        isBookLiked,
        getBookLikesCount,
        addBookRead,
        addBookTraded,
        getLeaderboard,
        checkAchievements,
      }}
    >
      {children}
    </GamificationContext.Provider>
  )
}

export function useGamification() {
  const context = useContext(GamificationContext)
  if (context === undefined) {
    throw new Error("useGamification must be used within a GamificationProvider")
  }
  return context
}
