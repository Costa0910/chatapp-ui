import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ConversationsEndpointsApi, SendMessageRequest } from '@/api';
import { axiosInstance } from '@/services/axios';
import { conversationKeys } from './use-chats';

const conversationsApi = new ConversationsEndpointsApi(undefined, undefined, axiosInstance);

export const messageKeys = {
    all: ['messages'] as const,
    lists: () => [...messageKeys.all, 'list'] as const,
    list: (conversationId: string) => [...messageKeys.lists(), conversationId] as const,
};

const MESSAGES_PER_PAGE = 20;

export function useConversationMessages(conversationId: string) {
    return useInfiniteQuery({
        queryKey: messageKeys.list(conversationId),
        queryFn: async ({ pageParam = 0 }) => {
            // pageParam is the skip count
            const response = await conversationsApi.getConversationMessages(
                conversationId,
                pageParam,
                MESSAGES_PER_PAGE
            );
            return response.data;
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
            // If the last page has fewer items than requested, we've reached the end
            if (!lastPage || lastPage.length < MESSAGES_PER_PAGE) {
                return undefined;
            }
            // Calculate next skip based on total messages loaded
            return allPages.length * MESSAGES_PER_PAGE;
        },
        enabled: !!conversationId,
    });
}

export function useSendMessage(conversationId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (content: string) => {
            const request: SendMessageRequest = { content };
            const response = await conversationsApi.sendMessage(conversationId, request);
            return response.data;
        },
        onSuccess: (newMessage) => {
            // Invalidate/Optimistic updates will happen here or via SignalR
            // For now, let's invalidate the message list
            queryClient.invalidateQueries({ queryKey: messageKeys.list(conversationId) });

            // Also update last message in conversation list
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        }
    });
}

export function useMarkMessageRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (messageId: string) => {
            await conversationsApi.markMessageRead(messageId);
        },
        onSuccess: () => {
            // Potentially invalidate unread counts
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
        }
    });
}
