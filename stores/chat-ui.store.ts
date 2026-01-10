import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface ChatUIState {
    // Map of conversationId -> Set of userIds/usernames who are typing
    typingUsers: Record<string, string[]>;

    // Actions
    setTypingUser: (conversationId: string, username: string, isTyping: boolean) => void;
    clearTypingUsers: (conversationId: string) => void;
}

export const useChatUIStore = create<ChatUIState>()(devtools((set) => ({
    typingUsers: {},

    setTypingUser: (conversationId, username, isTyping) => {
        set((state) => {
            const currentTyping = state.typingUsers[conversationId] || [];
            const newTyping = isTyping
                ? [...new Set([...currentTyping, username])] // Add (deduplicate)
                : currentTyping.filter(u => u !== username); // Remove

            return {
                typingUsers: {
                    ...state.typingUsers,
                    [conversationId]: newTyping
                }
            };
        });
    },

    clearTypingUsers: (conversationId) => {
        set((state) => {
            const newTypingUsers = { ...state.typingUsers };
            delete newTypingUsers[conversationId];
            return { typingUsers: newTypingUsers };
        });
    }
}), { name: 'ChatUIStore' }));
