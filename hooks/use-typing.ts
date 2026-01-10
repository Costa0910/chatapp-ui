import { useRef, useCallback } from 'react';
import { useSignalRStore } from '@/stores/signalr.store';

export function useTyping(conversationId: string) {
    const { chatHub } = useSignalRStore();
    const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const isTypingRef = useRef(false);

    const reportTyping = useCallback(() => {
        if (!conversationId) return;

        // If not already marked as typing, send "StartTyping"
        if (!isTypingRef.current) {
            isTypingRef.current = true;
            chatHub.startTyping(conversationId).catch(console.error);
        }

        // Reset the timeout to stop typing
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }

        // Set timeout to send "StopTyping" after 2 seconds of inactivity
        typingTimeoutRef.current = setTimeout(() => {
            isTypingRef.current = false;
            chatHub.stopTyping(conversationId).catch(console.error);
        }, 2000);

    }, [conversationId, chatHub]);

    return { reportTyping };
}
