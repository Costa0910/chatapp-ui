import { create } from 'zustand';
import { HubConnection, HubConnectionBuilder, LogLevel, HubConnectionState } from '@microsoft/signalr';
import { devtools } from 'zustand/middleware';
import { ENV } from '@/utils/env';

interface SignalRState {
    chatConnection: HubConnection | null;
    notificationConnection: HubConnection | null;

    isChatConnected: boolean;
    isNotificationConnected: boolean;

    error: string | null;

    connect: (token: string) => Promise<void>;
    disconnect: () => Promise<void>;

    // Invoke methods for specific hubs
    invokeChat: (methodName: string, ...args: any[]) => Promise<any>;
    invokeNotification: (methodName: string, ...args: any[]) => Promise<any>;
}


export const useSignalRStore = create<SignalRState>()(devtools((set, get) => ({
    chatConnection: null,
    notificationConnection: null,
    isChatConnected: false,
    isNotificationConnected: false,
    error: null,

    connect: async (token: string) => {
        const { isChatConnected, isNotificationConnected } = get();
        if (isChatConnected && isNotificationConnected) return;

        try {
            // 1. Connect Chat Hub
            let chatConnection = get().chatConnection;
            if (!chatConnection || chatConnection.state === HubConnectionState.Disconnected) {
                chatConnection = new HubConnectionBuilder()
                    .withUrl(ENV.HUB_URL + '/chat', {
                        accessTokenFactory: () => token
                    })
                    .withAutomaticReconnect()
                    .configureLogging(LogLevel.Warning)
                    .build();

                chatConnection.onclose(() => set({ isChatConnected: false }));
                chatConnection.onreconnecting(() => set({ isChatConnected: false }));
                chatConnection.onreconnected(() => set({ isChatConnected: true }));

                await chatConnection.start();
                set({ chatConnection, isChatConnected: true });
            }

            // 2. Connect Notification Hub
            let notificationConnection = get().notificationConnection;
            if (!notificationConnection || notificationConnection.state === HubConnectionState.Disconnected) {
                notificationConnection = new HubConnectionBuilder()
                    .withUrl(ENV.HUB_URL + '/notifications', {
                        accessTokenFactory: () => token
                    })
                    .withAutomaticReconnect()
                    .configureLogging(LogLevel.Warning)
                    .build();

                notificationConnection.onclose(() => set({ isNotificationConnected: false }));
                notificationConnection.onreconnecting(() => set({ isNotificationConnected: false }));
                notificationConnection.onreconnected(() => set({ isNotificationConnected: true }));

                await notificationConnection.start();
                set({ notificationConnection, isNotificationConnected: true });
            }

        } catch (err: any) {
            console.error("SignalR Connection Failed", err);
            set({ error: err.message || "Failed to connect to real-time hubs." });
        }
    },

    disconnect: async () => {
        const { chatConnection, notificationConnection } = get();

        try {
            if (chatConnection) await chatConnection.stop();
            if (notificationConnection) await notificationConnection.stop();
        } catch (err) {
            console.error("SignalR Disconnect Error", err);
        }

        set({
            chatConnection: null,
            notificationConnection: null,
            isChatConnected: false,
            isNotificationConnected: false
        });
    },

    invokeChat: async (methodName: string, ...args: any[]) => {
        const { chatConnection } = get();
        if (chatConnection && chatConnection.state === HubConnectionState.Connected) {
            return await chatConnection.invoke(methodName, ...args);
        }
        return Promise.reject("Chat hub not connected");
    },

    invokeNotification: async (methodName: string, ...args: any[]) => {
        const { notificationConnection } = get();
        if (notificationConnection && notificationConnection.state === HubConnectionState.Connected) {
            return await notificationConnection.invoke(methodName, ...args);
        }
        return Promise.reject("Notification hub not connected");
    }
}), { name: 'SignalRStore' }));
