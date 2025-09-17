"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useBooks } from "@/contexts/books-context"
import { useAuth } from "@/contexts/auth-context"
import { BookOpen, ArrowLeft, Sparkles } from "lucide-react"
import Link from "next/link"
import { ImageUpload } from "@/components/image-upload"

export default function AdicionarLivroPage() {
  const { addBook } = useBooks()
  const { user } = useAuth()
  const router = useRouter()

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    condition: "",
    description: "",
    location: "",
    image: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect if not logged in
  if (!user) {
    router.push("/login")
    return null
  }

  const genres = [
    "Literatura Brasileira",
    "Literatura Estrangeira",
    "Ficção Científica",
    "Romance",
    "Mistério",
    "Biografia",
    "História",
    "Filosofia",
    "Autoajuda",
    "Infantil",
    "Jovem Adulto",
    "Fantasia",
    "Terror",
    "Comédia",
    "Drama",
    "Poesia",
    "Ensaios",
    "Técnico",
    "Religioso",
    "Outros",
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const imageUrl =
        formData.image ||
        `/placeholder.svg?height=300&width=200&query=${encodeURIComponent(formData.title + " book cover")}`

      addBook({
        title: formData.title,
        author: formData.author,
        genre: formData.genre,
        condition: formData.condition as "novo" | "seminovo" | "usado",
        description: formData.description,
        image: imageUrl,
        ownerId: user.id,
        ownerName: user.name,
        ownerAvatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`,
        location: formData.location,
        available: true,
      })

      router.push("/trocas")
    } catch (error) {
      console.error("Erro ao adicionar livro:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleImageChange = (imageUrl: string) => {
    setFormData((prev) => ({ ...prev, image: imageUrl }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20 py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="mb-6 sm:mb-8">
            <Button variant="ghost" asChild className="mb-4 sm:mb-6 glass-card border-white/20 hover:bg-white/10">
              <Link href="/trocas">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para Trocas
              </Link>
            </Button>

            <div className="text-center mb-8 sm:mb-12 space-y-4 sm:space-y-6">
              <div className="flex justify-center">
                <div className="relative p-3 sm:p-4 glass rounded-2xl animate-glow">
                  <BookOpen className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-accent absolute -top-1 -right-1 animate-bounce-gentle" />
                </div>
              </div>
              <div className="space-y-2 sm:space-y-3">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Adicionar Livro
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
                  Compartilhe um livro com a comunidade e encontre novos leitores
                </p>
              </div>
            </div>
          </div>

          <Card className="glass-card border-white/10 shadow-2xl">
            <CardHeader className="space-y-2 sm:space-y-4 pb-4 sm:pb-6">
              <CardTitle className="text-lg sm:text-xl font-semibold">Informações do Livro</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Preencha os dados do livro que você deseja disponibilizar para troca
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 sm:space-y-8 px-4 sm:px-6 pb-6 sm:pb-8">
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                <div className="space-y-3 sm:space-y-4">
                  <Label className="text-sm font-medium">Foto da Capa</Label>
                  <div className="flex justify-center">
                    <ImageUpload
                      currentImage={formData.image}
                      onImageChange={handleImageChange}
                      aspectRatio="book"
                      maxSize={3}
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center">
                    Adicione uma foto da capa do livro para atrair mais interessados
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      placeholder="Nome do livro"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="author">Autor *</Label>
                    <Input
                      id="author"
                      value={formData.author}
                      onChange={(e) => handleInputChange("author", e.target.value)}
                      placeholder="Nome do autor"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="genre">Gênero *</Label>
                    <Select value={formData.genre} onValueChange={(value) => handleInputChange("genre", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o gênero" />
                      </SelectTrigger>
                      <SelectContent>
                        {genres.map((genre) => (
                          <SelectItem key={genre} value={genre}>
                            {genre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="condition">Estado *</Label>
                    <Select value={formData.condition} onValueChange={(value) => handleInputChange("condition", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Estado do livro" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="novo">Novo</SelectItem>
                        <SelectItem value="seminovo">Seminovo</SelectItem>
                        <SelectItem value="usado">Usado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Localização *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    placeholder="Cidade, Estado (ex: São Paulo, SP)"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Conte um pouco sobre o livro, seu estado, por que está disponibilizando..."
                    rows={4}
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => router.back()}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={
                      isSubmitting ||
                      !formData.title ||
                      !formData.author ||
                      !formData.genre ||
                      !formData.condition ||
                      !formData.location
                    }
                  >
                    {isSubmitting ? "Adicionando..." : "Adicionar Livro"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
