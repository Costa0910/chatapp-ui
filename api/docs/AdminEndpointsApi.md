# AdminEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getActiveSuspensions**](#getactivesuspensions) | **GET** /api/admin/suspensions | Get active user suspensions|
|[**getAdminActionLogs**](#getadminactionlogs) | **GET** /api/admin/action-logs | Get admin action audit log|
|[**getPendingReports**](#getpendingreports) | **GET** /api/admin/reports/pending | Get pending user reports|
|[**resolveReport**](#resolvereport) | **POST** /api/admin/reports/{reportId}/resolve | Resolve a user report|
|[**reviewReport**](#reviewreport) | **POST** /api/admin/reports/{reportId}/review | Mark report as reviewed|
|[**suspendUser**](#suspenduser) | **POST** /api/admin/users/{userId}/suspend | Suspend a user account|
|[**unsuspendUser**](#unsuspenduser) | **POST** /api/admin/users/{userId}/unsuspend | Lift user suspension|

# **getActiveSuspensions**
> AdminSuspensionsDto getActiveSuspensions()


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 20)

const { status, data } = await apiInstance.getActiveSuspensions(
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

**AdminSuspensionsDto**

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

# **getAdminActionLogs**
> AdminActionLogsDto getAdminActionLogs()


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 50)
let action: string; // (optional) (default to undefined)
let targetUserId: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.getAdminActionLogs(
    pageNumber,
    pageSize,
    action,
    targetUserId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **pageNumber** | [**number**] |  | (optional) defaults to 1|
| **pageSize** | [**number**] |  | (optional) defaults to 50|
| **action** | [**string**] |  | (optional) defaults to undefined|
| **targetUserId** | [**string**] |  | (optional) defaults to undefined|


### Return type

**AdminActionLogsDto**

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

# **getPendingReports**
> AdminReportsDto getPendingReports()


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 20)

const { status, data } = await apiInstance.getPendingReports(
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

**AdminReportsDto**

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

# **resolveReport**
> resolveReport(resolveReportRequest)


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration,
    ResolveReportRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let reportId: string; // (default to undefined)
let resolveReportRequest: ResolveReportRequest; //

const { status, data } = await apiInstance.resolveReport(
    reportId,
    resolveReportRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resolveReportRequest** | **ResolveReportRequest**|  | |
| **reportId** | [**string**] |  | defaults to undefined|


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

# **reviewReport**
> reviewReport()


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let reportId: string; // (default to undefined)

const { status, data } = await apiInstance.reviewReport(
    reportId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **reportId** | [**string**] |  | defaults to undefined|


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

# **suspendUser**
> suspendUser(suspendUserRequest)


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration,
    SuspendUserRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let userId: string; // (default to undefined)
let suspendUserRequest: SuspendUserRequest; //

const { status, data } = await apiInstance.suspendUser(
    userId,
    suspendUserRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **suspendUserRequest** | **SuspendUserRequest**|  | |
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

# **unsuspendUser**
> unsuspendUser()


### Example

```typescript
import {
    AdminEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.unsuspendUser(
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

