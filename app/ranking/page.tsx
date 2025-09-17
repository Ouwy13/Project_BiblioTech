"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useGamification, type UserScore } from "@/contexts/gamification-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Star, BookOpen, Heart, RefreshCw } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function RankingPage() {
  const { user } = useAuth()
  const { getLeaderboard } = useGamification()
  const [leaderboard, setLeaderboard] = useState<UserScore[]>([])
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    const loadData = () => {
      const rankings = getLeaderboard()
      setLeaderboard(rankings)

      // Load user data for names and avatars
      const savedUsers = JSON.parse(localStorage.getItem("clube-livro-users") || "[]")
      setUsers(savedUsers)
    }

    loadData()
  }, [getLeaderboard])

  const getUserData = (userId: string) => {
    return users.find((u) => u.id === userId) || { name: "Usuário", avatar: "" }
  }

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{position}</span>
    }
  }

  const getRankBadgeColor = (position: number) => {
    switch (position) {
      case 1:
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case 2:
        return "bg-gray-100 text-gray-800 border-gray-300"
      case 3:
        return "bg-amber-100 text-amber-800 border-amber-300"
      default:
        return "bg-blue-50 text-blue-700 border-blue-200"
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 pt-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">🏆 Ranking da Comunidade</h1>
            <p className="text-muted-foreground">Veja os leitores mais ativos da nossa comunidade</p>
          </div>

          <div className="grid gap-6">
            {/* Top 3 Podium */}
            {leaderboard.slice(0, 3).length > 0 && (
              <Card className="bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    Top 3 Leitores
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {leaderboard.slice(0, 3).map((score, index) => {
                      const userData = getUserData(score.userId)
                      const position = index + 1
                      return (
                        <div
                          key={score.userId}
                          className={`text-center p-4 rounded-lg border-2 ${getRankBadgeColor(position)} ${
                            score.userId === user?.id ? "ring-2 ring-primary" : ""
                          }`}
                        >
                          <div className="flex justify-center mb-2">{getRankIcon(position)}</div>
                          <Avatar className="h-16 w-16 mx-auto mb-3">
                            <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                            <AvatarFallback className="text-lg">{userData.name.charAt(0).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <h3 className="font-semibold mb-1">{userData.name}</h3>
                          <div className="flex items-center justify-center gap-1 mb-2">
                            <Star className="h-4 w-4" />
                            <span className="font-bold">Nível {score.level}</span>
                          </div>
                          <Badge variant="secondary" className="mb-2">
                            {score.totalScore} pontos
                          </Badge>
                          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <BookOpen className="h-3 w-3" />
                              {score.booksRead}
                            </div>
                            <div className="flex items-center gap-1">
                              <RefreshCw className="h-3 w-3" />
                              {score.booksTraded}
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {score.likesReceived}
                            </div>
                            <div className="flex items-center gap-1">
                              <Award className="h-3 w-3" />
                              {score.achievements.length}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Full Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle>Ranking Completo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((score, index) => {
                    const userData = getUserData(score.userId)
                    const position = index + 1
                    const isCurrentUser = score.userId === user?.id

                    return (
                      <div
                        key={score.userId}
                        className={`flex items-center gap-4 p-3 rounded-lg border ${
                          isCurrentUser ? "bg-primary/5 border-primary/20" : "bg-card"
                        }`}
                      >
                        <div className="flex items-center justify-center w-8">
                          {position <= 3 ? (
                            getRankIcon(position)
                          ) : (
                            <span className="text-sm font-medium text-muted-foreground">#{position}</span>
                          )}
                        </div>

                        <Avatar className="h-10 w-10">
                          <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                          <AvatarFallback>{userData.name.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{userData.name}</h3>
                            {isCurrentUser && (
                              <Badge variant="outline" className="text-xs">
                                Você
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              Nível {score.level}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-3 w-3" />
                              {score.booksRead} lidos
                            </span>
                            <span className="flex items-center gap-1">
                              <RefreshCw className="h-3 w-3" />
                              {score.booksTraded} trocas
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="font-bold text-lg">{score.totalScore}</div>
                          <div className="text-xs text-muted-foreground">pontos</div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {leaderboard.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Trophy className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Nenhum usuário no ranking ainda.</p>
                    <p className="text-sm">Seja o primeiro a ganhar pontos!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
