import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { StatusIndicator } from "./status-indicator"
import { cn } from "@/lib/utils"
import type { User } from "@/lib/mock-data"

interface UserAvatarProps {
  user: User
  showStatus?: boolean
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

export function UserAvatar({ user, showStatus = false, size = "md", className }: UserAvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  }

  const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()

  return (
    <div className={cn("relative", className)}>
      <Avatar className={sizeClasses[size]}>
        <AvatarImage src={user.avatarUrl || "/placeholder.svg"} alt={user.username} />
        <AvatarFallback className="bg-primary/10 text-primary font-medium">{initials}</AvatarFallback>
      </Avatar>
      {showStatus && (
        <span className="absolute bottom-0 right-0 block rounded-full ring-2 ring-background">
          <StatusIndicator status={user.status} size="sm" showPulse={user.status === "online"} />
        </span>
      )}
    </div>
  )
}
