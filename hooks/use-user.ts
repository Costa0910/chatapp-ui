import { useQuery } from '@tanstack/react-query';
import { ProfilesEndpointsApi, SearchEndpointsApi } from '@/api';
import { axiosInstance } from '@/services/axios';

const profilesApi = new ProfilesEndpointsApi(undefined, undefined, axiosInstance);
const searchApi = new SearchEndpointsApi(undefined, undefined, axiosInstance);

export const userKeys = {
    all: ['users'] as const,
    profile: (userId: string) => [...userKeys.all, 'profile', userId] as const,
    search: (query: string) => [...userKeys.all, 'search', query] as const,
};

export function useUserProfile(userId: string) {
    return useQuery({
        queryKey: userKeys.profile(userId),
        queryFn: async () => {
            if (!userId) return null;
            const response = await profilesApi.getUserProfile(userId);
            return response.data;
        },
        enabled: !!userId,
    });
}

// Hook for current user (me)
export function useMyProfile() {
    return useQuery({
        queryKey: userKeys.profile('me'),
        queryFn: async () => {
            const response = await profilesApi.getMyProfile();
            return response.data;
        }
    });
}

export function useSearchUsers(query: string) {
    return useQuery({
        queryKey: userKeys.search(query),
        queryFn: async () => {
            if (!query || query.length < 2) return [];
            const response = await searchApi.searchUsers(query);
            return response.data;
        },
        enabled: query.length >= 2,
    });
}
