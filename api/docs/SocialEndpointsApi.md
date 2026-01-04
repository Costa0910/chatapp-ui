# SocialEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**acceptFollowRequest**](#acceptfollowrequest) | **POST** /api/users/follow-requests/{followerId}/accept | Accept a follow request|
|[**cancelFollowRequest**](#cancelfollowrequest) | **DELETE** /api/users/follow-requests/{targetUserId} | Cancel a follow request|
|[**followUser**](#followuser) | **POST** /api/users/{targetUserId}/follow | Follow a user|
|[**getFollowers**](#getfollowers) | **GET** /api/users/{userId}/followers | Get user\&#39;s followers|
|[**getFollowing**](#getfollowing) | **GET** /api/users/{userId}/following | Get users being followed|
|[**getMyFollowRequests**](#getmyfollowrequests) | **GET** /api/users/me/follow-requests | Get my follow requests|
|[**getMySentFollowRequests**](#getmysentfollowrequests) | **GET** /api/users/me/sent-follow-requests | Get my sent follow requests|
|[**rejectFollowRequest**](#rejectfollowrequest) | **POST** /api/users/follow-requests/{followerId}/reject | Reject a follow request|
|[**sendFollowRequest**](#sendfollowrequest) | **POST** /api/users/{targetUserId}/follow-request | Send a follow request|
|[**unfollowUser**](#unfollowuser) | **DELETE** /api/users/{targetUserId}/follow | Unfollow a user|

# **acceptFollowRequest**
> acceptFollowRequest()

Accepts a follow request from the specified follower.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let followerId: string; // (default to undefined)

const { status, data } = await apiInstance.acceptFollowRequest(
    followerId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **followerId** | [**string**] |  | defaults to undefined|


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

# **cancelFollowRequest**
> cancelFollowRequest()

Cancels a pending follow request to the target user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let targetUserId: string; // (default to undefined)

const { status, data } = await apiInstance.cancelFollowRequest(
    targetUserId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targetUserId** | [**string**] |  | defaults to undefined|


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

# **followUser**
> followUser()

Creates a follower relationship between the current user and the target user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let targetUserId: string; // (default to undefined)

const { status, data } = await apiInstance.followUser(
    targetUserId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targetUserId** | [**string**] |  | defaults to undefined|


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

# **getFollowers**
> Array<UserDto> getFollowers()

Returns the list of users following the specified user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.getFollowers(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

**Array<UserDto>**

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

# **getFollowing**
> Array<UserDto> getFollowing()

Returns the list of users that the specified user is following.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.getFollowing(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

**Array<UserDto>**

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

# **getMyFollowRequests**
> Array<FollowRequestDto> getMyFollowRequests()

Returns a list of follow requests received by the current user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

const { status, data } = await apiInstance.getMyFollowRequests();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<FollowRequestDto>**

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

# **getMySentFollowRequests**
> Array<FollowRequestDto> getMySentFollowRequests()

Returns a list of follow requests sent by the current user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

const { status, data } = await apiInstance.getMySentFollowRequests();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<FollowRequestDto>**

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

# **rejectFollowRequest**
> rejectFollowRequest()

Rejects a follow request from the specified follower.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let followerId: string; // (default to undefined)

const { status, data } = await apiInstance.rejectFollowRequest(
    followerId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **followerId** | [**string**] |  | defaults to undefined|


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

# **sendFollowRequest**
> sendFollowRequest()

Sends a follow request to the target user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let targetUserId: string; // (default to undefined)

const { status, data } = await apiInstance.sendFollowRequest(
    targetUserId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targetUserId** | [**string**] |  | defaults to undefined|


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

# **unfollowUser**
> unfollowUser()

Removes the follower relationship between the current user and the target user.

### Example

```typescript
import {
    SocialEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SocialEndpointsApi(configuration);

let targetUserId: string; // (default to undefined)

const { status, data } = await apiInstance.unfollowUser(
    targetUserId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targetUserId** | [**string**] |  | defaults to undefined|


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

