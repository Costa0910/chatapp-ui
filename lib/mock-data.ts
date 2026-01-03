// Mock data for the chat application

export interface User {
  id: string
  username: string
  firstName: string
  lastName: string
  email: string
  bio?: string
  avatarUrl?: string
  status: "online" | "away" | "offline"
  lastSeen?: Date
  isFollowing?: boolean
  isFollower?: boolean
  followRequestPending?: boolean
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  content: string
  timestamp: Date
  isRead: boolean
  isOwnMessage?: boolean
}

export interface Conversation {
  id: string
  name?: string
  isGroup: boolean
  participants: User[]
  lastMessage?: Message
  unreadCount: number
  avatarUrl?: string
  isPinned?: boolean
  memberCount?: number
}

export interface Notification {
  id: string
  type: "message" | "follow" | "follow_request" | "group_invite" | "mention"
  message: string
  timestamp: Date
  isRead: boolean
  userId?: string
  conversationId?: string
}

// Current user
export const currentUser: User = {
  id: "user-1",
  username: "johndoe",
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  bio: "Software developer and tech enthusiast",
  avatarUrl: "/thoughtful-man-in-library.png",
  status: "online",
}

// Mock users
export const mockUsers: User[] = [
  {
    id: "user-2",
    username: "sarahsmith",
    firstName: "Sarah",
    lastName: "Smith",
    email: "sarah@example.com",
    bio: "Designer and coffee lover ☕",
    avatarUrl: "/diverse-group-smiling.png",
    status: "online",
    isFollowing: true,
    isFollower: true,
  },
  {
    id: "user-3",
    username: "mikejohnson",
    firstName: "Mike",
    lastName: "Johnson",
    email: "mike@example.com",
    bio: "Product manager | Building the future",
    avatarUrl: "/person-named-mike.png",
    status: "away",
    isFollowing: true,
    isFollower: true,
  },
  {
    id: "user-4",
    username: "emilywilson",
    firstName: "Emily",
    lastName: "Wilson",
    email: "emily@example.com",
    bio: "Full-stack developer",
    avatarUrl: "/portrait-emily.png",
    status: "offline",
    lastSeen: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
    isFollowing: false,
    isFollower: true,
  },
  {
    id: "user-5",
    username: "davidbrown",
    firstName: "David",
    lastName: "Brown",
    email: "david@example.com",
    bio: "Data scientist | AI enthusiast",
    avatarUrl: "/thoughtful-person.png",
    status: "online",
    isFollowing: true,
    isFollower: false,
  },
  {
    id: "user-6",
    username: "lisagarcia",
    firstName: "Lisa",
    lastName: "Garcia",
    email: "lisa@example.com",
    avatarUrl: "/woman-portrait.png",
    status: "offline",
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    followRequestPending: true,
  },
]

// Mock conversations
export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    isGroup: false,
    participants: [mockUsers[0]],
    unreadCount: 3,
    isPinned: true,
    lastMessage: {
      id: "msg-1",
      conversationId: "conv-1",
      senderId: "user-2",
      content: "Hey! Did you see the new design mockups?",
      timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 mins ago
      isRead: false,
    },
  },
  {
    id: "conv-2",
    name: "Project Team",
    isGroup: true,
    participants: [mockUsers[0], mockUsers[1], mockUsers[2]],
    avatarUrl: "/diverse-professional-team.png",
    memberCount: 4,
    unreadCount: 12,
    lastMessage: {
      id: "msg-2",
      conversationId: "conv-2",
      senderId: "user-3",
      content: "@johndoe can you review the latest PR?",
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
      isRead: false,
    },
  },
  {
    id: "conv-3",
    isGroup: false,
    participants: [mockUsers[3]],
    unreadCount: 0,
    lastMessage: {
      id: "msg-3",
      conversationId: "conv-3",
      senderId: "user-1",
      content: "Thanks for the help!",
      timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      isRead: true,
      isOwnMessage: true,
    },
  },
  {
    id: "conv-4",
    name: "Design Discussion",
    isGroup: true,
    participants: [mockUsers[0], mockUsers[4]],
    avatarUrl: "/abstract-design-elements.png",
    memberCount: 3,
    unreadCount: 0,
    lastMessage: {
      id: "msg-4",
      conversationId: "conv-4",
      senderId: "user-2",
      content: "Let's schedule a meeting for tomorrow",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
      isRead: true,
    },
  },
]

// Mock messages for active conversation
export const mockMessages: Message[] = [
  {
    id: "msg-10",
    conversationId: "conv-1",
    senderId: "user-2",
    content: "Hi John! How's the project going?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    isRead: true,
  },
  {
    id: "msg-11",
    conversationId: "conv-1",
    senderId: "user-1",
    content: "Hey Sarah! It's going well. Just finishing up some features.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 1000 * 60 * 5),
    isRead: true,
    isOwnMessage: true,
  },
  {
    id: "msg-12",
    conversationId: "conv-1",
    senderId: "user-2",
    content: "That's great! I've been working on the UI designs. Want to take a look?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    isRead: true,
  },
  {
    id: "msg-13",
    conversationId: "conv-1",
    senderId: "user-1",
    content: "Send them over when you're ready.",
    timestamp: new Date(Date.now() - 1000 * 60 * 55),
    isRead: true,
    isOwnMessage: true,
  },
  {
    id: "msg-14",
    conversationId: "conv-1",
    senderId: "user-2",
    content: "Hey! Did you see the new design mockups?",
    timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 mins ago
    isRead: false,
  },
  {
    id: "msg-15",
    conversationId: "conv-1",
    senderId: "user-2",
    content: "I just shared them in the group chat!",
    timestamp: new Date(Date.now() - 1000 * 60),
    isRead: false,
  },
]

// Mock notifications
export const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    type: "message",
    message: "Sarah Smith sent you a message",
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    isRead: false,
    userId: "user-2",
    conversationId: "conv-1",
  },
  {
    id: "notif-2",
    type: "mention",
    message: "Mike Johnson mentioned you in Project Team",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    isRead: false,
    userId: "user-3",
    conversationId: "conv-2",
  },
  {
    id: "notif-3",
    type: "follow",
    message: "David Brown started following you",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    isRead: false,
    userId: "user-5",
  },
  {
    id: "notif-4",
    type: "follow_request",
    message: "Lisa Garcia sent you a follow request",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    isRead: false,
    userId: "user-6",
  },
  {
    id: "notif-5",
    type: "group_invite",
    message: "You were added to Design Discussion",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    isRead: true,
    conversationId: "conv-4",
  },
]

// Format relative time
export function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return "Just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`

  return date.toLocaleDateString()
}

// Format message time
export function formatMessageTime(date: Date): string {
  const now = new Date()
  const isToday = date.toDateString() === now.toDateString()

  if (isToday) {
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
  }

  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday"
  }

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}
