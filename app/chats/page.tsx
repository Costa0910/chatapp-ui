"use client"
import { useState, useEffect, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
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
  MessageSquare,
} from "lucide-react"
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

// Hooks & Services
import { useMyConversations } from "@/hooks/use-chats"
import { useConversationMessages, useSendMessage } from "@/hooks/use-messages"
import { useAuthStore } from "@/stores/auth.store"
import { useChatUIStore } from "@/stores/chat-ui.store"
import { useTyping } from "@/hooks/use-typing"
import { useRealtime } from "@/hooks/use-realtime"
import { formatDistanceToNow } from "date-fns"
import { ConversationDto } from "@/api"

export default function ChatsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const conversationId = searchParams.get("id")

  const { user: currentUser } = useAuthStore()
  const { data: conversations, isLoading: isLoadingConversations } = useMyConversations()
  const { data: messagesPage, fetchNextPage, hasNextPage } = useConversationMessages(conversationId || "")
  const { mutate: sendMessage } = useSendMessage(conversationId || "")
  const { reportTyping } = useTyping(conversationId || "")
  const { typingUsers } = useChatUIStore()

  // Ensure realtime connection is active
  useRealtime()

  const activeConversation = conversations?.items?.find((c: ConversationDto) => c.id === conversationId)
  const messages = messagesPage ? messagesPage.pages.flatMap(p => p).reverse() : []
  const currentTypingUsers = conversationId ? typingUsers[conversationId] || [] : []

  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const { toast } = useToast()
  const scrollRef = useRef<HTMLDivElement>(null)

  const filteredConversations: ConversationDto[] = conversations?.items?.filter((conv: ConversationDto) => {
    // Search filter
    if (!searchQuery) return true;

    const title = conv.title || "";
    const participantNames = conv.members?.map(m => m.userName).join(" ") || "";

    return title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      participantNames.toLowerCase().includes(searchQuery.toLowerCase());
  }) || []

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, currentTypingUsers]);

  const handleConversationSelect = (id: string) => {
    router.push(`/chats?id=${id}`)
    setMessageInput("")
  }

  const handleSendMessage = () => {
    if (messageInput.trim() && conversationId) {
      sendMessage(messageInput)
      setMessageInput("")
    }
  }

  const handleTyping = (value: string) => {
    setMessageInput(value)
    if (conversationId) {
      reportTyping()
    }
  }

  // Helper to format time
  const formatTime = (dateStr?: string) => {
    if (!dateStr) return "";
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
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

  const handleVoiceCall = () => { }
  const handleVideoCall = () => { }

  if (!currentUser) return null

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
              {isLoadingConversations && <div className="p-4 text-muted-foreground text-center">Loading chats...</div>}
              {filteredConversations.map((conv) => {
                const isActive = conversationId === conv.id
                // Determine display name/avatar
                // For direct chats, we want the OTHER person. For groups, use group info.
                const isGroup = conv.type === 'Group' || (conv.members && conv.members?.length > 2);
                // Simple logic: if group, use title. If 1-on-1, use other member.
                // If API returns title for 1-1 as null, we find the other participant.

                let displayName = conv.title || "Chat"
                let displayAvatar = null // Use first member if needed

                // If it looks like a DM and title represents two people or is empty, find the other user
                if (!isGroup && conv.members) {
                  const other = conv.members.find(m => m.id !== currentUser.id)
                  if (other) {
                    displayName = other.userName || "User"
                    displayAvatar = other
                  }
                }

                return (
                  <button
                    key={conv.id}
                    onClick={() => handleConversationSelect(conv.id!)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left",
                      isActive ? "bg-accent" : "hover:bg-accent/50",
                    )}
                  >
                    {/* Avatar Logic */}
                    {isGroup ? (
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                    ) : (
                      <UserAvatar user={displayAvatar as any || currentUser} showStatus size="lg" />
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-semibold truncate">{displayName}</p>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {formatTime(conv.lastMessageAt || conv.createdAt)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={cn(
                            "text-sm truncate",
                            (conv.unreadCount || 0) > 0 ? "text-foreground font-medium" : "text-muted-foreground",
                          )}
                        >
                          {/* Last message preview */}
                          {conv.lastMessage?.content || "No messages yet"}
                        </p>
                        {(conv.unreadCount || 0) > 0 && (
                          <Badge
                            variant="default"
                            className="shrink-0 h-5 min-w-5 flex items-center justify-center px-1.5"
                          >
                            {conv.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Active Chat View */}
        {conversationId && activeConversation ? (
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="h-16 border-b border-border px-6 flex items-center justify-between bg-card">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold">{activeConversation.title || "Chat"}</h3>
                {/* Online status or member count could go here */}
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
                    <DropdownMenuItem onClick={handleMuteNotifications}>Mute notifications</DropdownMenuItem>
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

                {messages.map((message) => {
                  const isOwnMessage = message.senderId === currentUser.id
                  // Finding sender info from conversation members if possible
                  const sender = activeConversation.members?.find(m => m.userId === message.senderId)
                  const senderName = sender?.userName || "Unknown"

                  return (
                    <div key={message.id} className={cn("flex gap-3", isOwnMessage ? "flex-row-reverse" : "flex-row")}>
                      {!isOwnMessage && (
                        <UserAvatar user={{ userName: senderName, profilePictureUrl: sender?.profilePictureUrl } as any} size="sm" className="mt-1" />
                      )}
                      <div className={cn("flex flex-col gap-1", isOwnMessage ? "items-end" : "items-start")}>
                        {!isOwnMessage && (
                          <span className="text-xs font-medium text-muted-foreground px-3">{senderName}</span>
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
                          <span className="text-xs text-muted-foreground">{formatTime(message.sentAt)}</span>
                          {/* Read receipts if available in DTO */}
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Typing indicator */}
                {currentTypingUsers.length > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="bg-muted px-4 py-2 rounded-2xl">
                      <div className="flex gap-1 items-center">
                        <span className="text-xs text-muted-foreground mr-2">
                          {currentTypingUsers.join(", ")} is typing
                        </span>
                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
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
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Select a conversation to start chatting
          </div>
        )}
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete conversation?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete your conversation.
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
