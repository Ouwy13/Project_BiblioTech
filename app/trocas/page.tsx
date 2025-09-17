"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookCard } from "@/components/book-card"
import { BookDetailsModal } from "@/components/book-details-modal"
import { TradeRequestModal } from "@/components/trade-request-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useBooks, type Book } from "@/contexts/books-context"
import { useAuth } from "@/contexts/auth-context"
import { Search, Plus, Filter, Sparkles } from "lucide-react"
import Link from "next/link"

export default function TrocasPage() {
  const { books, searchBooks, filterByGenre } = useBooks()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("todos")
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false)

  // Get unique genres for filter
  const genres = useMemo(() => {
    const uniqueGenres = Array.from(new Set(books.map((book) => book.genre)))
    return ["todos", ...uniqueGenres]
  }, [books])

  // Filter books based on search and genre
  const filteredBooks = useMemo(() => {
    let result = books

    if (searchQuery.trim()) {
      result = searchBooks(searchQuery)
    }

    if (selectedGenre !== "todos") {
      result = result.filter((book) => book.genre === selectedGenre)
    }

    // Don't show user's own books
    if (user) {
      result = result.filter((book) => book.ownerId !== user.id)
    }

    return result
  }, [books, searchQuery, selectedGenre, user, searchBooks])

  const handleViewDetails = (book: Book) => {
    setSelectedBook(book)
    setIsDetailsModalOpen(true)
  }

  const handleRequestExchange = (book: Book) => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = "/login"
      return
    }

    setSelectedBook(book)
    setIsDetailsModalOpen(false)
    setIsTradeModalOpen(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12 sm:py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6">
              <div className="flex justify-center mb-6">
                <div className="relative p-3 sm:p-4 glass rounded-2xl animate-glow">
                  <Search className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-accent absolute -top-1 -right-1 animate-bounce-gentle" />
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Troca de Livros
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed px-4 sm:px-0">
                Descubra novos livros e conecte-se com outros leitores da sua região
              </p>

              {user && (
                <Button
                  asChild
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 mt-6"
                >
                  <Link href="/trocas/adicionar">
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Meu Livro
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-6 sm:py-8 border-b border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-3xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por título, autor ou gênero..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 glass-card border-white/20 focus:border-primary/50 transition-all duration-300 h-11 sm:h-12"
                />
              </div>

              <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                <SelectTrigger className="w-full sm:w-48 glass-card border-white/20 focus:border-primary/50 transition-all duration-300 h-11 sm:h-12">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filtrar por gênero" />
                </SelectTrigger>
                <SelectContent className="glass-card border-white/20">
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre === "todos" ? "Todos os gêneros" : genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Books Grid */}
        <section className="py-8 sm:py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            {filteredBooks.length === 0 ? (
              <div className="text-center py-12 sm:py-16 lg:py-20">
                <div className="max-w-md mx-auto space-y-4 sm:space-y-6">
                  <div className="p-4 glass rounded-2xl w-fit mx-auto">
                    <Search className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground" />
                  </div>
                  <p className="text-base sm:text-lg text-muted-foreground">
                    {searchQuery || selectedGenre !== "todos"
                      ? "Nenhum livro encontrado com os filtros aplicados."
                      : "Nenhum livro disponível no momento."}
                  </p>
                  {user && (
                    <Button
                      asChild
                      variant="outline"
                      className="glass-card border-white/20 hover:bg-white/10 bg-transparent"
                    >
                      <Link href="/trocas/adicionar">Seja o primeiro a adicionar um livro</Link>
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6 sm:mb-8">
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {filteredBooks.length} livro{filteredBooks.length !== 1 ? "s" : ""} encontrado
                    {filteredBooks.length !== 1 ? "s" : ""}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
                  {filteredBooks.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onViewDetails={handleViewDetails}
                      onRequestExchange={handleRequestExchange}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <BookDetailsModal
        book={selectedBook}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        onRequestExchange={handleRequestExchange}
      />

      <TradeRequestModal book={selectedBook} isOpen={isTradeModalOpen} onClose={() => setIsTradeModalOpen(false)} />
    </div>
  )
}
