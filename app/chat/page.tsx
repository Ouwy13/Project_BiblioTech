"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { ChatRoomList } from "@/components/chat-room-list"
import { ChatMessages } from "@/components/chat-messages"
import { useChat, type ChatRoom } from "@/contexts/chat-context"
import { useAuth } from "@/contexts/auth-context"
import { MessageCircle, Users } from "lucide-react"

export default function ChatPage() {
  const { rooms } = useChat()
  const { user } = useAuth()
  const router = useRouter()
  const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null)

  // Redirect if not logged in
  if (!user) {
    router.push("/login")
    return null
  }

  // Auto-select first room if none selected
  if (!selectedRoom && rooms.length > 0) {
    setSelectedRoom(rooms[0])
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex pt-16">
        {rooms.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-4">
              <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto" />
              <h2 className="text-2xl font-semibold">Nenhuma conversa disponível</h2>
              <p className="text-muted-foreground">As conversas aparecerão aqui quando estiverem disponíveis.</p>
            </div>
          </div>
        ) : (
          <>
            <ChatRoomList onRoomSelect={setSelectedRoom} />

            {selectedRoom ? (
              <ChatMessages room={selectedRoom} />
            ) : (
              <div className="flex-1 flex items-center justify-center bg-muted/20">
                <div className="text-center space-y-4">
                  <Users className="h-16 w-16 text-muted-foreground mx-auto" />
                  <h2 className="text-2xl font-semibold">Selecione uma conversa</h2>
                  <p className="text-muted-foreground">Escolha uma conversa da lista para começar a participar.</p>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
