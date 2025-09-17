"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, MessageCircle, Calendar } from "lucide-react"
import type { Book } from "@/contexts/books-context"
import Image from "next/image"

interface BookDetailsModalProps {
  book: Book | null
  isOpen: boolean
  onClose: () => void
  onRequestExchange: (book: Book) => void
}

export function BookDetailsModal({ book, isOpen, onClose, onRequestExchange }: BookDetailsModalProps) {
  if (!book) return null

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Detalhes do Livro</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="aspect-[3/4] relative rounded-lg overflow-hidden">
              <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
              <Badge className={`absolute top-2 right-2 ${getConditionColor(book.condition)}`}>{book.condition}</Badge>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">{book.title}</h2>
              <p className="text-lg text-muted-foreground mb-3">{book.author}</p>
              <Badge variant="outline" className="mb-4">
                {book.genre}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={book.ownerAvatar || "/placeholder.svg"} alt={book.ownerName} />
                  <AvatarFallback>{book.ownerName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{book.ownerName}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {book.location}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Disponível desde {new Date(book.createdAt).toLocaleDateString("pt-BR")}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Descrição</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{book.description}</p>
            </div>

            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => onRequestExchange(book)}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Solicitar Troca
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
