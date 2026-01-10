"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { UserAvatar } from "@/components/user-avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockUsers, currentUser as mockCurrentUser } from "@/lib/mock-data"
import { Settings, MapPin, LinkIcon, Calendar, Users, UserCheck } from "lucide-react"
import Link from "next/link"
import { useAuthStore } from "@/stores/auth.store"
import { format } from "date-fns"

export default function ProfilePage() {
  const { user: realUser } = useAuthStore()
  const followers = mockUsers.filter((u) => u.isFollower)
  const following = mockUsers.filter((u) => u.isFollowing)

  // Merge real user data with mock fallback for display
  const displayUser = {
    firstName: realUser?.userName || mockCurrentUser.firstName, // Fallback to username if no first name
    lastName: "", // Real user DTO doesn't have last name yet
    username: realUser?.userName || mockCurrentUser.username,
    bio: realUser?.bio || mockCurrentUser.bio,
    avatarUrl: realUser?.profilePictureUrl || mockCurrentUser.avatarUrl,
    location: realUser?.location || "San Francisco, CA", // Fallback location
    website: realUser?.website || "example.com",
    joinedDate: realUser?.createdAt ? new Date(realUser.createdAt) : new Date(),
    followersCount: realUser?.followersCount ?? followers.length,
    followingCount: realUser?.followingCount ?? following.length,
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container max-w-4xl mx-auto p-6 space-y-6">
          {/* Profile Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6">
                <UserAvatar
                  user={{
                    ...mockCurrentUser,
                    avatarUrl: displayUser.avatarUrl,
                    username: displayUser.username,
                    firstName: displayUser.firstName,
                    lastName: displayUser.lastName
                  }}
                  showStatus
                  size="xl"
                  className="mx-auto md:mx-0"
                />
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-2xl font-bold">
                        {displayUser.firstName} {displayUser.lastName}
                      </h1>
                      <p className="text-muted-foreground">@{displayUser.username}</p>
                    </div>
                    <Button asChild>
                      <Link href="/profile/edit">
                        <Settings className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Link>
                    </Button>
                  </div>
                  {displayUser.bio && <p className="text-foreground">{displayUser.bio}</p>}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    {displayUser.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{displayUser.location}</span>
                      </div>
                    )}
                    {displayUser.website && (
                      <div className="flex items-center gap-1">
                        <LinkIcon className="h-4 w-4" />
                        <a href={displayUser.website.startsWith('http') ? displayUser.website : `https://${displayUser.website}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          {displayUser.website.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {format(displayUser.joinedDate, "MMMM yyyy")}</span>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <Link href="/followers" className="hover:underline">
                      <span className="font-bold text-foreground">{displayUser.followersCount}</span>
                      <span className="text-muted-foreground ml-1">Followers</span>
                    </Link>
                    <Link href="/following" className="hover:underline">
                      <span className="font-bold text-foreground">{displayUser.followingCount}</span>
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
