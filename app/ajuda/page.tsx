"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HelpCircle, Search, BookOpen, MessageSquare, Users, Shield } from "lucide-react"
import { useState } from "react"

export default function AjudaPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const faqCategories = [
    {
      icon: BookOpen,
      title: "Trocas de Livros",
      items: [
        {
          question: "Como funciona o sistema de trocas?",
          answer:
            "Você pode navegar pelos livros disponíveis, solicitar uma troca oferecendo um dos seus livros em troca. O proprietário pode aceitar ou rejeitar sua solicitação.",
        },
        {
          question: "Como adiciono meus livros para troca?",
          answer:
            "Vá para a seção 'Trocas' e clique em 'Adicionar Meu Livro'. Preencha as informações do livro, adicione uma foto e defina o estado de conservação.",
        },
        {
          question: "Posso cancelar uma troca?",
          answer:
            "Sim, você pode cancelar uma troca antes que ela seja concluída. Vá para 'Minhas Trocas' e clique em 'Cancelar' na troca desejada.",
        },
        {
          question: "Como avalio uma troca concluída?",
          answer:
            "Após concluir uma troca, você pode avaliar a experiência dando uma nota de 1 a 5 estrelas e deixando um comentário opcional.",
        },
      ],
    },
    {
      icon: MessageSquare,
      title: "Chat e Comunicação",
      items: [
        {
          question: "Como funciona o chat da comunidade?",
          answer:
            "O chat possui diferentes salas temáticas onde você pode discutir sobre livros, gêneros específicos e participar de conversas da comunidade.",
        },
        {
          question: "Posso conversar diretamente com outro usuário?",
          answer:
            "Atualmente, as conversas acontecem nas salas públicas. Para combinar detalhes de trocas, use as mensagens do sistema de trocas.",
        },
        {
          question: "Como denuncio comportamento inadequado no chat?",
          answer:
            "Use o botão de denúncia disponível nas mensagens ou perfis de usuários. Nossa equipe de moderação analisará o caso.",
        },
      ],
    },
    {
      icon: Users,
      title: "Perfil e Gamificação",
      items: [
        {
          question: "Como funciona o sistema de pontuação?",
          answer:
            "Você ganha pontos por atividades como trocar livros, receber likes, participar do chat e completar conquistas. Os pontos determinam seu nível na comunidade.",
        },
        {
          question: "O que são as conquistas?",
          answer:
            "Conquistas são marcos que você pode desbloquear realizando atividades específicas, como fazer sua primeira troca ou receber muitos likes.",
        },
        {
          question: "Como edito meu perfil?",
          answer:
            "Vá para 'Meu Perfil' e clique no botão 'Editar Perfil'. Você pode alterar suas informações pessoais, foto e preferências.",
        },
      ],
    },
    {
      icon: Shield,
      title: "Segurança e Privacidade",
      items: [
        {
          question: "Meus dados estão seguros?",
          answer:
            "Sim, levamos a segurança dos dados muito a sério. Suas informações pessoais são protegidas e não são compartilhadas com terceiros.",
        },
        {
          question: "Como denuncio um usuário ou conteúdo inadequado?",
          answer:
            "Use o botão de denúncia disponível nos perfis, livros ou mensagens. Nossa equipe de moderação analisará todas as denúncias.",
        },
        {
          question: "Posso bloquear um usuário?",
          answer:
            "Atualmente, você pode denunciar usuários problemáticos. Nossa equipe tomará as medidas necessárias, incluindo suspensão ou banimento se necessário.",
        },
      ],
    },
  ]

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          searchQuery === "" ||
          item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.items.length > 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container px-4 py-8 pt-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-2">
              <HelpCircle className="h-10 w-10 text-primary" />
              Central de Ajuda
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Encontre respostas para suas dúvidas sobre o BiblioTech
            </p>

            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por dúvidas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-8">
            {filteredCategories.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Nenhum resultado encontrado</h3>
                  <p className="text-muted-foreground">
                    Tente buscar com outras palavras-chave ou navegue pelas categorias abaixo.
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredCategories.map((category, categoryIndex) => (
                <Card key={categoryIndex}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <category.icon className="h-6 w-6 text-primary" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.items.map((item, itemIndex) => (
                        <AccordionItem key={itemIndex} value={`item-${categoryIndex}-${itemIndex}`}>
                          <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <Card className="mt-12">
            <CardContent className="text-center py-12">
              <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Não encontrou sua resposta?</h3>
              <p className="text-muted-foreground mb-6">Entre em contato conosco e teremos prazer em ajudar!</p>
              <Button>Entrar em Contato</Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
