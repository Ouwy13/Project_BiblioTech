"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useAuth } from "./auth-context"

export interface Message {
  id: string
  content: string
  senderId: string
  senderName: string
  senderAvatar: string
  timestamp: string
  roomId: string
  replyToId?: string
  reactions?: Record<string, string[]> // emoji -> array of user IDs
  edited?: boolean
  editedAt?: string
}

export interface ChatRoom {
  id: string
  name: string
  description: string
  type: "general" | "genre" | "book" | "private"
  participants: string[]
  lastMessage?: Message
  unreadCount: number
  isTyping?: string[] // user IDs currently typing
}

interface ChatContextType {
  rooms: ChatRoom[]
  messages: Message[]
  activeRoom: ChatRoom | null
  setActiveRoom: (room: ChatRoom | null) => void
  sendMessage: (content: string, roomId: string) => void
  replyToMessage: (content: string, roomId: string, replyToId: string) => void
  reactToMessage: (messageId: string, emoji: string, userId: string) => void
  editMessage: (messageId: string, newContent: string) => void
  deleteMessage: (messageId: string) => void
  getMessagesForRoom: (roomId: string) => Message[]
  createPrivateRoom: (userId1: string, userId2: string) => ChatRoom
  joinRoom: (roomId: string) => void
  leaveRoom: (roomId: string) => void
  setTyping: (roomId: string, isTyping: boolean) => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

// Mock data for demonstration
const mockRooms: ChatRoom[] = [
  {
    id: "general",
    name: "Conversa Geral",
    description: "Discussões gerais sobre livros e leitura",
    type: "general",
    participants: ["user1", "user2", "user3", "user4"],
    unreadCount: 2,
  },
  {
    id: "literatura-brasileira",
    name: "Literatura Brasileira",
    description: "Discussões sobre autores e obras brasileiras",
    type: "genre",
    participants: ["user1", "user3", "user5"],
    unreadCount: 0,
  },
  {
    id: "ficcao-cientifica",
    name: "Ficção Científica",
    description: "Explorando mundos futuristas e tecnologia",
    type: "genre",
    participants: ["user2", "user4", "user6"],
    unreadCount: 1,
  },
  {
    id: "dom-casmurro-discussion",
    name: "Dom Casmurro - Discussão",
    description: "Análise e discussão sobre a obra de Machado de Assis",
    type: "book",
    participants: ["user1", "user2", "user3"],
    unreadCount: 0,
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    content:
      "Olá pessoal! Acabei de terminar de ler 'Dom Casmurro' e estou impressionado com a maestria de Machado de Assis!",
    senderId: "user1",
    senderName: "Maria Silva",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    timestamp: "2024-02-15T10:30:00Z",
    roomId: "general",
    reactions: { "👍": ["user2", "user3"], "❤️": ["user4"] },
  },
  {
    id: "2",
    content:
      "Que coincidência! Eu também estou lendo. O que você achou da questão da traição? Capitu realmente traiu ou foi paranoia do Bentinho?",
    senderId: "user2",
    senderName: "João Santos",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=João",
    timestamp: "2024-02-15T10:35:00Z",
    roomId: "general",
    replyToId: "1",
  },
  {
    id: "3",
    content:
      "Essa é a grande questão da obra! Machado deixa propositalmente ambíguo. Eu tendo a acreditar que foi mais paranoia e ciúme doentio do Bentinho.",
    senderId: "user3",
    senderName: "Ana Costa",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    timestamp: "2024-02-15T10:40:00Z",
    roomId: "general",
    replyToId: "2",
  },
  {
    id: "4",
    content:
      "Alguém tem interesse em trocar livros de ficção científica? Tenho '1984' e 'Admirável Mundo Novo' disponíveis.",
    senderId: "user4",
    senderName: "Carlos Oliveira",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    timestamp: "2024-02-15T11:00:00Z",
    roomId: "general",
  },
  {
    id: "5",
    content:
      "Machado de Assis é realmente um gênio da literatura. A forma como ele constrói a psicologia dos personagens é única.",
    senderId: "user1",
    senderName: "Maria Silva",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    timestamp: "2024-02-15T09:15:00Z",
    roomId: "literatura-brasileira",
  },
  {
    id: "6",
    content:
      "Concordo! E o realismo dele é impressionante. Consegue retratar a sociedade do século XIX de forma tão vívida.",
    senderId: "user3",
    senderName: "Ana Costa",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    timestamp: "2024-02-15T09:20:00Z",
    roomId: "literatura-brasileira",
  },
  {
    id: "7",
    content:
      "Acabei de assistir Blade Runner 2049 e me deu vontade de reler 'Androides Sonham com Ovelhas Elétricas?'. Alguém tem?",
    senderId: "user2",
    senderName: "João Santos",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=João",
    timestamp: "2024-02-15T14:30:00Z",
    roomId: "ficcao-cientifica",
  },
]

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [rooms, setRooms] = useState<ChatRoom[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [activeRoom, setActiveRoom] = useState<ChatRoom | null>(null)

  useEffect(() => {
    // Load data from localStorage or use mock data
    const savedRooms = localStorage.getItem("clube-livro-chat-rooms")
    const savedMessages = localStorage.getItem("clube-livro-chat-messages")

    if (savedRooms && savedMessages) {
      setRooms(JSON.parse(savedRooms))
      setMessages(JSON.parse(savedMessages))
    } else {
      setRooms(mockRooms)
      setMessages(mockMessages)
      localStorage.setItem("clube-livro-chat-rooms", JSON.stringify(mockRooms))
      localStorage.setItem("clube-livro-chat-messages", JSON.stringify(mockMessages))
    }
  }, [])

  const sendMessage = (content: string, roomId: string) => {
    if (!user || !content.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`,
      timestamp: new Date().toISOString(),
      roomId,
    }

    const updatedMessages = [...messages, newMessage]
    setMessages(updatedMessages)
    localStorage.setItem("clube-livro-chat-messages", JSON.stringify(updatedMessages))

    // Update room's last message
    const updatedRooms = rooms.map((room) => {
      if (room.id === roomId) {
        return {
          ...room,
          lastMessage: newMessage,
        }
      }
      return room
    })
    setRooms(updatedRooms)
    localStorage.setItem("clube-livro-chat-rooms", JSON.stringify(updatedRooms))
  }

  const replyToMessage = (content: string, roomId: string, replyToId: string) => {
    if (!user || !content.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      senderId: user.id,
      senderName: user.name,
      senderAvatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`,
      timestamp: new Date().toISOString(),
      roomId,
      replyToId,
    }

    const updatedMessages = [...messages, newMessage]
    setMessages(updatedMessages)
    localStorage.setItem("clube-livro-chat-messages", JSON.stringify(updatedMessages))
  }

  const reactToMessage = (messageId: string, emoji: string, userId: string) => {
    const updatedMessages = messages.map((message) => {
      if (message.id === messageId) {
        const reactions = message.reactions || {}
        const emojiReactions = reactions[emoji] || []

        if (emojiReactions.includes(userId)) {
          // Remove reaction
          reactions[emoji] = emojiReactions.filter((id) => id !== userId)
          if (reactions[emoji].length === 0) {
            delete reactions[emoji]
          }
        } else {
          // Add reaction
          reactions[emoji] = [...emojiReactions, userId]
        }

        return { ...message, reactions }
      }
      return message
    })

    setMessages(updatedMessages)
    localStorage.setItem("clube-livro-chat-messages", JSON.stringify(updatedMessages))
  }

  const editMessage = (messageId: string, newContent: string) => {
    const updatedMessages = messages.map((message) => {
      if (message.id === messageId) {
        return {
          ...message,
          content: newContent,
          edited: true,
          editedAt: new Date().toISOString(),
        }
      }
      return message
    })

    setMessages(updatedMessages)
    localStorage.setItem("clube-livro-chat-messages", JSON.stringify(updatedMessages))
  }

  const deleteMessage = (messageId: string) => {
    const updatedMessages = messages.filter((message) => message.id !== messageId)
    setMessages(updatedMessages)
    localStorage.setItem("clube-livro-chat-messages", JSON.stringify(updatedMessages))
  }

  const setTyping = (roomId: string, isTyping: boolean) => {
    if (!user) return

    const updatedRooms = rooms.map((room) => {
      if (room.id === roomId) {
        const currentTyping = room.isTyping || []
        if (isTyping && !currentTyping.includes(user.id)) {
          return { ...room, isTyping: [...currentTyping, user.id] }
        } else if (!isTyping) {
          return { ...room, isTyping: currentTyping.filter((id) => id !== user.id) }
        }
      }
      return room
    })
    setRooms(updatedRooms)
  }

  const getMessagesForRoom = (roomId: string): Message[] => {
    return messages
      .filter((message) => message.roomId === roomId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
  }

  const createPrivateRoom = (userId1: string, userId2: string): ChatRoom => {
    const roomId = `private-${Math.min(userId1, userId2)}-${Math.max(userId1, userId2)}`

    // Check if room already exists
    const existingRoom = rooms.find((room) => room.id === roomId)
    if (existingRoom) return existingRoom

    const newRoom: ChatRoom = {
      id: roomId,
      name: "Conversa Privada",
      description: "Conversa privada entre usuários",
      type: "private",
      participants: [userId1, userId2],
      unreadCount: 0,
    }

    const updatedRooms = [...rooms, newRoom]
    setRooms(updatedRooms)
    localStorage.setItem("clube-livro-chat-rooms", JSON.stringify(updatedRooms))

    return newRoom
  }

  const joinRoom = (roomId: string) => {
    if (!user) return

    const updatedRooms = rooms.map((room) => {
      if (room.id === roomId && !room.participants.includes(user.id)) {
        return {
          ...room,
          participants: [...room.participants, user.id],
        }
      }
      return room
    })
    setRooms(updatedRooms)
    localStorage.setItem("clube-livro-chat-rooms", JSON.stringify(updatedRooms))
  }

  const leaveRoom = (roomId: string) => {
    if (!user) return

    const updatedRooms = rooms.map((room) => {
      if (room.id === roomId) {
        return {
          ...room,
          participants: room.participants.filter((id) => id !== user.id),
        }
      }
      return room
    })
    setRooms(updatedRooms)
    localStorage.setItem("clube-livro-chat-rooms", JSON.stringify(updatedRooms))
  }

  return (
    <ChatContext.Provider
      value={{
        rooms,
        messages,
        activeRoom,
        setActiveRoom,
        sendMessage,
        replyToMessage,
        reactToMessage,
        editMessage,
        deleteMessage,
        getMessagesForRoom,
        createPrivateRoom,
        joinRoom,
        leaveRoom,
        setTyping,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider")
  }
  return context
}
