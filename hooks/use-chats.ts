import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ConversationsEndpointsApi, GroupsEndpointsApi, CreatePrivateConversationRequest, CreateGroupRequest } from '@/api';
import { axiosInstance } from '@/services/axios';

const conversationsApi = new ConversationsEndpointsApi(undefined, undefined, axiosInstance);
const groupsApi = new GroupsEndpointsApi(undefined, undefined, axiosInstance);

export const conversationKeys = {
    all: ['conversations'] as const,
    lists: () => [...conversationKeys.all, 'list'] as const,
    list: (filters: string) => [...conversationKeys.lists(), { filters }] as const,
    details: () => [...conversationKeys.all, 'detail'] as const,
    detail: (id: string) => [...conversationKeys.details(), id] as const,
};

export function useMyConversations() {
    return useQuery({
        queryKey: conversationKeys.lists(),
        queryFn: async () => {
            // Fetching first 50 conversations for now. 
            // Pagination can be added later if needed or via infinite query.
            const response = await conversationsApi.getMyConversations(0, 50);
            return response.data;
        },
    });
}

export function useConversation(conversationId: string) {
    return useQuery({
        queryKey: conversationKeys.detail(conversationId),
        queryFn: async () => {
            if (!conversationId) return null;
            const response = await conversationsApi.getConversationById(conversationId);
            return response.data;
        },
        enabled: !!conversationId,
    });
}

export function useCreatePrivateChat() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (userId: string) => {
            const request: CreatePrivateConversationRequest = { targetUserId: userId };
            const response = await conversationsApi.createOrGetPrivateConversation(request);
            return response.data;
        },
        onSuccess: (newConversation) => {
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
            // Pre-populate specific conversation cache
            if (newConversation.id) {
                queryClient.setQueryData(conversationKeys.detail(newConversation.id), newConversation);
            }
        },
    });
}

export function useCreateGroup() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (request: CreateGroupRequest) => {
            const response = await groupsApi.createGroup(request);
            return response.data;
        },
        onSuccess: (newGroup) => {
            queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
            if (newGroup.id) {
                queryClient.setQueryData(conversationKeys.detail(newGroup.id), newGroup);
            }
        }
    });
}
