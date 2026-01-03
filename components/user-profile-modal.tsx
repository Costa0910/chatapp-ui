"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserAvatar } from "@/components/user-avatar"
import { mockUsers } from "@/lib/mock-data"
import { MessageSquare, UserPlus, UserMinus, MoreVertical, MapPin, Calendar, Link2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface UserProfileModalProps {
  userId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UserProfileModal({ userId, open, onOpenChange }: UserProfileModalProps) {
  const user = mockUsers.find((u) => u.id === userId)
  const [isFollowing, setIsFollowing] = useState(user?.isFollowing || false)
  const { toast } = useToast()

  if (!user) return null

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
    toast({
      title: isFollowing ? "Unfollowed" : "Following",
      description: isFollowing
        ? `You unfollowed ${user.firstName} ${user.lastName}`
        : `You are now following ${user.firstName} ${user.lastName}`,
    })
  }

  const handleMessage = () => {
    toast({
      title: "Opening chat",
      description: `Starting a conversation with ${user.firstName}...`,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0">
        {/* Cover & Profile Image */}
        <div className="relative h-32 bg-gradient-to-r from-primary/20 to-primary/10">
          <div className="absolute -bottom-12 left-6">
            <UserAvatar user={user} showStatus size="xl" className="ring-4 ring-background" />
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex justify-end gap-2 px-6 pt-2">
          <Button variant="outline" size="sm" onClick={handleMessage}>
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
          <Button variant={isFollowing ? "outline" : "default"} size="sm" onClick={handleFollow}>
            {isFollowing ? <UserMinus className="h-4 w-4 mr-2" /> : <UserPlus className="h-4 w-4 mr-2" />}
            {isFollowing ? "Unfollow" : "Follow"}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Share profile</DropdownMenuItem>
              <DropdownMenuItem>Copy profile link</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Block user</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Profile Info */}
        <div className="px-6 pt-8 pb-4 space-y-4">
          <div>
            <h2 className="text-2xl font-bold">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-muted-foreground">@{user.username}</p>
          </div>

          {user.bio && <p className="text-sm">{user.bio}</p>}

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {user.location && (
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {user.location}
              </div>
            )}
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Joined {new Date(user.joinedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </div>
            {user.website && (
              <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-primary"
              >
                <Link2 className="h-4 w-4" />
                Website
              </a>
            )}
          </div>

          <div className="flex gap-4 text-sm">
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

        <Separator />

        {/* Tabs */}
        <Tabs defaultValue="about" className="px-6 pb-6">
          <TabsList className="w-full">
            <TabsTrigger value="about" className="flex-1">
              About
            </TabsTrigger>
            <TabsTrigger value="mutual" className="flex-1">
              Mutual Friends
            </TabsTrigger>
            <TabsTrigger value="groups" className="flex-1">
              Groups
            </TabsTrigger>
          </TabsList>
          <TabsContent value="about" className="space-y-3 mt-4">
            <div>
              <h4 className="text-sm font-semibold mb-2">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {["Technology", "Design", "Photography", "Travel"].map((interest) => (
                  <Badge key={interest} variant="secondary">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="mutual" className="mt-4">
            <div className="grid grid-cols-3 gap-3">
              {mockUsers.slice(0, 6).map((mutualUser) => (
                <div key={mutualUser.id} className="flex flex-col items-center gap-2 p-3 rounded-lg bg-accent/50">
                  <UserAvatar user={mutualUser} size="md" />
                  <p className="text-xs font-medium text-center truncate w-full">{mutualUser.firstName}</p>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="groups" className="mt-4">
            <p className="text-sm text-muted-foreground text-center py-8">No shared groups</p>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
