"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserAvatar } from "@/components/user-avatar"
import { CreateGroupDialog } from "@/components/create-group-dialog"
import { UserProfileModal } from "@/components/user-profile-modal"
import { MessageSquare, Users, UserPlus, Search } from "lucide-react"
import { mockConversations, mockNotifications, mockUsers, formatRelativeTime, currentUser } from "@/lib/mock-data"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function HomePage() {
  const unreadMessages = mockConversations.reduce((sum, conv) => sum + conv.unreadCount, 0)
  const unreadNotifications = mockNotifications.filter((n) => !n.isRead).length
  const onlineFollowers = mockUsers.filter((u) => u.status === "online" && u.isFollower).length

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const { toast } = useToast()

  const handleQuickAction = (action: string) => {
    toast({
      title: `${action} clicked`,
      description: "This feature is ready to use!",
    })
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen overflow-hidden">
        <AppSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="container max-w-6xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-balance">Welcome back, {currentUser.firstName}!</h1>
                <p className="text-muted-foreground mt-1">Here's what's happening with your conversations</p>
              </div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <UserAvatar user={currentUser} showStatus size="lg" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Your profile</p>
                </TooltipContent>
              </Tooltip>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Unread Messages</CardTitle>
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{unreadMessages}</div>
                    </CardContent>
                  </Card>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Click to view all messages</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Notifications</CardTitle>
                      <Badge variant="destructive">{unreadNotifications}</Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{unreadNotifications}</div>
                    </CardContent>
                  </Card>
                </TooltipTrigger>
                <TooltipContent>
                  <p>New notifications waiting for you</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Online Followers</CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{onlineFollowers}</div>
                    </CardContent>
                  </Card>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Followers currently online</p>
                </TooltipContent>
              </Tooltip>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-4 gap-3">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      className="h-auto py-4 flex-col gap-2"
                      onClick={() => handleQuickAction("Start Chat")}
                    >
                      <Link href="/chats">
                        <MessageSquare className="h-6 w-6" />
                        <span>Start Chat</span>
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Begin a new conversation</p>
                  </TooltipContent>
                </Tooltip>

                <CreateGroupDialog>
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
                    <Users className="h-6 w-6" />
                    <span>Create Group</span>
                  </Button>
                </CreateGroupDialog>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto py-4 flex-col gap-2 bg-transparent"
                      onClick={() => handleQuickAction("Find Users")}
                    >
                      <Link href="/search">
                        <Search className="h-6 w-6" />
                        <span>Find Users</span>
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Discover new people</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto py-4 flex-col gap-2 bg-transparent"
                      onClick={() => handleQuickAction("Invite Friends")}
                    >
                      <Link href="/profile">
                        <UserPlus className="h-6 w-6" />
                        <span>Invite Friends</span>
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Share ChatApp with friends</p>
                  </TooltipContent>
                </Tooltip>
              </CardContent>
            </Card>

            {/* Recent Conversations */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Conversations</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/chats">View All</Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockConversations.slice(0, 4).map((conv) => (
                  <Link
                    key={conv.id}
                    href={`/chats/${conv.id}`}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                  >
                    {conv.isGroup ? (
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                    ) : (
                      <UserAvatar user={conv.participants[0]} showStatus />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold truncate">
                          {conv.isGroup
                            ? conv.name
                            : `${conv.participants[0].firstName} ${conv.participants[0].lastName}`}
                        </p>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {conv.lastMessage && formatRelativeTime(conv.lastMessage.timestamp)}
                        </span>
                      </div>
                      {conv.lastMessage && (
                        <p className="text-sm text-muted-foreground truncate">{conv.lastMessage.content}</p>
                      )}
                    </div>
                    {conv.unreadCount > 0 && <Badge variant="default">{conv.unreadCount}</Badge>}
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Online Followers */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Online Now</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/followers">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {mockUsers
                    .filter((u) => u.status === "online" && u.isFollower)
                    .map((user) => (
                      <button
                        key={user.id}
                        onClick={() => setSelectedUserId(user.id)}
                        className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors"
                      >
                        <UserAvatar user={user} showStatus size="lg" />
                        <p className="text-sm font-medium text-center">{user.firstName}</p>
                      </button>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        {selectedUserId && (
          <UserProfileModal
            userId={selectedUserId}
            open={!!selectedUserId}
            onOpenChange={(open) => !open && setSelectedUserId(null)}
          />
        )}
      </div>
    </TooltipProvider>
  )
}
