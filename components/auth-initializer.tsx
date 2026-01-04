"use client"

import { useEffect } from "react"
import { useAuthStore } from "@/stores/auth.store"

export function AuthInitializer() {
    const loadSession = useAuthStore((state) => state.loadSession)

    useEffect(() => {
        loadSession()
    }, [loadSession])

    return null
}
