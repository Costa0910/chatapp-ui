"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { UserAvatar } from "@/components/user-avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Search, Users, TrendingUp, UserPlus } from "lucide-react"
import { mockUsers, mockConversations } from "@/lib/mock-data"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { UserProfileModal } from "@/components/user-profile-modal"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const { toast } = useToast()

  const filteredUsers = mockUsers.filter((user) =>
    `${user.firstName} ${user.lastName} ${user.username}`.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredGroups = mockConversations.filter(
    (conv) => conv.isGroup && conv.name?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const suggestedUsers = mockUsers.filter((u) => !u.isFollowing).slice(0, 3)
  const popularGroups = mockConversations.filter((c) => c.isGroup).slice(0, 3)

  const handleFollow = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId)
    toast({
      title: "Following user",
      description: `You are now following ${user?.firstName} ${user?.lastName}`,
    })
  }

  const handleJoinGroup = (groupName: string) => {
    toast({
      title: "Joined group",
      description: `You have joined ${groupName}`,
    })
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen overflow-hidden">
        <AppSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="container max-w-4xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold">Discover</h1>
              <p className="text-muted-foreground mt-1">Find users and groups to connect with</p>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for users or groups..."
                className="pl-10 h-12 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Search Results / Discovery */}
            {searchQuery ? (
              <Tabs defaultValue="users" className="space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="users">Users ({filteredUsers.length})</TabsTrigger>
                  <TabsTrigger value="groups">Groups ({filteredGroups.length})</TabsTrigger>
                </TabsList>
                <TabsContent value="users" className="space-y-3">
                  {filteredUsers.map((user) => (
                    <Card key={user.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <HoverCard>
                            <HoverCardTrigger asChild>
                              <button
                                onClick={() => setSelectedUserId(user.id)}
                                className="flex items-center gap-3 flex-1 min-w-0 text-left hover:opacity-80 transition-opacity"
                              >
                                <UserAvatar user={user} showStatus size="lg" />
                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold">
                                    {user.firstName} {user.lastName}
                                  </p>
                                  <p className="text-sm text-muted-foreground">@{user.username}</p>
                                  {user.bio && (
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{user.bio}</p>
                                  )}
                                </div>
                              </button>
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
                          <div className="flex gap-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant={user.isFollowing ? "outline" : "default"}
                                  onClick={() => handleFollow(user.id)}
                                >
                                  {user.isFollowing ? "Following" : user.followRequestPending ? "Pending" : "Follow"}
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{user.isFollowing ? "Unfollow user" : "Follow user"}</p>
                              </TooltipContent>
                            </Tooltip>
                            <Button size="sm" variant="outline" asChild>
                              <Link href={`/chats`}>Message</Link>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {filteredUsers.length === 0 && (
                    <Card>
                      <CardContent className="p-12 text-center">
                        <p className="text-muted-foreground">No users found</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
                <TabsContent value="groups" className="space-y-3">
                  {filteredGroups.map((group) => (
                    <Card key={group.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                              <Users className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold">{group.name}</p>
                              <p className="text-sm text-muted-foreground">{group.memberCount} members</p>
                            </div>
                          </div>
                          <Button size="sm" onClick={() => handleJoinGroup(group.name || "group")}>
                            Join
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {filteredGroups.length === 0 && (
                    <Card>
                      <CardContent className="p-12 text-center">
                        <p className="text-muted-foreground">No groups found</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
              </Tabs>
            ) : (
              <div className="space-y-6">
                {/* Suggested Users */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <UserPlus className="h-5 w-5" />
                      Suggested Users
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {suggestedUsers.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                      >
                        <button
                          onClick={() => setSelectedUserId(user.id)}
                          className="flex items-center gap-3 flex-1 min-w-0 text-left"
                        >
                          <UserAvatar user={user} showStatus />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold truncate">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                          </div>
                        </button>
                        <Button size="sm" onClick={() => handleFollow(user.id)}>
                          Follow
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Popular Groups */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Popular Groups
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {popularGroups.map((group) => (
                      <div
                        key={group.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold truncate">{group.name}</p>
                            <p className="text-sm text-muted-foreground">{group.memberCount} members</p>
                          </div>
                          <Badge variant="secondary">Active</Badge>
                        </div>
                        <Button size="sm" onClick={() => handleJoinGroup(group.name || "group")}>
                          Join
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}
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
