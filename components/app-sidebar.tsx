"use client"

import { MessageSquare, Home, Users, Search, Bell, Settings, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { mockNotifications } from "@/lib/mock-data"
import { useMyConversations } from "@/hooks/use-chats"

const navigation = [
  { name: "Home", href: "/home", icon: Home },
  { name: "Chats", href: "/chats", icon: MessageSquare, badge: 15 },
  { name: "Groups", href: "/groups", icon: Users },
  { name: "Search", href: "/search", icon: Search },
  {
    name: "Notifications",
    href: "/notifications",
    icon: Bell,
    badge: mockNotifications.filter((n) => !n.isRead).length,
  },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  // Real unread count for Chats
  const { data: conversations } = useMyConversations()
  const unreadChatsCount = conversations?.items?.reduce((acc, conv) => acc + (conv.unreadCount || 0), 0) || 0

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col">
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/home" className="flex items-center gap-2">
          <MessageSquare className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">ChatApp</span>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")

          // Override badge for Chats
          let badgeCount = item.badge;
          if (item.name === "Chats") {
            badgeCount = unreadChatsCount;
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center justify-between gap-3 px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50",
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </div>
              {badgeCount !== undefined && badgeCount > 0 && (
                <Badge variant="default" className="h-5 min-w-5 flex items-center justify-center px-1.5">
                  {badgeCount}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
