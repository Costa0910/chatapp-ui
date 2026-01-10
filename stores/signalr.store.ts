import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ChatHub } from '@/realtime/chat-hub';
import { NotificationHub } from '@/realtime/notification-hub';

// Token fetcher strategy
const fetchToken = async () => {
    try {
        const res = await fetch('/api/auth/token');
        if (!res.ok) return null;
        const data = await res.json();
        return data.accessToken || null;
    } catch {
        return null;
    }
};

interface SignalRState {
    chatHub: ChatHub;
    notificationHub: NotificationHub;

    // We can track connected state via the instances if needed, or keeping simple flags here
    isChatConnected: boolean;
    isNotificationConnected: boolean;

    initialize: () => Promise<void>;
    disconnect: () => Promise<void>;
}

export const useSignalRStore = create<SignalRState>()(devtools((set, get) => {

    // Initialize Hub Instances with the token strategy
    const chatHub = new ChatHub(fetchToken);
    const notificationHub = new NotificationHub(fetchToken);

    return {
        chatHub,
        notificationHub,
        isChatConnected: false,
        isNotificationConnected: false,

        initialize: async () => {
            const { isChatConnected, isNotificationConnected } = get();

            if (!isChatConnected) {
                try {
                    await chatHub.connect();
                    set({ isChatConnected: true });
                } catch (err) {
                    console.error("Failed to connect Chat Hub", err);
                }
            }

            if (!isNotificationConnected) {
                try {
                    await notificationHub.connect();
                    set({ isNotificationConnected: true });
                } catch (err) {
                    console.error("Failed to connect Notification Hub", err);
                }
            }
        },

        disconnect: async () => {
            await get().chatHub.disconnect();
            await get().notificationHub.disconnect();
            set({ isChatConnected: false, isNotificationConnected: false });
        }
    };
}, { name: 'SignalRStore' }));
