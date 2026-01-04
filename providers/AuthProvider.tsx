"use client"; // <--- Important for Next.js

import { createContext, useContext, useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import { signalRManager } from "@/lib/signalRManager";
import { useRouter } from "next/navigation";

interface User {
    id: string;
    userName: string;
    avatarUrl?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (token: string, refreshToken: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const init = async () => {
            const token = localStorage.getItem("accessToken");
            if (!token) {
                setIsLoading(false);
                return;
            }

            try {
                const { data } = await apiClient.get("/profiles/me");
                setUser(data);
                await signalRManager.startAll(); // Connect SignalR
            } catch (error) {
                logout(); // Token invalid
            } finally {
                setIsLoading(false);
            }
        };
        init();
    }, []);

    const login = (token: string, refreshToken: string) => {
        localStorage.setItem("accessToken", token);
        localStorage.setItem("refreshToken", refreshToken);
        router.push("/home");
    };

    const logout = () => {
        localStorage.clear();
        signalRManager.stopAll();
        setUser(null);
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};