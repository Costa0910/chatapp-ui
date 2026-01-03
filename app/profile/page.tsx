"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { UserAvatar } from "@/components/user-avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { currentUser, mockUsers } from "@/lib/mock-data"
import { Settings, MapPin, LinkIcon, Calendar, Users, UserCheck } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const followers = mockUsers.filter((u) => u.isFollower)
  const following = mockUsers.filter((u) => u.isFollowing)

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container max-w-4xl mx-auto p-6 space-y-6">
          {/* Profile Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6">
                <UserAvatar user={currentUser} showStatus size="xl" className="mx-auto md:mx-0" />
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-2xl font-bold">
                        {currentUser.firstName} {currentUser.lastName}
                      </h1>
                      <p className="text-muted-foreground">@{currentUser.username}</p>
                    </div>
                    <Button asChild>
                      <Link href="/profile/edit">
                        <Settings className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Link>
                    </Button>
                  </div>
                  {currentUser.bio && <p className="text-foreground">{currentUser.bio}</p>}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>San Francisco, CA</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <LinkIcon className="h-4 w-4" />
                      <a href="https://example.com" className="text-primary hover:underline">
                        example.com
                      </a>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined January 2026</span>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <Link href="/followers" className="hover:underline">
                      <span className="font-bold text-foreground">{followers.length}</span>
                      <span className="text-muted-foreground ml-1">Followers</span>
                    </Link>
                    <Link href="/following" className="hover:underline">
                      <span className="font-bold text-foreground">{following.length}</span>
                      <span className="text-muted-foreground ml-1">Following</span>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Tabs */}
          <Tabs defaultValue="followers" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="followers">Followers</TabsTrigger>
              <TabsTrigger value="following">Following</TabsTrigger>
            </TabsList>
            <TabsContent value="followers" className="space-y-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Your Followers
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {followers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                    >
                      <Link href={`/users/${user.id}`} className="flex items-center gap-3 flex-1 min-w-0">
                        <UserAvatar user={user} showStatus />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                        </div>
                      </Link>
                      <Button size="sm" variant={user.isFollowing ? "outline" : "default"}>
                        {user.isFollowing ? (
                          <>
                            <UserCheck className="h-4 w-4 mr-1" />
                            Following
                          </>
                        ) : (
                          "Follow Back"
                        )}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="following" className="space-y-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="h-5 w-5" />
                    You're Following
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {following.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                    >
                      <Link href={`/users/${user.id}`} className="flex items-center gap-3 flex-1 min-w-0">
                        <UserAvatar user={user} showStatus />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                        </div>
                      </Link>
                      <Button size="sm" variant="outline">
                        Unfollow
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
