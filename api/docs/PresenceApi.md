# PresenceApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getMultiplePresences**](#getmultiplepresences) | **POST** /api/presence/batch | |
|[**getOnlineFollowers**](#getonlinefollowers) | **GET** /api/presence/online-followers | |
|[**getUserPresence**](#getuserpresence) | **GET** /api/presence/{userId} | |
|[**recordUserActivity**](#recorduseractivity) | **POST** /api/presence/activity | Record user activity heartbeat|
|[**updatePresenceStatus**](#updatepresencestatus) | **PUT** /api/presence/status | |

# **getMultiplePresences**
> Array<UserPresenceDto> getMultiplePresences(requestBody)


### Example

```typescript
import {
    PresenceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PresenceApi(configuration);

let requestBody: Array<string>; //

const { status, data } = await apiInstance.getMultiplePresences(
    requestBody
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **requestBody** | **Array<string>**|  | |


### Return type

**Array<UserPresenceDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getOnlineFollowers**
> any getOnlineFollowers()


### Example

```typescript
import {
    PresenceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PresenceApi(configuration);

const { status, data } = await apiInstance.getOnlineFollowers();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**any**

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

# **getUserPresence**
> UserPresenceDto getUserPresence()


### Example

```typescript
import {
    PresenceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PresenceApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.getUserPresence(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

**UserPresenceDto**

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

# **recordUserActivity**
> recordUserActivity()

Updates last-active timestamp and keeps presence fresh.

### Example

```typescript
import {
    PresenceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PresenceApi(configuration);

const { status, data } = await apiInstance.recordUserActivity();
```

### Parameters
This endpoint does not have any parameters.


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

# **updatePresenceStatus**
> UserPresenceDto updatePresenceStatus(updatePresenceRequest)


### Example

```typescript
import {
    PresenceApi,
    Configuration,
    UpdatePresenceRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new PresenceApi(configuration);

let updatePresenceRequest: UpdatePresenceRequest; //

const { status, data } = await apiInstance.updatePresenceStatus(
    updatePresenceRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updatePresenceRequest** | **UpdatePresenceRequest**|  | |


### Return type

**UserPresenceDto**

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

