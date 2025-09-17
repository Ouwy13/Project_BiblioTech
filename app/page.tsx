import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookOpen, Users, ArrowRight, Sparkles, Zap, Heart, Star, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 animate-gradient" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-primary/30 rounded-full blur-3xl animate-float" />
            <div
              className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-accent/30 rounded-full blur-3xl animate-float"
              style={{ animationDelay: "3s" }}
            />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-7xl">
            <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
              <div className="flex justify-center mb-6 sm:mb-8 animate-scale-in">
                <div className="relative p-3 sm:p-4 glass rounded-2xl animate-glow hover-glow">
                  <BookOpen className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
                  <Sparkles className="h-4 w-4 sm:h-6 sm:w-6 text-accent absolute -top-1 -right-1 animate-bounce-gentle" />
                </div>
              </div>

              <div className="animate-fade-in animate-stagger-1">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
                  Bem-vindo ao{" "}
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] bg-clip-text text-transparent animate-text-shimmer">
                    BiblioTech
                  </span>
                </h1>
              </div>

              <div className="animate-slide-up animate-stagger-2">
                <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
                  Conecte-se com outros leitores da sua região, troque livros e descubra novas histórias. Uma comunidade
                  onde cada página compartilhada cria novas amizades.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-6 sm:pt-8 animate-fade-in animate-stagger-3 px-4 sm:px-0">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-xl shadow-2xl hover:shadow-primary/25 transition-all duration-500 hover:scale-105 hover-glow w-full sm:w-auto"
                  asChild
                >
                  <Link href="/cadastro">
                    Começar Agora
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="glass-card border-white/20 hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-500 hover:scale-105 bg-transparent hover-lift w-full sm:w-auto"
                  asChild
                >
                  <Link href="/trocas">Explorar Livros</Link>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pt-8 sm:pt-12 text-sm animate-fade-in animate-stagger-4 px-4 sm:px-0">
                <div className="flex items-center gap-2 hover-lift">
                  <Star className="h-4 w-4 text-accent animate-pulse-slow" />
                  <span>500+ Livros</span>
                </div>
                <div className="flex items-center gap-2 hover-lift">
                  <Users className="h-4 w-4 text-accent animate-pulse-slow" style={{ animationDelay: "1s" }} />
                  <span>150+ Leitores</span>
                </div>
                <div className="flex items-center gap-2 hover-lift">
                  <TrendingUp className="h-4 w-4 text-accent animate-pulse-slow" style={{ animationDelay: "2s" }} />
                  <span>300+ Trocas</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 lg:py-32 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-slide-up">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent animate-text-shimmer">
                Como Funciona
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in animate-stagger-1 px-4 sm:px-0">
                Três passos simples para começar a trocar livros e fazer parte da nossa comunidade
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              <Card className="glass-card border-white/10 hover:border-primary/30 transition-all duration-500 hover-lift group animate-slide-in-left animate-stagger-1">
                <CardContent className="p-6 sm:p-8 space-y-4 sm:space-y-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-xl flex items-center justify-center group-hover:animate-bounce-gentle">
                    <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-primary transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Lista de seus Livros</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    Adicione os livros que você tem e deseja trocar. Trocas na biblioteca virtual.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 hover:border-primary/30 transition-all duration-500 hover-lift group animate-fade-in animate-stagger-2">
                <CardContent className="p-6 sm:p-8 space-y-4 sm:space-y-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-xl flex items-center justify-center group-hover:animate-bounce-gentle">
                    <Users className="h-6 w-6 sm:h-7 sm:w-7 text-primary transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Encontre Trocas</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    Descubra livros disponíveis na sua região e conecte-se com outros leitores
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 hover:border-primary/30 transition-all duration-500 hover-lift group animate-slide-in-right animate-stagger-3">
                <CardContent className="p-6 sm:p-8 space-y-4 sm:space-y-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-xl flex items-center justify-center group-hover:animate-bounce-gentle">
                    <Zap className="h-6 w-6 sm:h-7 sm:w-7 text-primary transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Converse e Troque</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    Use nosso chat para combinar troca e discute suas leituras favoritas
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 hover:border-primary/30 transition-all duration-500 hover-lift group animate-slide-in-left animate-stagger-4 sm:col-span-2 lg:col-span-1">
                <CardContent className="p-6 sm:p-8 space-y-4 sm:space-y-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-xl flex items-center justify-center group-hover:animate-bounce-gentle">
                    <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-primary transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Experiência Premium</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    Interface elegante, notificações inteligentes e recursos exclusivos para membros.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 animate-gradient" />
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/2 w-64 h-64 sm:w-96 sm:h-96 bg-primary/40 rounded-full blur-3xl animate-float" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-7xl">
            <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
              <div className="flex justify-center mb-6 sm:mb-8 animate-scale-in">
                <div className="p-3 sm:p-4 glass rounded-2xl animate-glow hover-glow">
                  <Sparkles className="h-10 w-10 sm:h-12 sm:w-12 text-accent animate-bounce-gentle" />
                </div>
              </div>

              <div className="animate-fade-in animate-stagger-1">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent animate-text-shimmer">
                  Pronto para Começar?
                </h2>
              </div>

              <div className="animate-slide-up animate-stagger-2">
                <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed px-4 sm:px-0">
                  Junte-se à nossa comunidade de leitores e descubra seu próximo livro favorito.
                </p>
              </div>

              <div className="animate-fade-in animate-stagger-3 px-4 sm:px-0">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 rounded-xl shadow-2xl hover:shadow-primary/25 transition-all duration-500 hover:scale-105 hover-glow w-full sm:w-auto"
                  asChild
                >
                  <Link href="/cadastro">
                    Criar Conta Gratuita
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
