import { BookOpen, Sparkles, Instagram } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-accent absolute -top-1 -right-1 animate-pulse" />
              </div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                BiblioTech
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-sm">
              Conectando leitores e promovendo o compartilhamento de conhecimento através da troca inteligente de
              livros.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Conecte-se</h3>
            <div className="space-y-2 sm:space-y-3 text-sm">
              <Link
                href="https://www.instagram.com/jos_fx777/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-200 py-1 hover:translate-x-1 group"
              >
                <Instagram className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                <span>Dev Front @jos_fx777</span>
              </Link>
              <Link
                href="https://www.instagram.com/weslenoliveiraaa/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-200 py-1 hover:translate-x-1 group"
              >
                <Instagram className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                <span>Dev Back @weslenoliveiraaa</span>
              </Link>
              <Link
                href="https://www.instagram.com/tec.informatica.internet/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-200 py-1 hover:translate-x-1 group"
              >
                <Instagram className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                <span>@tec.informatica.internet</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 lg:mt-12 pt-6 lg:pt-8 text-center text-xs sm:text-sm text-muted-foreground">
          <p>Sala de Técnico de Informática para Internet 204</p>
        </div>
      </div>
    </footer>
  )
}
