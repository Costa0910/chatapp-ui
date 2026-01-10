import { HubConnection, HubConnectionBuilder, LogLevel, HubConnectionState } from '@microsoft/signalr';
import { ChatHubEvents } from './events';
import { ENV } from '@/utils/env';

export class ChatHub {
    private connection: HubConnection | null = null;
    private tokenFactory: () => Promise<string | null>;

    constructor(tokenFactory: () => Promise<string | null>) {
        this.tokenFactory = tokenFactory;
    }

    public async connect(): Promise<void> {
        if (this.connection && this.connection.state !== HubConnectionState.Disconnected) {
            return;
        }

        const token = await this.tokenFactory();
        if (!token) {
            console.warn("ChatHub: No token available for connection.");
            return;
        }

        this.connection = new HubConnectionBuilder()
            .withUrl(`${ENV.HUB_URL}/chat`, {
                accessTokenFactory: () => token
            })
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Warning)
            .build();

        await this.connection.start();
        console.log("ChatHub: Connected");
    }

    public async disconnect(): Promise<void> {
        if (this.connection) {
            await this.connection.stop();
            this.connection = null;
            console.log("ChatHub: Disconnected");
        }
    }

    public getConnection(): HubConnection | null {
        return this.connection;
    }

    // Server Methods
    public async sendMessage(conversationId: string, content: string, clientMessageId: string): Promise<void> {
        await this.invoke(ChatHubEvents.SendMessage, conversationId, content, clientMessageId);
    }

    public async joinConversation(conversationId: string): Promise<void> {
        await this.invoke(ChatHubEvents.JoinConversation, conversationId);
    }

    public async leaveConversation(conversationId: string): Promise<void> {
        await this.invoke(ChatHubEvents.LeaveConversation, conversationId);
    }

    public async startTyping(conversationId: string): Promise<void> {
        await this.invoke(ChatHubEvents.StartTyping, conversationId);
    }

    public async stopTyping(conversationId: string): Promise<void> {
        await this.invoke(ChatHubEvents.StopTyping, conversationId);
    }

    public async updatePresence(status: string, statusMessage?: string): Promise<void> {
        await this.invoke(ChatHubEvents.UpdatePresenceStatus, status, statusMessage);
    }

    public async recordActivity(): Promise<void> {
        await this.invoke(ChatHubEvents.RecordActivity);
    }

    private async invoke(method: string, ...args: any[]): Promise<void> {
        if (!this.connection || this.connection.state !== HubConnectionState.Connected) {
            console.warn(`ChatHub: Cannot invoke ${method}, not connected.`);
            return Promise.reject("Not connected");
        }
        return this.connection.invoke(method, ...args);
    }

    public on(event: ChatHubEvents, callback: (...args: any[]) => void): void {
        this.connection?.on(event, callback);
    }

    public off(event: ChatHubEvents, callback: (...args: any[]) => void): void {
        this.connection?.off(event, callback);
    }
}
