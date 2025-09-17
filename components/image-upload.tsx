"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Camera, Upload, X } from "lucide-react"
import Image from "next/image"

interface ImageUploadProps {
  currentImage?: string
  onImageChange: (imageUrl: string) => void
  aspectRatio?: "square" | "book" | "free"
  maxSize?: number // MB
}

export function ImageUpload({ currentImage, onImageChange, aspectRatio = "square", maxSize = 5 }: ImageUploadProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      alert(`Arquivo muito grande. Máximo ${maxSize}MB permitido.`)
      return
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas arquivos de imagem.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string)
      setIsModalOpen(true)
    }
    reader.readAsDataURL(file)
  }

  const processImage = async () => {
    if (!selectedImage || !canvasRef.current) return

    setIsProcessing(true)

    try {
      const img = new window.Image()
      img.onload = () => {
        const canvas = canvasRef.current!
        const ctx = canvas.getContext("2d")!

        // Set canvas dimensions based on aspect ratio
        let { width, height } = img
        if (aspectRatio === "square") {
          const size = Math.min(width, height)
          width = height = size
          canvas.width = canvas.height = 400
        } else if (aspectRatio === "book") {
          const ratio = 3 / 4 // book cover ratio
          if (width / height > ratio) {
            width = height * ratio
          } else {
            height = width / ratio
          }
          canvas.width = 300
          canvas.height = 400
        } else {
          canvas.width = Math.min(width, 800)
          canvas.height = Math.min(height, 600)
        }

        // Draw and crop image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        // Convert to blob and create URL
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob)
              onImageChange(url)
              setIsModalOpen(false)
              setSelectedImage(null)
            }
          },
          "image/jpeg",
          0.9,
        )
      }
      img.src = selectedImage
    } catch (error) {
      console.error("Erro ao processar imagem:", error)
      alert("Erro ao processar a imagem. Tente novamente.")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <>
      <div className="relative group">
        {currentImage ? (
          <div className="relative">
            <Image
              src={currentImage || "/placeholder.svg"}
              alt="Preview"
              width={aspectRatio === "book" ? 120 : 160}
              height={aspectRatio === "book" ? 160 : 160}
              className="rounded-lg object-cover border-2 border-border"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs"
              >
                <Camera className="h-3 w-3 mr-1" />
                Alterar
              </Button>
            </div>
          </div>
        ) : (
          <div
            className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-1">Clique para adicionar foto</p>
            <p className="text-xs text-muted-foreground">PNG, JPG até {maxSize}MB</p>
          </div>
        )}
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              Editar Imagem
              <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {selectedImage && (
              <div className="text-center">
                <Image
                  src={selectedImage || "/placeholder.svg"}
                  alt="Preview"
                  width={300}
                  height={300}
                  className="rounded-lg object-cover mx-auto border"
                />
              </div>
            )}

            <canvas ref={canvasRef} className="hidden" />

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => setIsModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="button" className="flex-1" onClick={processImage} disabled={isProcessing}>
                {isProcessing ? "Processando..." : "Confirmar"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
