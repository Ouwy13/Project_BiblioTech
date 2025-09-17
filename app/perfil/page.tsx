"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { UserStats } from "@/components/user-stats"
import { UserBooksList } from "@/components/user-books-list"
import { EditProfileModal } from "@/components/edit-profile-modal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/auth-context"
import { useBooks } from "@/contexts/books-context"
import { useChat } from "@/contexts/chat-context"
import { MapPin, Calendar, BookOpen, Star } from "lucide-react"

export default function PerfilPage() {
  const { user } = useAuth()
  const { getUserBooks } = useBooks()
  const { messages } = useChat()
  const router = useRouter()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  // Redirect if not logged in
  if (!user) {
    router.push("/login")
    return null
  }

  const userBooks = getUserBooks(user.id)
  const userMessages = messages.filter((message) => message.senderId === user.id)

  const mockStats = {
    booksOwned: userBooks.length,
    booksTraded: 0, // Zerado
    chatMessages: 0, // Zerado
    rating: 0, // Sem estrelas
  }

  const favoriteGenres: string[] = []
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
      })
    : "Recente"
  const location = ""
  const bio = ""

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8 pt-20">
        <div className="container px-4 max-w-6xl mx-auto space-y-8">
          {/* Profile Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col items-center md:items-start">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback className="text-2xl">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      {location && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {location}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Membro desde {memberSince}
                      </div>
                      {mockStats.rating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          {mockStats.rating} estrelas
                        </div>
                      )}
                    </div>
                  </div>

                  {bio ? (
                    <p className="text-muted-foreground leading-relaxed">{bio}</p>
                  ) : (
                    <p className="text-muted-foreground leading-relaxed italic">
                      Entre em editar perfil para completar suas informações
                    </p>
                  )}

                  {favoriteGenres.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-2">Gêneros Favoritos</h3>
                      <div className="flex flex-wrap gap-2">
                        {favoriteGenres.map((genre) => (
                          <Badge key={genre} variant="secondary">
                            {genre}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Statistics */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Estatísticas</h2>
            <UserStats {...mockStats} />
          </div>

          {/* User Books */}
          <UserBooksList />

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Adicionou "Dom Casmurro" para troca</p>
                    <p className="text-xs text-muted-foreground">há 2 dias</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Recebeu avaliação 5 estrelas de João Santos</p>
                    <p className="text-xs text-muted-foreground">há 1 semana</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <BookOpen className="h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Completou troca de "1984" com Ana Costa</p>
                    <p className="text-xs text-muted-foreground">há 2 semanas</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />

      <EditProfileModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} />
    </div>
  )
}
