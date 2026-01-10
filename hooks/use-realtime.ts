import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSignalRStore } from '@/stores/signalr.store';
import { useAuthStore } from '@/stores/auth.store';
import { messageKeys } from '@/hooks/use-messages';
import { conversationKeys } from '@/hooks/use-chats';
import { MessageDto } from '@/api';
import { useRouter } from 'next/navigation';


// get token from next server
async function getTokenFromProxyServer() {
    const res = await fetch('/api/auth/token');
    if (!res.ok) {
        throw new Error('Failed to retrieve token');
    }
    const data = await res.json();
    return data.accessToken;
}
export function useRealtime() {
    const queryClient = useQueryClient();
    const { connect, disconnect, chatConnection, notificationConnection, isChatConnected, isNotificationConnected } = useSignalRStore();
    const { isAuthenticated } = useAuthStore();
    const router = useRouter();

    // 1. Manage Connection Lifecycle
    useEffect(() => {
        if (isAuthenticated) {
            getTokenFromProxyServer().then(token => {
                if (token) {
                    connect(token).catch(err => console.error("useRealtime: Connection error", err));
                }
            }).catch(err => console.error("useRealtime: Token fetch error", err));
        } else {
            disconnect();
        }
    }, [isAuthenticated, connect, disconnect, router]);


    // 2. Chat Hub Events
    useEffect(() => {
        if (!chatConnection || !isChatConnected) return;

        const onReceiveMessage = (message: MessageDto) => {
            console.log("Realtime: New Message", message);

            // Update Message List
            if (message.conversationId) {
                queryClient.invalidateQueries({ queryKey: messageKeys.list(message.conversationId) });
            }
            // Update Conversation List (last message, unread)
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        };

        const onUserTyping = (conversationId: string, userId: string) => {
            // Console log for now, later we will use it to update local state
            console.log("Realtime: User Typing", conversationId, userId);
        };

        const onGroupNameChanged = (conversationId: string, newTitle: string) => {
            console.log("Realtime: Group Name Changed", conversationId, newTitle);
            queryClient.invalidateQueries({ queryKey: conversationKeys.detail(conversationId) });
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        };

        const onUserJoined = (conversationId: string, user: any) => {
            console.log("Realtime: User Joined", conversationId, user);
            queryClient.invalidateQueries({ queryKey: conversationKeys.detail(conversationId) });
        };

        const onUserLeft = (conversationId: string, userId: string) => {
            console.log("Realtime: User Left", conversationId, userId);
            queryClient.invalidateQueries({ queryKey: conversationKeys.detail(conversationId) });
        };

        chatConnection.on('ReceiveMessage', onReceiveMessage);
        chatConnection.on('UserTyping', onUserTyping);
        chatConnection.on('GroupNameChanged', onGroupNameChanged);
        chatConnection.on('UserJoined', onUserJoined);
        chatConnection.on('UserLeft', onUserLeft);

        return () => {
            chatConnection.off('ReceiveMessage', onReceiveMessage);
            chatConnection.off('UserTyping', onUserTyping);
            chatConnection.off('GroupNameChanged', onGroupNameChanged);
            chatConnection.off('UserJoined', onUserJoined);
            chatConnection.off('UserLeft', onUserLeft);
        };
    }, [chatConnection, isChatConnected, queryClient]);

    // 3. Notification Hub Events
    useEffect(() => {
        if (!notificationConnection || !isNotificationConnected) return;

        const onReceiveNotification = (notification: any) => {
            console.log("Realtime: New Notification", notification);
            // Invalidate notifications query
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
            // Also often refreshes conversations or requests depending on type
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        };

        notificationConnection.on('ReceiveNotification', onReceiveNotification);

        return () => {
            notificationConnection.off('ReceiveNotification', onReceiveNotification);
        };
    }, [notificationConnection, isNotificationConnected, queryClient]);
}
