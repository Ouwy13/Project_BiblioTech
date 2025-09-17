"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAdmin } from "@/contexts/admin-context"
import { useAuth } from "@/contexts/auth-context"
import { useNotifications } from "@/contexts/notifications-context"
import { Flag, X } from "lucide-react"

interface ReportModalProps {
  isOpen: boolean
  onClose: () => void
  targetType: "user" | "book" | "message"
  targetId: string
  targetName: string
}

export function ReportModal({ isOpen, onClose, targetType, targetId, targetName }: ReportModalProps) {
  const { user } = useAuth()
  const { createReport } = useAdmin()
  const { addNotification } = useNotifications()
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!user) return null

  const categories = {
    inappropriate_content: "Conteúdo inadequado",
    spam: "Spam",
    harassment: "Assédio ou bullying",
    fake_profile: "Perfil falso",
    other: "Outro",
  }

  const handleSubmit = async () => {
    if (!category || !description.trim()) return

    setIsSubmitting(true)

    try {
      createReport({
        reporterId: user.id,
        reporterName: user.name,
        targetType,
        targetId,
        targetName,
        category: category as any,
        description: description.trim(),
      })

      addNotification({
        userId: user.id,
        type: "system",
        title: "Denúncia enviada",
        message: `Sua denúncia sobre "${targetName}" foi enviada para análise`,
      })

      onClose()
      setCategory("")
      setDescription("")
    } catch (error) {
      console.error("Erro ao criar denúncia:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flag className="h-5 w-5 text-red-500" />
              Denunciar {targetType === "user" ? "Usuário" : targetType === "book" ? "Livro" : "Mensagem"}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm">
              <strong>Denunciando:</strong> {targetName}
            </p>
          </div>

          <div>
            <Label htmlFor="category">Categoria da denúncia</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Selecione uma categoria..." />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(categories).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              placeholder="Descreva o problema em detalhes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-2"
              rows={4}
            />
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!category || !description.trim() || isSubmitting}
              className="flex-1 bg-red-500 text-white hover:bg-red-600"
            >
              <Flag className="h-4 w-4 mr-2" />
              {isSubmitting ? "Enviando..." : "Enviar Denúncia"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
