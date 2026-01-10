import { HubConnection, HubConnectionBuilder, LogLevel, HubConnectionState } from '@microsoft/signalr';
import { NotificationHubEvents } from './events';
import { ENV } from '@/utils/env';

export class NotificationHub {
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
            console.warn("NotificationHub: No token available for connection.");
            return;
        }

        this.connection = new HubConnectionBuilder()
            .withUrl(`${ENV.HUB_URL}/notifications`, {
                accessTokenFactory: () => token
            })
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Warning)
            .build();

        await this.connection.start();
        console.log("NotificationHub: Connected");
    }

    public async disconnect(): Promise<void> {
        if (this.connection) {
            await this.connection.stop();
            this.connection = null;
            console.log("NotificationHub: Disconnected");
        }
    }

    public getConnection(): HubConnection | null {
        return this.connection;
    }

    // Server Methods
    public async joinUserGroup(userId: string): Promise<void> {
        await this.invoke(NotificationHubEvents.JoinUserGroup, userId);
    }

    public async leaveUserGroup(userId: string): Promise<void> {
        await this.invoke(NotificationHubEvents.LeaveUserGroup, userId);
    }

    private async invoke(method: string, ...args: any[]): Promise<void> {
        if (!this.connection || this.connection.state !== HubConnectionState.Connected) {
            console.warn(`NotificationHub: Cannot invoke ${method}, not connected.`);
            return Promise.reject("Not connected");
        }
        return this.connection.invoke(method, ...args);
    }

    public on(event: NotificationHubEvents, callback: (...args: any[]) => void): void {
        this.connection?.on(event, callback);
    }

    public off(event: NotificationHubEvents, callback: (...args: any[]) => void): void {
        this.connection?.off(event, callback);
    }
}
