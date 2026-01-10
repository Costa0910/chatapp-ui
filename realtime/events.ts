export enum ChatHubEvents {
    // Server Methods (Invoke)
    SendMessage = 'SendMessage',
    JoinConversation = 'JoinConversation',
    LeaveConversation = 'LeaveConversation',
    StartTyping = 'StartTyping',
    StopTyping = 'StopTyping',
    UpdatePresenceStatus = 'UpdatePresenceStatus',
    RecordActivity = 'RecordActivity',

    // Client Events (On)
    ReceiveMessage = 'ReceiveMessage',
    MessageRead = 'MessageRead',
    TypingIndicator = 'TypingIndicator',
    NewFollower = 'NewFollower',
    FollowRequestReceived = 'FollowRequestReceived',
    FollowRequestAccepted = 'FollowRequestAccepted',
    FollowRequestRejected = 'FollowRequestRejected',
    MemberAdded = 'MemberAdded',
    MemberRemoved = 'MemberRemoved',
    MemberLeft = 'MemberLeft',
    RoleChanged = 'RoleChanged',
    GroupDetailsUpdated = 'GroupDetailsUpdated',
    OwnershipTransferred = 'OwnershipTransferred',
    PresenceChanged = 'PresenceChanged'
}

export enum NotificationHubEvents {
    // Server Methods (Invoke)
    JoinUserGroup = 'JoinUserGroup',
    LeaveUserGroup = 'LeaveUserGroup',

    // Client Events (On)
    ReceiveNotification = 'ReceiveNotification',
    UnreadCountChanged = 'UnreadCountChanged'
}
