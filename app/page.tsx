"use client"

import { Button } from "@/components/ui/button"
import { MessageSquare, Users, Search, Shield } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">ChatApp</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Connect, Chat, Collaborate</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          A modern messaging platform designed for seamless communication. Real-time chats, group conversations, and
          social connectivity all in one place.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/register">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/home">View Demo</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <MessageSquare className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-Time Messaging</h3>
            <p className="text-muted-foreground">Instant message delivery with read receipts and typing indicators</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <Users className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Group Chats</h3>
            <p className="text-muted-foreground">Create groups, manage members, and collaborate with your team</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <Search className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">User Discovery</h3>
            <p className="text-muted-foreground">Find and connect with users, follow friends, and build your network</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <Shield className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Privacy Controls</h3>
            <p className="text-muted-foreground">Complete control over your privacy with customizable settings</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>&copy; 2026 ChatApp. Built for seamless communication.</p>
        </div>
      </footer>
    </div>
  )
}
