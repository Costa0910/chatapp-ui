import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { AuthInitializer } from "@/components/auth-initializer"
import { Providers } from "@/components/providers"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ChatApp",
  description: "ChatApp",
  icons: {
    icon: [
      {
        url: "/logo-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/logo-32x32.png",
        type: "image/png",
      },
    ],
    apple: "/logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_geist.className} ${_geistMono.className}`}>
        <Providers>
          <AuthInitializer />
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
