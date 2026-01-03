"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { UserAvatar } from "@/components/user-avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Search,
  MoreVertical,
  Send,
  Smile,
  Paperclip,
  Phone,
  Video,
  Info,
  Users,
  Check,
  CheckCheck,
} from "lucide-react"
import {
  mockConversations,
  mockMessages,
  mockUsers,
  formatRelativeTime,
  formatMessageTime,
  currentUser,
  type Conversation,
} from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import data from "@emoji-mart/data"
import Picker from "@emoji-mart/react"

export default function ChatsPage() {
  const [activeConversation, setActiveConversation] = useState<Conversation>(mockConversations[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const { toast } = useToast()

  const filteredConversations = mockConversations.filter((conv) => {
    const name = conv.isGroup ? conv.name : `${conv.participants[0].firstName} ${conv.participants[0].lastName}`
    return name.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      toast({
        title: "Message sent",
        description: "Your message has been delivered",
      })
      setMessageInput("")
      setIsTyping(false)
    }
  }

  const handleTyping = (value: string) => {
    setMessageInput(value)
    if (value.length > 0 && !isTyping) {
      setIsTyping(true)
    } else if (value.length === 0 && isTyping) {
      setIsTyping(false)
    }
  }

  const handleDeleteConversation = () => {
    toast({
      title: "Conversation deleted",
      description: "The conversation has been removed",
      variant: "destructive",
    })
    setShowDeleteDialog(false)
  }

  const handleMuteNotifications = () => {
    toast({
      title: "Notifications muted",
      description: "You won't receive notifications from this conversation",
    })
  }

  const handleEmojiSelect = (emoji: any) => {
    setMessageInput((prev) => prev + emoji.native)
    setShowEmojiPicker(false)
  }

  const handleFileAttach = () => {
    toast({
      title: "File picker",
      description: "Select a file to attach to your message",
    })
  }

  const handleVoiceCall = () => {
    toast({
      title: "Starting voice call",
      description: `Calling ${activeConversation.isGroup ? activeConversation.name : activeConversation.participants[0].firstName}...`,
    })
  }

  const handleVideoCall = () => {
    toast({
      title: "Starting video call",
      description: `Connecting to ${activeConversation.isGroup ? activeConversation.name : activeConversation.participants[0].firstName}...`,
    })
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />

      <div className="flex-1 flex">
        {/* Conversations List */}
        <div className="w-80 border-r border-border flex flex-col bg-card">
          {/* Search Header */}
          <div className="p-4 border-b border-border space-y-3">
            <h2 className="text-xl font-bold">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Conversations */}
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {filteredConversations.map((conv) => {
                const isActive = activeConversation.id === conv.id
                const name = conv.isGroup
                  ? conv.name
                  : `${conv.participants[0].firstName} ${conv.participants[0].lastName}`

                return (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversation(conv)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left",
                      isActive ? "bg-accent" : "hover:bg-accent/50",
                    )}
                  >
                    {conv.isGroup ? (
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                    ) : (
                      <UserAvatar user={conv.participants[0]} showStatus size="lg" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-semibold truncate">{name}</p>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {conv.lastMessage && formatRelativeTime(conv.lastMessage.timestamp)}
                        </span>
                      </div>
                      {conv.lastMessage && (
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={cn(
                              "text-sm truncate",
                              conv.unreadCount > 0 ? "text-foreground font-medium" : "text-muted-foreground",
                            )}
                          >
                            {conv.lastMessage.content}
                          </p>
                          {conv.unreadCount > 0 && (
                            <Badge
                              variant="default"
                              className="shrink-0 h-5 min-w-5 flex items-center justify-center px-1.5"
                            >
                              {conv.unreadCount}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Active Chat View */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="h-16 border-b border-border px-6 flex items-center justify-between bg-card">
            <div className="flex items-center gap-3">
              {activeConversation.isGroup ? (
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
              ) : (
                <UserAvatar user={activeConversation.participants[0]} showStatus />
              )}
              <div>
                <h3 className="font-semibold">
                  {activeConversation.isGroup
                    ? activeConversation.name
                    : `${activeConversation.participants[0].firstName} ${activeConversation.participants[0].lastName}`}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {activeConversation.isGroup
                    ? `${activeConversation.memberCount} members`
                    : activeConversation.participants[0].status === "online"
                      ? "Online"
                      : `Last seen ${formatRelativeTime(activeConversation.participants[0].lastSeen || new Date())}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={handleVoiceCall}>
                <Phone className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleVideoCall}>
                <Video className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Info className="h-5 w-5" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Search in conversation</DropdownMenuItem>
                  <DropdownMenuItem onClick={handleMuteNotifications}>Mute notifications</DropdownMenuItem>
                  <DropdownMenuItem>View profile</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive" onClick={() => setShowDeleteDialog(true)}>
                    Delete conversation
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-4 max-w-4xl mx-auto">
              {/* Date divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="h-px bg-border flex-1" />
                <span className="text-xs text-muted-foreground font-medium">Today</span>
                <div className="h-px bg-border flex-1" />
              </div>

              {mockMessages.map((message) => {
                const sender =
                  message.senderId === currentUser.id
                    ? currentUser
                    : mockUsers.find((u) => u.id === message.senderId) || activeConversation.participants[0]
                const isOwnMessage = message.senderId === currentUser.id

                return (
                  <div key={message.id} className={cn("flex gap-3", isOwnMessage ? "flex-row-reverse" : "flex-row")}>
                    {!isOwnMessage && activeConversation.isGroup && (
                      <UserAvatar user={sender} size="sm" className="mt-1" />
                    )}
                    <div className={cn("flex flex-col gap-1", isOwnMessage ? "items-end" : "items-start")}>
                      {!isOwnMessage && activeConversation.isGroup && (
                        <span className="text-xs font-medium text-muted-foreground px-3">{sender.firstName}</span>
                      )}
                      <div
                        className={cn(
                          "px-4 py-2 rounded-2xl max-w-md",
                          isOwnMessage ? "bg-primary text-primary-foreground" : "bg-muted",
                        )}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                      <div className="flex items-center gap-1 px-3">
                        <span className="text-xs text-muted-foreground">{formatMessageTime(message.timestamp)}</span>
                        {isOwnMessage &&
                          (message.isRead ? (
                            <CheckCheck className="h-3 w-3 text-primary" />
                          ) : (
                            <Check className="h-3 w-3 text-muted-foreground" />
                          ))}
                      </div>
                    </div>
                  </div>
                )
              })}

              {/* Typing indicator */}
              {activeConversation.participants[0].status === "online" && (
                <div className="flex items-center gap-3">
                  <UserAvatar user={activeConversation.participants[0]} size="sm" />
                  <div className="bg-muted px-4 py-2 rounded-2xl">
                    <div className="flex gap-1">
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="border-t border-border p-4 bg-card">
            <div className="max-w-4xl mx-auto flex items-end gap-3">
              <div className="flex-1 flex items-end gap-2 bg-secondary rounded-lg px-4 py-3">
                <Popover open={showEmojiPicker} onOpenChange={setShowEmojiPicker}>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <Smile className="h-5 w-5" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent side="top" align="start" className="w-auto p-0 border-0">
                    <Picker data={data} onEmojiSelect={handleEmojiSelect} theme="dark" />
                  </PopoverContent>
                </Popover>
                <Input
                  placeholder="Type a message..."
                  className="border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={messageInput}
                  onChange={(e) => handleTyping(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
                <Button variant="ghost" size="icon" className="shrink-0" onClick={handleFileAttach}>
                  <Paperclip className="h-5 w-5" />
                </Button>
              </div>
              <Button
                size="icon"
                className="h-12 w-12 shrink-0"
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete conversation?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete your conversation history with{" "}
              {activeConversation.isGroup
                ? activeConversation.name
                : `${activeConversation.participants[0].firstName} ${activeConversation.participants[0].lastName}`}
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConversation}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
