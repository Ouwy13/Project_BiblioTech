"use client"

import { BookOpen, Menu, Bell, Sparkles, LogIn } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  const isAdmin = user?.email === "jr3303361587@hotmail.com"

  return (
    <header className="fixed top-0 z-50 w-full glass border-b border-white/10 transition-all duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
          <div className="relative transition-transform duration-300 group-hover:scale-110">
            <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-primary transition-all duration-300 group-hover:rotate-12" />
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-accent absolute -top-1 -right-1 animate-bounce-gentle" />
          </div>
          <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
            BiblioTech
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {user ? (
            <>
              <Link
                href="/trocas"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
              >
                Livros
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              {isAdmin && (
                <Link
                  href="/ranking"
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                >
                  Ranking
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )}
              <Link
                href="/chat"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
              >
                Comunidade
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/ajuda"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
              >
                Ajuda
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/perfil"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
              >
                Meus Livros
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/trocas/minhas"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
              >
                Minhas Trocas
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </>
          ) : (
            <div className="text-sm text-muted-foreground animate-pulse-slow">Faça login para acessar o clube</div>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              {/* Notifications */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-white/10 transition-all duration-300 hover:scale-110 hover-glow h-9 w-9"
              >
                <Bell className="h-4 w-4 transition-transform duration-300 hover:rotate-12" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover-glow h-9 px-3"
                  >
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                      <AvatarFallback className="text-xs">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:block text-sm font-medium text-foreground">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass-card border-white/20 animate-scale-in">
                  <DropdownMenuItem asChild className="transition-colors duration-200 hover:bg-primary/10">
                    <Link href="/configuracoes">Configuração</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="transition-colors duration-200 hover:bg-destructive/10"
                  >
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                asChild
                className="hidden sm:flex transition-all duration-300 hover:scale-105 hover-lift text-sm px-3"
              >
                <Link href="/login">
                  <LogIn className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                  Entrar
                </Link>
              </Button>
              <Button
                className="hidden sm:flex bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 shadow-lg hover:shadow-primary/25 hover:scale-105 hover-glow text-sm px-4"
                asChild
              >
                <Link href="/cadastro">Cadastrar</Link>
              </Button>
            </>
          )}

          {/* Mobile Menu */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden hover:bg-white/10 transition-all duration-300 hover:scale-110 h-9 w-9"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-4 w-4 transition-transform duration-300 hover:rotate-90" />
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-white/10 glass">
          <div className="container mx-auto px-4 sm:px-6 py-4 space-y-3 max-w-7xl bg-transparent rounded-md opacity-100 text-transparent">
            {user ? (
              <>
                <nav className="flex flex-col space-y-1">
                  <Link
                    href="/trocas"
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Livros
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/ranking"
                      className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Ranking
                    </Link>
                  )}
                  <Link
                    href="/chat"
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Comunidade
                  </Link>
                  <Link
                    href="/ajuda"
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Ajuda
                  </Link>
                  <Link
                    href="/perfil"
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Meus Livros
                  </Link>
                  <Link
                    href="/trocas/minhas"
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Minhas Trocas
                  </Link>
                  <Link
                    href="/notificacoes"
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 py-3 px-2 rounded-md hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Notificações
                  </Link>
                </nav>
              </>
            ) : (
              <div className="flex flex-col space-y-3">
                <div className="text-sm text-muted-foreground text-center mb-2 px-2">
                  Faça login para acessar todas as funcionalidades
                </div>
                <Button variant="outline" asChild className="w-full bg-transparent transition-colors duration-200">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <LogIn className="h-4 w-4 mr-2" />
                    Entrar
                  </Link>
                </Button>
                <Button
                  className="w-full bg-gradient-to-r from-primary to-accent transition-colors duration-200"
                  asChild
                >
                  <Link href="/cadastro" onClick={() => setIsMenuOpen(false)}>
                    Cadastrar
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
