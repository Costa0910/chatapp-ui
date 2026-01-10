import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSignalRStore } from '@/stores/signalr.store';
import { useAuthStore } from '@/stores/auth.store';
import { useChatUIStore } from '@/stores/chat-ui.store';
import { messageKeys } from '@/hooks/use-messages';
import { conversationKeys } from '@/hooks/use-chats';
import { ChatHubEvents, NotificationHubEvents } from '@/realtime/events';
import * as Payloads from '@/realtime/types';

export function useRealtime() {
    const queryClient = useQueryClient();
    const { initialize, disconnect, chatHub, notificationHub, isChatConnected, isNotificationConnected } = useSignalRStore();
    const { isAuthenticated } = useAuthStore();

    // 1. Manage Connection Lifecycle
    useEffect(() => {
        if (isAuthenticated) {
            initialize();
        } else {
            disconnect();
        }
    }, [isAuthenticated, initialize, disconnect]);

    // 2. Chat Hub Events
    useEffect(() => {
        if (!isChatConnected) return;
        const connection = chatHub.getConnection();
        if (!connection) return;

        // Handlers
        const onReceiveMessage = (msg: Payloads.ReceiveMessagePayload) => {
            console.log("Realtime: ReceiveMessage", msg);
            if (msg.conversationId) {
                queryClient.invalidateQueries({ queryKey: messageKeys.list(msg.conversationId) });
            }
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        };

        const onTypingIndicator = (data: Payloads.TypingIndicatorPayload) => {
            // Dispatch to local store
            useChatUIStore.getState().setTypingUser(data.conversationId, data.username, data.isTyping);
        };

        const onMessageRead = (data: Payloads.MessageReadPayload) => {
            console.log("Realtime: MessageRead", data);
            // Invalidate message list to show updated read status
            if (data.conversationId) {
                queryClient.invalidateQueries({ queryKey: messageKeys.list(data.conversationId) });
            }
        };

        const onPresenceChanged = (data: Payloads.PresenceUpdatePayload) => {
            console.log("Realtime: PresenceChanged", data);
            queryClient.invalidateQueries({ queryKey: ['users'] });
        };

        const onGroupEvent = (data: any, eventType: string) => {
            console.log(`Realtime: ${eventType}`, data);
            if (data.conversationId) {
                queryClient.invalidateQueries({ queryKey: conversationKeys.detail(data.conversationId) });
            }
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        };

        // Register Listeners
        connection.on(ChatHubEvents.ReceiveMessage, onReceiveMessage);
        connection.on(ChatHubEvents.MessageRead, onMessageRead);
        connection.on(ChatHubEvents.TypingIndicator, onTypingIndicator);
        connection.on(ChatHubEvents.PresenceChanged, onPresenceChanged);

        // Group Events
        connection.on(ChatHubEvents.MemberAdded, (d) => onGroupEvent(d, 'MemberAdded'));
        connection.on(ChatHubEvents.MemberRemoved, (d) => onGroupEvent(d, 'MemberRemoved'));
        connection.on(ChatHubEvents.MemberLeft, (d) => onGroupEvent(d, 'MemberLeft'));
        connection.on(ChatHubEvents.RoleChanged, (d) => onGroupEvent(d, 'RoleChanged'));
        connection.on(ChatHubEvents.GroupDetailsUpdated, (d) => onGroupEvent(d, 'GroupDetailsUpdated'));
        connection.on(ChatHubEvents.OwnershipTransferred, (d) => onGroupEvent(d, 'OwnershipTransferred'));

        // Follow Events (Update user profiles)
        const onFollowEvent = (d: any, type: string) => {
            console.log(`Realtime: ${type}`, d);
            queryClient.invalidateQueries({ queryKey: ['users'] });
            queryClient.invalidateQueries({ queryKey: ['profiles'] });
        };
        connection.on(ChatHubEvents.NewFollower, (d) => onFollowEvent(d, 'NewFollower'));
        connection.on(ChatHubEvents.FollowRequestReceived, (d) => onFollowEvent(d, 'FollowRequestReceived'));
        connection.on(ChatHubEvents.FollowRequestAccepted, (d) => onFollowEvent(d, 'FollowRequestAccepted'));
        connection.on(ChatHubEvents.FollowRequestRejected, (d) => onFollowEvent(d, 'FollowRequestRejected'));


        return () => {
            connection.off(ChatHubEvents.ReceiveMessage, onReceiveMessage);
            connection.off(ChatHubEvents.MessageRead, onMessageRead);
            connection.off(ChatHubEvents.TypingIndicator, onTypingIndicator);
            connection.off(ChatHubEvents.PresenceChanged, onPresenceChanged);
            connection.off(ChatHubEvents.MemberAdded);
            connection.off(ChatHubEvents.MemberRemoved);
            connection.off(ChatHubEvents.MemberLeft);
            connection.off(ChatHubEvents.RoleChanged);
            connection.off(ChatHubEvents.GroupDetailsUpdated);
            connection.off(ChatHubEvents.OwnershipTransferred);
            connection.off(ChatHubEvents.NewFollower);
            connection.off(ChatHubEvents.FollowRequestReceived);
            connection.off(ChatHubEvents.FollowRequestAccepted);
            connection.off(ChatHubEvents.FollowRequestRejected);
        };
    }, [chatHub, isChatConnected, queryClient]);

    // 3. Notification Hub Events
    useEffect(() => {
        if (!isNotificationConnected) return;
        const connection = notificationHub.getConnection();
        if (!connection) return;

        const onReceiveNotification = (notification: Payloads.NotificationPayload) => {
            console.log("Realtime: Notification", notification);
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        };

        const onUnreadCountChanged = (count: number) => {
            // Update a global unread count store if available
            console.log("Realtime: UnreadCount", count);
        };

        connection.on(NotificationHubEvents.ReceiveNotification, onReceiveNotification);
        connection.on(NotificationHubEvents.UnreadCountChanged, onUnreadCountChanged);

        return () => {
            connection.off(NotificationHubEvents.ReceiveNotification, onReceiveNotification);
            connection.off(NotificationHubEvents.UnreadCountChanged, onUnreadCountChanged);
        };
    }, [notificationHub, isNotificationConnected, queryClient]);
}
