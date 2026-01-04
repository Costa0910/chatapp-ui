# SearchEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getPopularGroups**](#getpopulargroups) | **GET** /api/search/popular/groups | Get popular groups|
|[**getRecentSearches**](#getrecentsearches) | **GET** /api/search/history/recent | Get recent searches|
|[**getSuggestedUsers**](#getsuggestedusers) | **GET** /api/search/suggestions/users | Get suggested users|
|[**saveSearchHistory**](#savesearchhistory) | **POST** /api/search/history/save | Save search to history|
|[**searchGroups**](#searchgroups) | **GET** /api/search/groups | Search groups|
|[**searchUsers**](#searchusers) | **GET** /api/search/users | Search users|

# **getPopularGroups**
> Array<GroupSearchResultDto> getPopularGroups()

Get list of popular groups ordered by member count.

### Example

```typescript
import {
    SearchEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SearchEndpointsApi(configuration);

let limit: number; // (optional) (default to 10)

const { status, data } = await apiInstance.getPopularGroups(
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] |  | (optional) defaults to 10|


### Return type

**Array<GroupSearchResultDto>**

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

# **getRecentSearches**
> Array<string> getRecentSearches()

Get user\'s recent search queries.

### Example

```typescript
import {
    SearchEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SearchEndpointsApi(configuration);

const { status, data } = await apiInstance.getRecentSearches();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<string>**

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

# **getSuggestedUsers**
> Array<SuggestedUserDto> getSuggestedUsers()

Get personalized user suggestions based on mutual friends.

### Example

```typescript
import {
    SearchEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SearchEndpointsApi(configuration);

let limit: number; // (optional) (default to 10)

const { status, data } = await apiInstance.getSuggestedUsers(
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] |  | (optional) defaults to 10|


### Return type

**Array<SuggestedUserDto>**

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

# **saveSearchHistory**
> saveSearchHistory(saveSearchHistoryRequest)

Save a search query to user\'s search history.

### Example

```typescript
import {
    SearchEndpointsApi,
    Configuration,
    SaveSearchHistoryRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new SearchEndpointsApi(configuration);

let saveSearchHistoryRequest: SaveSearchHistoryRequest; //

const { status, data } = await apiInstance.saveSearchHistory(
    saveSearchHistoryRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **saveSearchHistoryRequest** | **SaveSearchHistoryRequest**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No Content |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **searchGroups**
> GroupSearchResultDtoSearchResultsDto searchGroups()

Search groups by title with optional filters.

### Example

```typescript
import {
    SearchEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SearchEndpointsApi(configuration);

let query: string; // (optional) (default to '')
let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 20)
let minMembers: number; // (optional) (default to undefined)
let maxMembers: number; // (optional) (default to undefined)
let createdAfter: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.searchGroups(
    query,
    pageNumber,
    pageSize,
    minMembers,
    maxMembers,
    createdAfter
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **query** | [**string**] |  | (optional) defaults to ''|
| **pageNumber** | [**number**] |  | (optional) defaults to 1|
| **pageSize** | [**number**] |  | (optional) defaults to 20|
| **minMembers** | [**number**] |  | (optional) defaults to undefined|
| **maxMembers** | [**number**] |  | (optional) defaults to undefined|
| **createdAfter** | [**string**] |  | (optional) defaults to undefined|


### Return type

**GroupSearchResultDtoSearchResultsDto**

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

# **searchUsers**
> UserSearchResultDtoSearchResultsDto searchUsers()

Search users by name, username, email, bio, or location with filters.

### Example

```typescript
import {
    SearchEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SearchEndpointsApi(configuration);

let query: string; // (optional) (default to '')
let pageNumber: number; // (optional) (default to 1)
let pageSize: number; // (optional) (default to 20)
let isOnline: boolean; // (optional) (default to undefined)
let location: string; // (optional) (default to undefined)
let minFollowers: number; // (optional) (default to undefined)

const { status, data } = await apiInstance.searchUsers(
    query,
    pageNumber,
    pageSize,
    isOnline,
    location,
    minFollowers
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **query** | [**string**] |  | (optional) defaults to ''|
| **pageNumber** | [**number**] |  | (optional) defaults to 1|
| **pageSize** | [**number**] |  | (optional) defaults to 20|
| **isOnline** | [**boolean**] |  | (optional) defaults to undefined|
| **location** | [**string**] |  | (optional) defaults to undefined|
| **minFollowers** | [**number**] |  | (optional) defaults to undefined|


### Return type

**UserSearchResultDtoSearchResultsDto**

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

