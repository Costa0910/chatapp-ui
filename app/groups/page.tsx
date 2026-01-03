"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Plus, Crown } from "lucide-react"
import { mockConversations, formatRelativeTime } from "@/lib/mock-data"
import Link from "next/link"

export default function GroupsPage() {
  const myGroups = mockConversations.filter((c) => c.isGroup)

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container max-w-6xl mx-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Groups</h1>
              <p className="text-muted-foreground mt-1">Manage your group conversations</p>
            </div>
            <Button asChild>
              <Link href="/groups/create">
                <Plus className="h-4 w-4 mr-2" />
                Create Group
              </Link>
            </Button>
          </div>

          {/* Groups Tabs */}
          <Tabs defaultValue="my-groups" className="space-y-6">
            <TabsList>
              <TabsTrigger value="my-groups">My Groups</TabsTrigger>
              <TabsTrigger value="discover">Discover</TabsTrigger>
            </TabsList>

            <TabsContent value="my-groups" className="space-y-4">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myGroups.map((group) => (
                  <Card key={group.id} className="overflow-hidden hover:border-primary/50 transition-colors">
                    <CardContent className="p-0">
                      <Link href={`/chats/${group.id}`}>
                        <div className="aspect-video bg-primary/10 flex items-center justify-center">
                          <Users className="h-12 w-12 text-primary" />
                        </div>
                        <div className="p-4 space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-lg">{group.name}</h3>
                              <Crown className="h-4 w-4 text-primary" />
                            </div>
                            <p className="text-sm text-muted-foreground">{group.memberCount} members</p>
                          </div>
                          {group.lastMessage && (
                            <div className="text-sm">
                              <p className="text-muted-foreground truncate">{group.lastMessage.content}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {formatRelativeTime(group.lastMessage.timestamp)}
                              </p>
                            </div>
                          )}
                          {group.unreadCount > 0 && <Badge variant="default">{group.unreadCount} new messages</Badge>}
                        </div>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="discover" className="space-y-4">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Tech Enthusiasts", members: 156, description: "Discuss latest tech trends" },
                  { name: "Book Club", members: 89, description: "Monthly book discussions" },
                  { name: "Fitness & Health", members: 234, description: "Stay healthy together" },
                ].map((group, index) => (
                  <Card key={index} className="overflow-hidden hover:border-primary/50 transition-colors">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-primary/10 flex items-center justify-center">
                        <Users className="h-12 w-12 text-primary" />
                      </div>
                      <div className="p-4 space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg">{group.name}</h3>
                          <p className="text-sm text-muted-foreground">{group.members} members</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{group.description}</p>
                        <Button className="w-full">Join Group</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
