# NotificationDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [optional] [default to undefined]
**type** | [**NotificationType**](NotificationType.md) |  | [optional] [default to undefined]
**title** | **string** |  | [optional] [default to undefined]
**message** | **string** |  | [optional] [default to undefined]
**actorUserId** | **string** |  | [optional] [default to undefined]
**actorUsername** | **string** |  | [optional] [default to undefined]
**actorProfilePictureUrl** | **string** |  | [optional] [default to undefined]
**relatedEntityId** | **string** |  | [optional] [default to undefined]
**actionUrl** | **string** |  | [optional] [default to undefined]
**isRead** | **boolean** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [optional] [default to undefined]
**readAt** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { NotificationDto } from './api';

const instance: NotificationDto = {
    id,
    type,
    title,
    message,
    actorUserId,
    actorUsername,
    actorProfilePictureUrl,
    relatedEntityId,
    actionUrl,
    isRead,
    createdAt,
    readAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
