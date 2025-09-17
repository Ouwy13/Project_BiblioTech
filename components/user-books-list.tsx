"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Plus, Edit, Trash2 } from "lucide-react"
import { useBooks } from "@/contexts/books-context"
import { useAuth } from "@/contexts/auth-context"
import Image from "next/image"
import Link from "next/link"

export function UserBooksList() {
  const { books, getUserBooks } = useBooks()
  const { user } = useAuth()
  const [filter, setFilter] = useState<"all" | "available" | "unavailable">("all")

  if (!user) return null

  const userBooks = getUserBooks(user.id)
  const filteredBooks = userBooks.filter((book) => {
    if (filter === "available") return book.available
    if (filter === "unavailable") return !book.available
    return true
  })

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "novo":
        return "bg-green-100 text-green-800"
      case "seminovo":
        return "bg-yellow-100 text-yellow-800"
      case "usado":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Meus Livros ({userBooks.length})
          </CardTitle>
          <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/trocas/adicionar">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar
            </Link>
          </Button>
        </div>

        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            Todos ({userBooks.length})
          </Button>
          <Button
            variant={filter === "available" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("available")}
          >
            Disponíveis ({userBooks.filter((b) => b.available).length})
          </Button>
          <Button
            variant={filter === "unavailable" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("unavailable")}
          >
            Indisponíveis ({userBooks.filter((b) => !b.available).length})
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {filteredBooks.length === 0 ? (
          <div className="text-center py-8">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">
              {filter === "all"
                ? "Você ainda não adicionou nenhum livro."
                : `Nenhum livro ${filter === "available" ? "disponível" : "indisponível"} encontrado.`}
            </p>
            {filter === "all" && (
              <Button asChild variant="outline">
                <Link href="/trocas/adicionar">Adicionar meu primeiro livro</Link>
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBooks.map((book) => (
              <Card key={book.id} className="overflow-hidden">
                <div className="aspect-[3/4] relative">
                  <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <Badge className={getConditionColor(book.condition)}>{book.condition}</Badge>
                    {!book.available && <Badge variant="secondary">Indisponível</Badge>}
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-1 line-clamp-2">{book.title}</h3>
                  <p className="text-muted-foreground text-xs mb-2">{book.author}</p>
                  <Badge variant="outline" className="text-xs mb-3">
                    {book.genre}
                  </Badge>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Edit className="h-3 w-3 mr-1" />
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:text-destructive bg-transparent"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
