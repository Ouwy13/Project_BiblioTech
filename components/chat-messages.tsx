"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useChat, type ChatRoom } from "@/contexts/chat-context"
import { useAuth } from "@/contexts/auth-context"
import { Send, Users, Smile, Paperclip, MoreVertical, Reply, Heart, ThumbsUp, Search } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatMessagesProps {
  room: ChatRoom
}

export function ChatMessages({ room }: ChatMessagesProps) {
  const { getMessagesForRoom, sendMessage, reactToMessage, replyToMessage } = useChat()
  const { user } = useAuth()
  const [newMessage, setNewMessage] = useState("")
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const messages = getMessagesForRoom(room.id)
  const filteredMessages = searchTerm
    ? messages.filter((msg) => msg.content.toLowerCase().includes(searchTerm.toLowerCase()))
    : messages

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current && !searchTerm) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages, searchTerm])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !user) return

    if (replyingTo) {
      replyToMessage(newMessage, room.id, replyingTo)
      setReplyingTo(null)
    } else {
      sendMessage(newMessage, room.id)
    }
    setNewMessage("")
  }

  const handleEmojiReaction = (messageId: string, emoji: string) => {
    if (!user) return
    reactToMessage(messageId, emoji, user.id)
  }

  const handleReply = (messageId: string, senderName: string) => {
    setReplyingTo(messageId)
    setNewMessage(`@${senderName} `)
    inputRef.current?.focus()
  }

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatMessageDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Hoje"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Ontem"
    } else {
      return date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    }
  }

  // Group messages by date
  const groupedMessages = filteredMessages.reduce(
    (groups, message) => {
      const date = new Date(message.timestamp).toDateString()
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(message)
      return groups
    },
    {} as Record<string, typeof filteredMessages>,
  )

  const getReplyMessage = (replyToId: string) => {
    return messages.find((msg) => msg.id === replyToId)
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b bg-background">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="font-semibold text-lg">{room.name}</h3>
                <p className="text-sm text-muted-foreground">{room.description}</p>
              </div>
              <Badge variant="secondary" className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {room.participants.length}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSearch(!showSearch)}
              className={cn(showSearch && "bg-muted")}
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {showSearch && (
          <div className="mt-3">
            <Input
              placeholder="Buscar mensagens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
        )}
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {Object.entries(groupedMessages).map(([date, dayMessages]) => (
            <div key={date}>
              {/* Date Separator */}
              <div className="flex items-center justify-center my-4">
                <div className="bg-muted px-3 py-1 rounded-full text-xs text-muted-foreground">
                  {formatMessageDate(dayMessages[0].timestamp)}
                </div>
              </div>

              {/* Messages for this date */}
              {dayMessages.map((message, index) => {
                const isOwnMessage = message.senderId === user?.id
                const showAvatar = index === 0 || dayMessages[index - 1].senderId !== message.senderId
                const replyMessage = message.replyToId ? getReplyMessage(message.replyToId) : null

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "group flex gap-3 hover:bg-muted/30 rounded-lg p-2 -m-2 transition-colors",
                      isOwnMessage ? "justify-end" : "justify-start",
                      !showAvatar && !isOwnMessage && "ml-12",
                    )}
                  >
                    {!isOwnMessage && showAvatar && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={message.senderAvatar || "/placeholder.svg"} alt={message.senderName} />
                        <AvatarFallback className="text-xs">{message.senderName.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}

                    <div className={cn("max-w-[70%] space-y-1", isOwnMessage && "items-end")}>
                      {showAvatar && !isOwnMessage && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{message.senderName}</span>
                          <span className="text-xs text-muted-foreground">{formatMessageTime(message.timestamp)}</span>
                        </div>
                      )}

                      {replyMessage && (
                        <div className="bg-muted/50 border-l-2 border-primary pl-3 py-1 rounded text-xs mb-2">
                          <p className="font-medium text-primary">{replyMessage.senderName}</p>
                          <p className="text-muted-foreground truncate">{replyMessage.content}</p>
                        </div>
                      )}

                      <div
                        className={cn(
                          "rounded-lg px-3 py-2 text-sm relative",
                          isOwnMessage ? "bg-primary text-primary-foreground" : "bg-muted",
                        )}
                      >
                        {message.content}

                        <div className="absolute -top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 bg-background shadow-sm"
                            onClick={() => handleEmojiReaction(message.id, "👍")}
                          >
                            <ThumbsUp className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 bg-background shadow-sm"
                            onClick={() => handleEmojiReaction(message.id, "❤️")}
                          >
                            <Heart className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 bg-background shadow-sm"
                            onClick={() => handleReply(message.id, message.senderName)}
                          >
                            <Reply className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      {message.reactions && Object.keys(message.reactions).length > 0 && (
                        <div className="flex gap-1 flex-wrap">
                          {Object.entries(message.reactions).map(([emoji, users]) => (
                            <Button
                              key={emoji}
                              variant="ghost"
                              size="sm"
                              className="h-6 px-2 text-xs bg-muted hover:bg-muted/80"
                              onClick={() => handleEmojiReaction(message.id, emoji)}
                            >
                              {emoji} {users.length}
                            </Button>
                          ))}
                        </div>
                      )}

                      {isOwnMessage && (
                        <div className="text-xs text-muted-foreground text-right">
                          {formatMessageTime(message.timestamp)}
                        </div>
                      )}
                    </div>

                    {isOwnMessage && showAvatar && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                        <AvatarFallback className="text-xs">{user?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t bg-background">
        {replyingTo && (
          <div className="mb-2 p-2 bg-muted rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Reply className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Respondendo...</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setReplyingTo(null)
                setNewMessage("")
              }}
            >
              ✕
            </Button>
          </div>
        )}

        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Button type="button" variant="ghost" size="sm" className="shrink-0">
            <Paperclip className="h-4 w-4" />
          </Button>

          <Input
            ref={inputRef}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={`Enviar mensagem para ${room.name}...`}
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === "Escape" && replyingTo) {
                setReplyingTo(null)
                setNewMessage("")
              }
            }}
          />

          <Button type="button" variant="ghost" size="sm" className="shrink-0">
            <Smile className="h-4 w-4" />
          </Button>

          <Button
            type="submit"
            size="sm"
            disabled={!newMessage.trim()}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
