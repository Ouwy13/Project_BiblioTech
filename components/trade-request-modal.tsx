"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useBooks, type Book } from "@/contexts/books-context"
import { useAuth } from "@/contexts/auth-context"
import { useTrades } from "@/contexts/trades-context"
import { useNotifications } from "@/contexts/notifications-context"
import { MessageCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface TradeRequestModalProps {
  book: Book | null
  isOpen: boolean
  onClose: () => void
}

export function TradeRequestModal({ book, isOpen, onClose }: TradeRequestModalProps) {
  const { user } = useAuth()
  const { getUserBooks } = useBooks()
  const { createTradeRequest } = useTrades()
  const { addNotification } = useNotifications()
  const [selectedBookId, setSelectedBookId] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!book || !user) return null

  const userBooks = getUserBooks(user.id)
  const selectedUserBook = userBooks.find((b) => b.id === selectedBookId)

  const handleSubmit = async () => {
    if (!selectedBookId || !selectedUserBook) return

    setIsSubmitting(true)

    try {
      // Create trade request
      const tradeRequest = createTradeRequest({
        requesterId: user.id,
        requesterBookId: selectedBookId,
        targetBookId: book.id,
        targetUserId: book.ownerId,
        message:
          message.trim() || `Olá! Gostaria de trocar meu livro "${selectedUserBook.title}" pelo seu "${book.title}".`,
      })

      // Send notification to book owner
      addNotification({
        userId: book.ownerId,
        type: "trade_request",
        title: "Nova solicitação de troca",
        message: `${user.name} quer trocar "${selectedUserBook.title}" pelo seu "${book.title}"`,
        data: { tradeId: tradeRequest.id },
      })

      // Success feedback
      addNotification({
        userId: user.id,
        type: "success",
        title: "Solicitação enviada!",
        message: `Sua solicitação de troca foi enviada para ${book.ownerName}`,
      })

      onClose()
      setSelectedBookId("")
      setMessage("")
    } catch (error) {
      console.error("Erro ao criar solicitação de troca:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Solicitar Troca</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Target Book */}
          <div>
            <Label className="text-sm font-medium text-muted-foreground">Livro desejado</Label>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg mt-2">
              <div className="w-12 h-16 relative rounded overflow-hidden">
                <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">{book.title}</h3>
                <p className="text-sm text-muted-foreground">{book.author}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Avatar className="h-5 w-5">
                    <AvatarImage src={book.ownerAvatar || "/placeholder.svg"} alt={book.ownerName} />
                    <AvatarFallback className="text-xs">{book.ownerName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">{book.ownerName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* User's Books Selection */}
          <div>
            <Label htmlFor="book-select">Escolha um dos seus livros para trocar</Label>
            {userBooks.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground bg-muted/50 rounded-lg mt-2">
                <p>Você ainda não tem livros cadastrados.</p>
                <Button variant="link" className="p-0 h-auto mt-2" asChild>
                  <Link href="/trocas/adicionar">Adicionar meu primeiro livro</Link>
                </Button>
              </div>
            ) : (
              <Select value={selectedBookId} onValueChange={setSelectedBookId}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Selecione um livro..." />
                </SelectTrigger>
                <SelectContent>
                  {userBooks.map((userBook) => (
                    <SelectItem key={userBook.id} value={userBook.id}>
                      <div className="flex items-center gap-2">
                        <span>{userBook.title}</span>
                        <Badge variant="outline" className="text-xs">
                          {userBook.condition}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Trade Preview */}
          {selectedUserBook && (
            <div className="p-4 bg-primary/5 rounded-lg border">
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="w-16 h-20 relative rounded overflow-hidden mx-auto mb-2">
                    <Image
                      src={selectedUserBook.image || "/placeholder.svg"}
                      alt={selectedUserBook.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium">{selectedUserBook.title}</p>
                  <p className="text-xs text-muted-foreground">Seu livro</p>
                </div>

                <ArrowRight className="h-6 w-6 text-primary" />

                <div className="text-center">
                  <div className="w-16 h-20 relative rounded overflow-hidden mx-auto mb-2">
                    <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
                  </div>
                  <p className="text-sm font-medium">{book.title}</p>
                  <p className="text-xs text-muted-foreground">Livro desejado</p>
                </div>
              </div>
            </div>
          )}

          {/* Message */}
          <div>
            <Label htmlFor="message">Mensagem (opcional)</Label>
            <Textarea
              id="message"
              placeholder="Escreva uma mensagem para o proprietário do livro..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!selectedBookId || isSubmitting}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
