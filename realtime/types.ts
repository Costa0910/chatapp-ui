import { MessageDto, NotificationDto } from '@/api';

export interface ReceiveMessagePayload extends MessageDto {
    clientMessageId: string; // Guid
    createdAt: string;
}

export interface MessageReadPayload {
    messageId: string; // Guid
    conversationId: string; // Guid
    userId: string; // Guid
    readAt: string; // DateTimeOffset
}

export interface TypingIndicatorPayload {
    conversationId: string; // Guid
    userId: string; // Guid
    username: string;
    isTyping: boolean;
}

export interface NewFollowerPayload {
    followerId: string; // Guid
    timestamp: string; // DateTimeOffset
}

export interface FollowRequestPayload {
    requesterId?: string; // Guid
    accepterId?: string; // Guid
    rejecterId?: string; // Guid
    timestamp: string; // DateTimeOffset
}

export interface MemberEventPayload {
    conversationId: string; // Guid
    userId: string; // Guid
    userName: string;
    timestamp: string; // DateTimeOffset
}

export interface RoleChangedPayload {
    conversationId: string; // Guid
    userId: string; // Guid
    userName: string;
    newRole: string;
    timestamp: string; // DateTimeOffset
}

export interface GroupDetailsUpdatedPayload {
    conversationId: string; // Guid
    title?: string;
    avatarUrl?: string;
    timestamp: string; // DateTimeOffset
}

export interface OwnershipTransferredPayload {
    conversationId: string; // Guid
    newOwnerId: string; // Guid
    newOwnerName: string;
    timestamp: string; // DateTimeOffset
}

export interface PresenceUpdatePayload {
    userId: string;
    status: string;
    statusMessage?: string;
    lastActiveAt?: string;
}

export type NotificationPayload = NotificationDto;
