"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useChat, type ChatRoom } from "@/contexts/chat-context"
import { MessageCircle, Users, Book, Hash, Lock } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatRoomListProps {
  onRoomSelect: (room: ChatRoom) => void
}

export function ChatRoomList({ onRoomSelect }: ChatRoomListProps) {
  const { rooms, activeRoom } = useChat()

  const getRoomIcon = (type: string) => {
    switch (type) {
      case "general":
        return <Hash className="h-4 w-4" />
      case "genre":
        return <Users className="h-4 w-4" />
      case "book":
        return <Book className="h-4 w-4" />
      case "private":
        return <Lock className="h-4 w-4" />
      default:
        return <MessageCircle className="h-4 w-4" />
    }
  }

  const formatLastMessageTime = (timestamp?: string) => {
    if (!timestamp) return ""

    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return "agora"
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h`
    } else {
      return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
    }
  }

  return (
    <div className="w-80 border-r bg-muted/30">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          Conversas
        </h2>
      </div>

      <ScrollArea className="h-[calc(100vh-12rem)]">
        <div className="p-2 space-y-1">
          {rooms.map((room) => (
            <Button
              key={room.id}
              variant="ghost"
              className={cn(
                "w-full justify-start h-auto p-3 text-left",
                activeRoom?.id === room.id && "bg-primary/10 text-primary",
              )}
              onClick={() => onRoomSelect(room)}
            >
              <div className="flex items-start gap-3 w-full">
                <div className="mt-1">{getRoomIcon(room.type)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm truncate">{room.name}</span>
                    {room.unreadCount > 0 && (
                      <Badge variant="destructive" className="h-5 w-5 p-0 text-xs flex items-center justify-center">
                        {room.unreadCount}
                      </Badge>
                    )}
                  </div>

                  {room.lastMessage && (
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground truncate">{room.lastMessage.content}</p>
                      <span className="text-xs text-muted-foreground ml-2">
                        {formatLastMessageTime(room.lastMessage.timestamp)}
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    {room.participants.length} participante{room.participants.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
