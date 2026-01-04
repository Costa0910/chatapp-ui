# BlockingEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**blockUser**](#blockuser) | **POST** /api/users/{userId}/block | Block user|
|[**getBlockedUsers**](#getblockedusers) | **GET** /api/users/blocked | Get blocked users|
|[**isUserBlocked**](#isuserblocked) | **GET** /api/users/{userId}/is-blocked | Check if user is blocked|
|[**removeFollower**](#removefollower) | **DELETE** /api/users/{userId}/remove-follower | Remove follower|
|[**reportUser**](#reportuser) | **POST** /api/users/{userId}/report | Report user|
|[**unblockUser**](#unblockuser) | **DELETE** /api/users/{userId}/block | Unblock user|

# **blockUser**
> blockUser(blockUserRequest)

Block a user to prevent interactions.

### Example

```typescript
import {
    BlockingEndpointsApi,
    Configuration,
    BlockUserRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new BlockingEndpointsApi(configuration);

let userId: string; // (default to undefined)
let blockUserRequest: BlockUserRequest; //

const { status, data } = await apiInstance.blockUser(
    userId,
    blockUserRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **blockUserRequest** | **BlockUserRequest**|  | |
| **userId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No Content |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getBlockedUsers**
> BlockedUsersDto getBlockedUsers()

View list of users you have blocked.

### Example

```typescript
import {
    BlockingEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new BlockingEndpointsApi(configuration);

let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 20)

const { status, data } = await apiInstance.getBlockedUsers(
    pageNumber,
    pageSize
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **pageNumber** | [**number**] |  | (optional) defaults to 1|
| **pageSize** | [**number**] |  | (optional) defaults to 20|


### Return type

**BlockedUsersDto**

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

# **isUserBlocked**
> boolean isUserBlocked()

Check if either you or the user have blocked each other.

### Example

```typescript
import {
    BlockingEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new BlockingEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.isUserBlocked(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

**boolean**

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

# **removeFollower**
> removeFollower()

Remove a follower from your followers list.

### Example

```typescript
import {
    BlockingEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new BlockingEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.removeFollower(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No Content |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reportUser**
> reportUser(reportUserRequest)

Report a user for inappropriate behavior.

### Example

```typescript
import {
    BlockingEndpointsApi,
    Configuration,
    ReportUserRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new BlockingEndpointsApi(configuration);

let userId: string; // (default to undefined)
let reportUserRequest: ReportUserRequest; //

const { status, data } = await apiInstance.reportUser(
    userId,
    reportUserRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **reportUserRequest** | **ReportUserRequest**|  | |
| **userId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No Content |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **unblockUser**
> unblockUser()

Unblock a previously blocked user.

### Example

```typescript
import {
    BlockingEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new BlockingEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.unblockUser(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No Content |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

