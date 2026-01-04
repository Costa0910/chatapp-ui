import { QueryClient } from "@tanstack/react-query";
import { usePresenceStore } from "@/stores/usePresenceStore";
import type { Message } from "@/features/chat/types";

// We need a reference to the same QueryClient used in the Provider
let queryClient: QueryClient | null = null;

export const setQueryClient = (client: QueryClient) => {
  queryClient = client;
};

// ... inside your SignalR listeners ...

// Event: ReceiveMessage
connection.on("ReceiveMessage", (conversationId: string, message: Message) => {
  if (!queryClient) return;

  // 1. Update the Conversation List (move to top, update preview)
  queryClient.setQueryData(["conversations"], (oldData: any[]) => {
    if (!oldData) return oldData;
    // Logic to find conversation, update lastMessage, and move to index 0
    const conversationIndex = oldData.findIndex(c => c.id === conversationId);
    if (conversationIndex === -1) return oldData; // Or refetch
    
    const conversation = { ...oldData[conversationIndex] };
    conversation.lastMessage = message.content;
    conversation.updatedAt = new Date().toISOString();
    conversation.unreadCount += 1; // Logic to check if active handled elsewhere

    const newData = [...oldData];
    newData.splice(conversationIndex, 1);
    newData.unshift(conversation); // Move to top
    return newData;
  });

  // 2. Update the Message History (Cache Injection)
  queryClient.setQueryData(["messages", conversationId], (oldData: any) => {
    // If using Infinite Query, structure is different (pages)
    if (!oldData) return { pages: [[message]], pageParams: [null] };
    
    // Immutable update to add message to the latest page
    const newPages = [...oldData.pages];
    newPages[0] = [message, ...newPages[0]]; 
    
    return { ...oldData, pages: newPages };
  });
});

// Event: UserTyping
connection.on("UserTyping", (conversationId, username) => {
  // Updates ZUSTAND (Ephemeral state), NOT React Query
  usePresenceStore.getState().setTyping(conversationId, username);
  
  // Auto-remove after 3s
  setTimeout(() => {
    usePresenceStore.getState().removeTyping(conversationId, username);
  }, 3000);
});