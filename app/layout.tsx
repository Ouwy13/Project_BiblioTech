import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { BooksProvider } from "@/contexts/books-context"
import { ChatProvider } from "@/contexts/chat-context"
import { GamificationProvider } from "@/contexts/gamification-context"
import { TradesProvider } from "@/contexts/trades-context"
import { NotificationsProvider } from "@/contexts/notifications-context"
import { AdminProvider } from "@/contexts/admin-context"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "BiblioTech",
  description: "Conectando leitores através da troca de livros",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`font-sans antialiased ${inter.variable} ${spaceGrotesk.variable}`}>
        <AuthProvider>
          <AdminProvider>
            <GamificationProvider>
              <NotificationsProvider>
                <BooksProvider>
                  <TradesProvider>
                    <ChatProvider>{children}</ChatProvider>
                  </TradesProvider>
                </BooksProvider>
              </NotificationsProvider>
            </GamificationProvider>
          </AdminProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
