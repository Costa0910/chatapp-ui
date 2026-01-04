# NotificationEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**deleteNotification**](#deletenotification) | **DELETE** /api/notifications/{notificationId} | Delete a notification|
|[**getNotificationPreferences**](#getnotificationpreferences) | **GET** /api/notifications/preferences | Get notification preferences|
|[**getUnreadCount**](#getunreadcount) | **GET** /api/notifications/unread-count | Get unread notification count|
|[**getUserNotifications**](#getusernotifications) | **GET** /api/notifications | Get user notifications with pagination|
|[**markAllNotificationsAsRead**](#markallnotificationsasread) | **POST** /api/notifications/read-all | Mark all notifications as read|
|[**markNotificationAsRead**](#marknotificationasread) | **POST** /api/notifications/{notificationId}/read | Mark notification as read|
|[**updateNotificationPreferences**](#updatenotificationpreferences) | **PUT** /api/notifications/preferences | Update notification preferences|

# **deleteNotification**
> deleteNotification()


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

let notificationId: string; // (default to undefined)

const { status, data } = await apiInstance.deleteNotification(
    notificationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **notificationId** | [**string**] |  | defaults to undefined|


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

# **getNotificationPreferences**
> NotificationPreferenceDto getNotificationPreferences()


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

const { status, data } = await apiInstance.getNotificationPreferences();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**NotificationPreferenceDto**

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

# **getUnreadCount**
> number getUnreadCount()


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

const { status, data } = await apiInstance.getUnreadCount();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**number**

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

# **getUserNotifications**
> NotificationsResponse getUserNotifications()


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 20)

const { status, data } = await apiInstance.getUserNotifications(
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

**NotificationsResponse**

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

# **markAllNotificationsAsRead**
> markAllNotificationsAsRead()


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

const { status, data } = await apiInstance.markAllNotificationsAsRead();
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

# **markNotificationAsRead**
> markNotificationAsRead()


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

let notificationId: string; // (default to undefined)

const { status, data } = await apiInstance.markNotificationAsRead(
    notificationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **notificationId** | [**string**] |  | defaults to undefined|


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

# **updateNotificationPreferences**
> updateNotificationPreferences(updateNotificationPreferencesRequest)


### Example

```typescript
import {
    NotificationEndpointsApi,
    Configuration,
    UpdateNotificationPreferencesRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new NotificationEndpointsApi(configuration);

let updateNotificationPreferencesRequest: UpdateNotificationPreferencesRequest; //

const { status, data } = await apiInstance.updateNotificationPreferences(
    updateNotificationPreferencesRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateNotificationPreferencesRequest** | **UpdateNotificationPreferencesRequest**|  | |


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

