"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { UserAvatar } from "@/components/user-avatar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockNotifications, mockUsers, formatRelativeTime } from "@/lib/mock-data"
import { MessageSquare, UserPlus, Users, AtSign, CheckCheck, Filter } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

const notificationIcons = {
  message: MessageSquare,
  follow: UserPlus,
  follow_request: UserPlus,
  group_invite: Users,
  mention: AtSign,
}

export default function NotificationsPage() {
  const [filterType, setFilterType] = useState<string>("all")
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)
  const { toast } = useToast()

  const filteredNotifications = mockNotifications.filter((notification) => {
    if (showUnreadOnly && notification.isRead) return false
    if (filterType !== "all" && notification.type !== filterType) return false
    return true
  })

  const handleMarkAllRead = () => {
    toast({
      title: "All notifications marked as read",
      description: `${mockNotifications.filter((n) => !n.isRead).length} notifications were marked as read`,
    })
  }

  const handleAcceptFollow = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId)
    toast({
      title: "Follow request accepted",
      description: `${user?.firstName} ${user?.lastName} can now see your activity`,
    })
  }

  const handleDeclineFollow = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId)
    toast({
      title: "Follow request declined",
      description: `${user?.firstName}'s follow request was declined`,
      variant: "destructive",
    })
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container max-w-4xl mx-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Notifications</h1>
              <p className="text-muted-foreground mt-1">Stay updated with your activity</p>
            </div>
            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuCheckboxItem checked={showUnreadOnly} onCheckedChange={setShowUnreadOnly}>
                    Show unread only
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setFilterType("all")}>
                    {filterType === "all" && "✓ "}All notifications
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("message")}>
                    {filterType === "message" && "✓ "}Messages
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("follow")}>
                    {filterType === "follow" && "✓ "}Follows
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("follow_request")}>
                    {filterType === "follow_request" && "✓ "}Follow requests
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("mention")}>
                    {filterType === "mention" && "✓ "}Mentions
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="outline" onClick={handleMarkAllRead}>
                <CheckCheck className="h-4 w-4 mr-2" />
                Mark all as read
              </Button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="space-y-2">
            {filteredNotifications.map((notification) => {
              const Icon = notificationIcons[notification.type]
              const user = notification.userId ? mockUsers.find((u) => u.id === notification.userId) : null

              return (
                <Card
                  key={notification.id}
                  className={cn("p-4 transition-colors", !notification.isRead && "bg-accent/50 border-primary/20")}
                >
                  <div className="flex items-start gap-4">
                    {user ? (
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <div className="cursor-pointer">
                            <UserAvatar user={user} showStatus size="md" />
                          </div>
                        </HoverCardTrigger>
                        <HoverCardContent side="right" className="w-80">
                          <div className="flex gap-4">
                            <UserAvatar user={user} showStatus size="lg" />
                            <div className="flex-1 space-y-1">
                              <h4 className="font-semibold">
                                {user.firstName} {user.lastName}
                              </h4>
                              <p className="text-sm text-muted-foreground">@{user.username}</p>
                              {user.bio && <p className="text-sm">{user.bio}</p>}
                              <div className="flex gap-4 text-sm pt-2">
                                <div>
                                  <span className="font-bold">{user.followingCount}</span>
                                  <span className="text-muted-foreground ml-1">Following</span>
                                </div>
                                <div>
                                  <span className="font-bold">{user.followerCount}</span>
                                  <span className="text-muted-foreground ml-1">Followers</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </HoverCardContent>
                      </HoverCard>
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium mb-1">{notification.message}</p>
                      <p className="text-sm text-muted-foreground">{formatRelativeTime(notification.timestamp)}</p>
                    </div>
                    {!notification.isRead && (
                      <Badge variant="default" className="shrink-0">
                        New
                      </Badge>
                    )}
                  </div>
                  {notification.type === "follow_request" && notification.userId && (
                    <div className="flex gap-2 mt-3 ml-14">
                      <Button size="sm" onClick={() => handleAcceptFollow(notification.userId!)}>
                        Accept
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDeclineFollow(notification.userId!)}>
                        Decline
                      </Button>
                    </div>
                  )}
                  {(notification.conversationId || notification.userId) && notification.type !== "follow_request" && (
                    <div className="mt-3 ml-14">
                      <Button size="sm" variant="outline" asChild>
                        <Link
                          href={
                            notification.conversationId
                              ? `/chats/${notification.conversationId}`
                              : `/users/${notification.userId}`
                          }
                        >
                          View
                        </Link>
                      </Button>
                    </div>
                  )}
                </Card>
              )
            })}
            {filteredNotifications.length === 0 && (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No notifications to show</p>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
