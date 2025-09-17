import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, MessageCircle, Star } from "lucide-react"

interface UserStatsProps {
  booksOwned: number
  booksTraded: number
  chatMessages: number
  rating: number
}

export function UserStats({ booksOwned, booksTraded, chatMessages, rating }: UserStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Livros</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{booksOwned}</div>
          <p className="text-xs text-muted-foreground">disponíveis</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Trocas</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{booksTraded}</div>
          <p className="text-xs text-muted-foreground">realizadas</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Mensagens</CardTitle>
          <MessageCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{chatMessages}</div>
          <p className="text-xs text-muted-foreground">enviadas</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avaliação</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">{rating.toFixed(1)}</div>
            <Badge variant="secondary" className="text-xs">
              {rating >= 4.5 ? "Excelente" : rating >= 4.0 ? "Muito Bom" : rating >= 3.5 ? "Bom" : "Regular"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
