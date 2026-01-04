# ConversationDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [optional] [default to undefined]
**type** | **string** |  | [optional] [default to undefined]
**title** | **string** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [optional] [default to undefined]
**lastMessageAt** | **string** |  | [optional] [default to undefined]
**lastMessagePreview** | **string** |  | [optional] [default to undefined]
**unreadCount** | **number** |  | [optional] [default to undefined]
**members** | [**Array&lt;UserDto&gt;**](UserDto.md) |  | [optional] [default to undefined]
**lastMessage** | [**MessageDto**](MessageDto.md) |  | [optional] [default to undefined]

## Example

```typescript
import { ConversationDto } from './api';

const instance: ConversationDto = {
    id,
    type,
    title,
    createdAt,
    lastMessageAt,
    lastMessagePreview,
    unreadCount,
    members,
    lastMessage,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
