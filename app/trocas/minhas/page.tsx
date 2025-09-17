"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Star, Calendar, MapPin, MessageSquare, Check, X, Clock, Package } from "lucide-react"
import { useTrades, type Trade, type TradeStatus } from "@/contexts/trades-context"
import { useAuth } from "@/contexts/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale/pt-BR"

const statusConfig = {
  pending: { label: "Pendente", color: "bg-yellow-500", icon: Clock },
  accepted: { label: "Aceita", color: "bg-blue-500", icon: Check },
  in_progress: { label: "Em Andamento", color: "bg-purple-500", icon: Package },
  completed: { label: "Concluída", color: "bg-green-500", icon: Check },
  cancelled: { label: "Cancelada", color: "bg-gray-500", icon: X },
  rejected: { label: "Rejeitada", color: "bg-red-500", icon: X },
}

export default function MinhasTrocasPage() {
  const { myTrades, acceptTrade, rejectTrade, completeTrade, cancelTrade, rateTrade } = useTrades()
  const { user } = useAuth()
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [meetingLocation, setMeetingLocation] = useState("")
  const [meetingDate, setMeetingDate] = useState("")

  if (!user) {
    return <div>Você precisa estar logado para ver suas trocas.</div>
  }

  const getTradesByStatus = (status: TradeStatus) => {
    return myTrades.filter((trade) => trade.status === status)
  }

  const handleAcceptTrade = (tradeId: string) => {
    const meetingDateObj = meetingDate ? new Date(meetingDate) : undefined
    acceptTrade(tradeId, meetingLocation, meetingDateObj)
    setMeetingLocation("")
    setMeetingDate("")
  }

  const handleRateTrade = (tradeId: string) => {
    rateTrade(tradeId, rating, comment)
    setRating(5)
    setComment("")
  }

  const TradeCard = ({ trade }: { trade: Trade }) => {
    const isRequester = trade.requesterId === user.id
    const otherUser = isRequester
      ? { name: trade.ownerName, avatar: trade.ownerAvatar, id: trade.ownerId }
      : { name: trade.requesterName, avatar: trade.requesterAvatar, id: trade.requesterId }

    const StatusIcon = statusConfig[trade.status].icon

    return (
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={otherUser.avatar || "/placeholder.svg"} />
                <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">{otherUser.name}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {format(trade.createdAt, "dd 'de' MMMM, yyyy", { locale: ptBR })}
                </p>
              </div>
            </div>
            <Badge className={`${statusConfig[trade.status].color} text-white`}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {statusConfig[trade.status].label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-muted-foreground">
                {isRequester ? "Livro Solicitado" : "Seu Livro"}
              </h4>
              <div className="flex items-center gap-3">
                <img
                  src={trade.bookCover || "/placeholder.svg"}
                  alt={trade.bookTitle}
                  className="w-12 h-16 object-cover rounded"
                />
                <div>
                  <p className="font-medium">{trade.bookTitle}</p>
                  <p className="text-sm text-muted-foreground">{trade.bookAuthor}</p>
                </div>
              </div>
            </div>

            {trade.requestedBookId && (
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">
                  {isRequester ? "Seu Livro Oferecido" : "Livro Oferecido"}
                </h4>
                <div className="flex items-center gap-3">
                  <img
                    src={trade.requestedBookCover || "/placeholder.svg"}
                    alt={trade.requestedBookTitle}
                    className="w-12 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium">{trade.requestedBookTitle}</p>
                    <p className="text-sm text-muted-foreground">{trade.requestedBookAuthor}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {trade.message && (
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex items-start gap-2">
                <MessageSquare className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <p className="text-sm">{trade.message}</p>
              </div>
            </div>
          )}

          {trade.meetingLocation && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{trade.meetingLocation}</span>
            </div>
          )}

          {trade.meetingDate && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{format(trade.meetingDate, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</span>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            {trade.status === "pending" && !isRequester && (
              <>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" className="flex-1">
                      <Check className="h-4 w-4 mr-1" />
                      Aceitar
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Aceitar Troca</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="location">Local de Encontro (opcional)</Label>
                        <Input
                          id="location"
                          value={meetingLocation}
                          onChange={(e) => setMeetingLocation(e.target.value)}
                          placeholder="Ex: Biblioteca Central, Shopping..."
                        />
                      </div>
                      <div>
                        <Label htmlFor="date">Data e Hora (opcional)</Label>
                        <Input
                          id="date"
                          type="datetime-local"
                          value={meetingDate}
                          onChange={(e) => setMeetingDate(e.target.value)}
                        />
                      </div>
                      <Button onClick={() => handleAcceptTrade(trade.id)} className="w-full">
                        Confirmar Aceitação
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button size="sm" variant="outline" onClick={() => rejectTrade(trade.id)} className="flex-1">
                  <X className="h-4 w-4 mr-1" />
                  Rejeitar
                </Button>
              </>
            )}

            {trade.status === "accepted" && (
              <Button size="sm" onClick={() => completeTrade(trade.id)} className="flex-1">
                <Package className="h-4 w-4 mr-1" />
                Marcar como Concluída
              </Button>
            )}

            {(trade.status === "pending" || trade.status === "accepted") && (
              <Button size="sm" variant="outline" onClick={() => cancelTrade(trade.id)}>
                Cancelar
              </Button>
            )}

            {trade.status === "completed" && !trade.rating?.[isRequester ? "requesterRating" : "ownerRating"] && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Star className="h-4 w-4 mr-1" />
                    Avaliar
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Avaliar Troca</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label>Avaliação</Label>
                      <div className="flex gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setRating(star)}
                            className={`p-1 ${star <= rating ? "text-yellow-500" : "text-gray-300"}`}
                          >
                            <Star className="h-5 w-5 fill-current" />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="comment">Comentário (opcional)</Label>
                      <Textarea
                        id="comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Como foi sua experiência com esta troca?"
                      />
                    </div>
                    <Button onClick={() => handleRateTrade(trade.id)} className="w-full">
                      Enviar Avaliação
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container px-4 py-8 pt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Minhas Trocas</h1>
            <p className="text-muted-foreground">Gerencie suas solicitações de troca e acompanhe o progresso</p>
          </div>

          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">Todas ({myTrades.length})</TabsTrigger>
              <TabsTrigger value="pending">Pendentes ({getTradesByStatus("pending").length})</TabsTrigger>
              <TabsTrigger value="accepted">Aceitas ({getTradesByStatus("accepted").length})</TabsTrigger>
              <TabsTrigger value="completed">Concluídas ({getTradesByStatus("completed").length})</TabsTrigger>
              <TabsTrigger value="cancelled">Canceladas ({getTradesByStatus("cancelled").length})</TabsTrigger>
              <TabsTrigger value="rejected">Rejeitadas ({getTradesByStatus("rejected").length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {myTrades.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Nenhuma troca encontrada</h3>
                    <p className="text-muted-foreground">Você ainda não fez nenhuma solicitação de troca.</p>
                  </CardContent>
                </Card>
              ) : (
                myTrades.map((trade) => <TradeCard key={trade.id} trade={trade} />)
              )}
            </TabsContent>

            {(["pending", "accepted", "completed", "cancelled", "rejected"] as TradeStatus[]).map((status) => (
              <TabsContent key={status} value={status} className="space-y-4">
                {getTradesByStatus(status).map((trade) => (
                  <TradeCard key={trade.id} trade={trade} />
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
