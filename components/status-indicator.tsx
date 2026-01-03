import { cn } from "@/lib/utils"

interface StatusIndicatorProps {
  status: "online" | "away" | "offline"
  size?: "sm" | "md" | "lg"
  showPulse?: boolean
  className?: string
}

export function StatusIndicator({ status, size = "md", showPulse = true, className }: StatusIndicatorProps) {
  const sizeClasses = {
    sm: "h-2 w-2",
    md: "h-2.5 w-2.5",
    lg: "h-3 w-3",
  }

  const colorClasses = {
    online: "bg-online",
    away: "bg-away",
    offline: "bg-offline",
  }

  return (
    <span className={cn("relative inline-flex", className)}>
      <span className={cn("inline-flex rounded-full", sizeClasses[size], colorClasses[status])} />
      {showPulse && status === "online" && (
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
            colorClasses[status],
          )}
        />
      )}
    </span>
  )
}
