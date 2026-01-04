# ConversationsEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createOrGetPrivateConversation**](#createorgetprivateconversation) | **POST** /api/conversations/private | Create or get private conversation|
|[**getConversationById**](#getconversationbyid) | **GET** /api/conversations/{conversationId} | Get conversation details|
|[**getConversationMessages**](#getconversationmessages) | **GET** /api/conversations/{conversationId}/messages | Get conversation messages|
|[**getMyConversations**](#getmyconversations) | **GET** /api/conversations | List my conversations|
|[**getUnreadCounts**](#getunreadcounts) | **GET** /api/conversations/unread-counts | Get unread counts|
|[**markMessageRead**](#markmessageread) | **PUT** /api/conversations/messages/{messageId}/read | Mark message read|
|[**sendMessage**](#sendmessage) | **POST** /api/conversations/{conversationId}/messages | Send message|

# **createOrGetPrivateConversation**
> ConversationDto createOrGetPrivateConversation(createPrivateConversationRequest)

Creates a private conversation between two mutual followers or returns existing.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration,
    CreatePrivateConversationRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

let createPrivateConversationRequest: CreatePrivateConversationRequest; //

const { status, data } = await apiInstance.createOrGetPrivateConversation(
    createPrivateConversationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createPrivateConversationRequest** | **CreatePrivateConversationRequest**|  | |


### Return type

**ConversationDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getConversationById**
> ConversationDto getConversationById()

Returns a conversation if the user is a member.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)

const { status, data } = await apiInstance.getConversationById(
    conversationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|


### Return type

**ConversationDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getConversationMessages**
> Array<MessageDto> getConversationMessages()

Returns paged messages for a conversation.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let skip: number; // (optional) (default to 0)
let take: number; // (optional) (default to 50)

const { status, data } = await apiInstance.getConversationMessages(
    conversationId,
    skip,
    take
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|
| **skip** | [**number**] |  | (optional) defaults to 0|
| **take** | [**number**] |  | (optional) defaults to 50|


### Return type

**Array<MessageDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMyConversations**
> Array<ConversationDto> getMyConversations()

Returns paged conversations for current user with last message and unread counts.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

let skip: number; // (optional) (default to 0)
let take: number; // (optional) (default to 50)

const { status, data } = await apiInstance.getMyConversations(
    skip,
    take
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **skip** | [**number**] |  | (optional) defaults to 0|
| **take** | [**number**] |  | (optional) defaults to 50|


### Return type

**Array<ConversationDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getUnreadCounts**
> { [key: string]: number; } getUnreadCounts()

Returns unread counts per conversation for current user.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

const { status, data } = await apiInstance.getUnreadCounts();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**{ [key: string]: number; }**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **markMessageRead**
> markMessageRead()

Marks a message as read.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

let messageId: string; // (default to undefined)

const { status, data } = await apiInstance.markMessageRead(
    messageId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **messageId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No Content |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **sendMessage**
> MessageDto sendMessage(sendMessageRequest)

Sends a message in the conversation.

### Example

```typescript
import {
    ConversationsEndpointsApi,
    Configuration,
    SendMessageRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ConversationsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let sendMessageRequest: SendMessageRequest; //

const { status, data } = await apiInstance.sendMessage(
    conversationId,
    sendMessageRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sendMessageRequest** | **SendMessageRequest**|  | |
| **conversationId** | [**string**] |  | defaults to undefined|


### Return type

**MessageDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

