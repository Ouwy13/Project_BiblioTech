"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

export interface Book {
  id: string
  title: string
  author: string
  genre: string
  condition: "novo" | "seminovo" | "usado"
  description: string
  image: string
  ownerId: string
  ownerName: string
  ownerAvatar: string
  location: string
  available: boolean
  createdAt: string
}

interface BooksContextType {
  books: Book[]
  addBook: (book: Omit<Book, "id" | "createdAt">) => void
  searchBooks: (query: string) => Book[]
  filterByGenre: (genre: string) => Book[]
  getBookById: (id: string) => Book | undefined
  getUserBooks: (userId: string) => Book[]
}

const BooksContext = createContext<BooksContextType | undefined>(undefined)

// Mock data for demonstration
const mockBooks: Book[] = [
  {
    id: "1",
    title: "Dom Casmurro",
    author: "Machado de Assis",
    genre: "Literatura Brasileira",
    condition: "seminovo",
    description: "Clássico da literatura brasileira que narra a história de Bentinho e sua obsessão por Capitu.",
    image: "/dom-casmurro-book-cover.png",
    ownerId: "user1",
    ownerName: "Maria Silva",
    ownerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    location: "São Paulo, SP",
    available: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    genre: "Infantil",
    condition: "novo",
    description: "Uma história tocante sobre amizade, amor e a natureza humana vista através dos olhos de uma criança.",
    image: "/o-pequeno-pr-ncipe-book-cover.png",
    ownerId: "user2",
    ownerName: "João Santos",
    ownerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=João",
    location: "Rio de Janeiro, RJ",
    available: true,
    createdAt: "2024-01-20",
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    genre: "Ficção Científica",
    condition: "usado",
    description: "Distopia clássica sobre vigilância, controle totalitário e a luta pela liberdade individual.",
    image: "/1984-book-cover.png",
    ownerId: "user3",
    ownerName: "Ana Costa",
    ownerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    location: "Belo Horizonte, MG",
    available: true,
    createdAt: "2024-01-25",
  },
  {
    id: "4",
    title: "Cem Anos de Solidão",
    author: "Gabriel García Márquez",
    genre: "Realismo Mágico",
    condition: "seminovo",
    description: "Obra-prima do realismo mágico que conta a saga da família Buendía em Macondo.",
    image: "/cem-anos-de-solid-o-book-cover.png",
    ownerId: "user4",
    ownerName: "Carlos Oliveira",
    ownerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    location: "Porto Alegre, RS",
    available: true,
    createdAt: "2024-02-01",
  },
  {
    id: "5",
    title: "A Revolução dos Bichos",
    author: "George Orwell",
    genre: "Fábula",
    condition: "novo",
    description: "Alegoria política sobre revolução e poder, contada através da história de animais em uma fazenda.",
    image: "/a-revolu--o-dos-bichos-book-cover.png",
    ownerId: "user5",
    ownerName: "Lucia Ferreira",
    ownerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucia",
    location: "Salvador, BA",
    available: true,
    createdAt: "2024-02-05",
  },
  {
    id: "6",
    title: "O Cortiço",
    author: "Aluísio Azevedo",
    genre: "Literatura Brasileira",
    condition: "usado",
    description: "Romance naturalista que retrata a vida em um cortiço no Rio de Janeiro do século XIX.",
    image: "/o-corti-o-book-cover.png",
    ownerId: "user6",
    ownerName: "Pedro Lima",
    ownerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
    location: "Recife, PE",
    available: true,
    createdAt: "2024-02-10",
  },
]

export function BooksProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>([])

  useEffect(() => {
    // Load books from localStorage or use mock data
    const savedBooks = localStorage.getItem("clube-livro-books")
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks))
    } else {
      setBooks(mockBooks)
      localStorage.setItem("clube-livro-books", JSON.stringify(mockBooks))
    }
  }, [])

  const addBook = (bookData: Omit<Book, "id" | "createdAt">) => {
    const newBook: Book = {
      ...bookData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split("T")[0],
    }

    const updatedBooks = [...books, newBook]
    setBooks(updatedBooks)
    localStorage.setItem("clube-livro-books", JSON.stringify(updatedBooks))
  }

  const searchBooks = (query: string): Book[] => {
    if (!query.trim()) return books

    const lowercaseQuery = query.toLowerCase()
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(lowercaseQuery) ||
        book.author.toLowerCase().includes(lowercaseQuery) ||
        book.genre.toLowerCase().includes(lowercaseQuery),
    )
  }

  const filterByGenre = (genre: string): Book[] => {
    if (genre === "todos") return books
    return books.filter((book) => book.genre === genre)
  }

  const getBookById = (id: string): Book | undefined => {
    return books.find((book) => book.id === id)
  }

  const getUserBooks = (userId: string): Book[] => {
    return books.filter((book) => book.ownerId === userId)
  }

  return (
    <BooksContext.Provider
      value={{
        books,
        addBook,
        searchBooks,
        filterByGenre,
        getBookById,
        getUserBooks,
      }}
    >
      {children}
    </BooksContext.Provider>
  )
}

export function useBooks() {
  const context = useContext(BooksContext)
  if (context === undefined) {
    throw new Error("useBooks must be used within a BooksProvider")
  }
  return context
}
