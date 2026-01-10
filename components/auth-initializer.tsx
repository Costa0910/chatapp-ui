"use client"

import { useRealtime } from "@/hooks/use-realtime"
import { useAuthStore } from "@/stores/auth.store"
import { useEffect } from "react"

export function AuthInitializer() {
    const loadSession = useAuthStore((state) => state.loadSession)

    // Initialize real-time connection
    useRealtime()

    useEffect(() => {
        loadSession()
    }, [loadSession])

    return null
}
