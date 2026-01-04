# ProfilesEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getMyProfile**](#getmyprofile) | **GET** /api/profiles/me | Get my profile|
|[**getMySettings**](#getmysettings) | **GET** /api/profiles/me/settings | Get privacy settings|
|[**getUserProfile**](#getuserprofile) | **GET** /api/profiles/{userId} | Get user profile|
|[**updateMyProfile**](#updatemyprofile) | **PUT** /api/profiles/me | Update my profile|
|[**updatePrivacySettings**](#updateprivacysettings) | **PUT** /api/profiles/me/settings | Update privacy settings|
|[**uploadProfilePicture**](#uploadprofilepicture) | **POST** /api/profiles/me/picture | Upload profile picture|

# **getMyProfile**
> UserProfileDto getMyProfile()

Returns the authenticated user\'s full profile.

### Example

```typescript
import {
    ProfilesEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProfilesEndpointsApi(configuration);

const { status, data } = await apiInstance.getMyProfile();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**UserProfileDto**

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

# **getMySettings**
> UserSettingsDto getMySettings()

Returns user\'s privacy and notification settings.

### Example

```typescript
import {
    ProfilesEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProfilesEndpointsApi(configuration);

const { status, data } = await apiInstance.getMySettings();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**UserSettingsDto**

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

# **getUserProfile**
> UserProfileDto getUserProfile()

View another user\'s profile (respects privacy settings).

### Example

```typescript
import {
    ProfilesEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProfilesEndpointsApi(configuration);

let userId: string; // (default to undefined)

const { status, data } = await apiInstance.getUserProfile(
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userId** | [**string**] |  | defaults to undefined|


### Return type

**UserProfileDto**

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

# **updateMyProfile**
> updateMyProfile(updateProfileRequest)

Updates bio, location, website, etc.

### Example

```typescript
import {
    ProfilesEndpointsApi,
    Configuration,
    UpdateProfileRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ProfilesEndpointsApi(configuration);

let updateProfileRequest: UpdateProfileRequest; //

const { status, data } = await apiInstance.updateMyProfile(
    updateProfileRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProfileRequest** | **UpdateProfileRequest**|  | |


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

# **updatePrivacySettings**
> updatePrivacySettings(updatePrivacySettingsRequest)

Updates privacy and notification preferences.

### Example

```typescript
import {
    ProfilesEndpointsApi,
    Configuration,
    UpdatePrivacySettingsRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ProfilesEndpointsApi(configuration);

let updatePrivacySettingsRequest: UpdatePrivacySettingsRequest; //

const { status, data } = await apiInstance.updatePrivacySettings(
    updatePrivacySettingsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updatePrivacySettingsRequest** | **UpdatePrivacySettingsRequest**|  | |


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

# **uploadProfilePicture**
> ProfilePictureResponse uploadProfilePicture()

Uploads a new profile picture (max 5MB).

### Example

```typescript
import {
    ProfilesEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProfilesEndpointsApi(configuration);

let file: File; // (default to undefined)

const { status, data } = await apiInstance.uploadProfilePicture(
    file
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **file** | [**File**] |  | defaults to undefined|


### Return type

**ProfilePictureResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

