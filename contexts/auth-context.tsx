"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  location?: string
  bio?: string
  favoriteGenres?: string[]
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (userData: User) => Promise<void>
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const savedUser = localStorage.getItem("clube-livro-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simple validation - in real app this would be server-side
    const users = JSON.parse(localStorage.getItem("clube-livro-users") || "[]")
    const user = users.find((u: any) => u.email === email && u.password === password)

    if (user) {
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        location: user.location,
        bio: user.bio,
        favoriteGenres: user.favoriteGenres,
      }
      setUser(userData)
      localStorage.setItem("clube-livro-user", JSON.stringify(userData))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem("clube-livro-users") || "[]")
    const existingUser = users.find((u: any) => u.email === email)

    if (existingUser) {
      setIsLoading(false)
      return false
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In real app, this would be hashed
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      location: "",
      bio: "",
      favoriteGenres: [],
    }

    users.push(newUser)
    localStorage.setItem("clube-livro-users", JSON.stringify(users))

    const userData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      avatar: newUser.avatar,
      location: newUser.location,
      bio: newUser.bio,
      favoriteGenres: newUser.favoriteGenres,
    }
    setUser(userData)
    localStorage.setItem("clube-livro-user", JSON.stringify(userData))

    setIsLoading(false)
    return true
  }

  const updateUser = async (userData: User): Promise<void> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    try {
      // Update user in users list
      const users = JSON.parse(localStorage.getItem("clube-livro-users") || "[]")
      const userIndex = users.findIndex((u: any) => u.id === userData.id)

      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...userData }
        localStorage.setItem("clube-livro-users", JSON.stringify(users))
      }

      // Update current user
      setUser(userData)
      localStorage.setItem("clube-livro-user", JSON.stringify(userData))
    } catch (error) {
      console.error("Erro ao atualizar usuário:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("clube-livro-user")
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
