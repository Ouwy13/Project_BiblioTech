"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, MessageCircle, Heart } from "lucide-react"
import type { Book } from "@/contexts/books-context"
import { useGamification } from "@/contexts/gamification-context"
import Image from "next/image"

interface BookCardProps {
  book: Book
  onViewDetails: (book: Book) => void
  onRequestExchange: (book: Book) => void
}

export function BookCard({ book, onViewDetails, onRequestExchange }: BookCardProps) {
  const { likeBook, unlikeBook, isBookLiked, getBookLikesCount } = useGamification()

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

  const handleLikeToggle = () => {
    if (isBookLiked(book.id)) {
      unlikeBook(book.id)
    } else {
      likeBook(book.id)
    }
  }

  const likesCount = getBookLikesCount(book.id)
  const isLiked = isBookLiked(book.id)

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-500 hover-lift group animate-fade-in">
      <div className="aspect-[3/4] relative">
        <Image
          src={book.image || "/placeholder.svg"}
          alt={book.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge
          className={`absolute top-2 right-2 ${getConditionColor(book.condition)} transition-all duration-300 group-hover:scale-110`}
        >
          {book.condition}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 left-2 h-8 w-8 p-0 bg-white/80 hover:bg-white/90 transition-all duration-300 hover:scale-110 hover-glow"
          onClick={handleLikeToggle}
        >
          <Heart
            className={`h-4 w-4 transition-all duration-300 ${isLiked ? "fill-red-500 text-red-500 animate-bounce-gentle" : "text-gray-600 hover:text-red-400"}`}
          />
        </Button>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-lg line-clamp-2 flex-1 transition-colors duration-300 group-hover:text-primary">
            {book.title}
          </h3>
          {likesCount > 0 && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground ml-2 animate-fade-in">
              <Heart className="h-3 w-3 fill-red-500 text-red-500 animate-pulse-slow" />
              <span>{likesCount}</span>
            </div>
          )}
        </div>
        <p className="text-muted-foreground text-sm mb-2 transition-colors duration-300 group-hover:text-muted-foreground/80">
          {book.author}
        </p>
        <Badge variant="outline" className="mb-3 text-xs transition-all duration-300 group-hover:border-primary/50">
          {book.genre}
        </Badge>

        <div className="flex items-center gap-2 mb-2">
          <Avatar className="h-6 w-6 transition-transform duration-300 group-hover:scale-110">
            <AvatarImage src={book.ownerAvatar || "/placeholder.svg"} alt={book.ownerName} />
            <AvatarFallback className="text-xs">{book.ownerName.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-primary">
            {book.ownerName}
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 transition-transform duration-300 group-hover:scale-110" />
          {book.location}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 bg-transparent transition-all duration-300 hover:scale-105 hover-lift"
          onClick={() => onViewDetails(book)}
        >
          Ver Detalhes
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover-glow"
          onClick={() => onRequestExchange(book)}
        >
          <MessageCircle className="h-4 w-4 mr-1 transition-transform duration-300 group-hover:rotate-12" />
          Trocar
        </Button>
      </CardFooter>
    </Card>
  )
}
