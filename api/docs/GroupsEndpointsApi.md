# GroupsEndpointsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addGroupMember**](#addgroupmember) | **POST** /api/groups/{conversationId}/members | Add member to group|
|[**createGroup**](#creategroup) | **POST** /api/groups | Create group|
|[**createGroupInvite**](#creategroupinvite) | **POST** /api/groups/{conversationId}/invites | Create group invite link|
|[**deleteGroup**](#deletegroup) | **DELETE** /api/groups/{conversationId} | Delete group|
|[**getGroupInvites**](#getgroupinvites) | **GET** /api/groups/{conversationId}/invites | Get group invite links|
|[**getGroupMembers**](#getgroupmembers) | **GET** /api/groups/{conversationId}/members | Get group members|
|[**joinGroupViaInvite**](#joingroupviainvite) | **POST** /api/groups/join/{inviteCode} | Join group via invite code|
|[**leaveGroup**](#leavegroup) | **POST** /api/groups/{conversationId}/leave | Leave group|
|[**removeGroupMember**](#removegroupmember) | **DELETE** /api/groups/{conversationId}/members/{userId} | Remove member from group|
|[**updateGroupDetails**](#updategroupdetails) | **PUT** /api/groups/{conversationId} | Update group details|
|[**updateMemberRole**](#updatememberrole) | **PUT** /api/groups/{conversationId}/members/{userId}/role | Update member role|

# **addGroupMember**
> addGroupMember(addMemberRequest)

Adds a mutual follower to the group. Admin/Owner only.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration,
    AddMemberRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let addMemberRequest: AddMemberRequest; //

const { status, data } = await apiInstance.addGroupMember(
    conversationId,
    addMemberRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **addMemberRequest** | **AddMemberRequest**|  | |
| **conversationId** | [**string**] |  | defaults to undefined|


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

# **createGroup**
> ConversationDto createGroup(createGroupRequest)

Creates a new group conversation with mutual followers.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration,
    CreateGroupRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let createGroupRequest: CreateGroupRequest; //

const { status, data } = await apiInstance.createGroup(
    createGroupRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createGroupRequest** | **CreateGroupRequest**|  | |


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

# **createGroupInvite**
> CreateInviteResponse createGroupInvite(createInviteRequest)

Generates a unique invite code for joining a group. Only admins and owners can create invites.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration,
    CreateInviteRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let createInviteRequest: CreateInviteRequest; //

const { status, data } = await apiInstance.createGroupInvite(
    conversationId,
    createInviteRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createInviteRequest** | **CreateInviteRequest**|  | |
| **conversationId** | [**string**] |  | defaults to undefined|


### Return type

**CreateInviteResponse**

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

# **deleteGroup**
> deleteGroup()

Deletes the entire group. Owner only.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)

const { status, data } = await apiInstance.deleteGroup(
    conversationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|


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

# **getGroupInvites**
> Array<GroupInvitationDto> getGroupInvites()

Returns active invite links for a group. Only admins and owners can view invites.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)

const { status, data } = await apiInstance.getGroupInvites(
    conversationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|


### Return type

**Array<GroupInvitationDto>**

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

# **getGroupMembers**
> Array<GroupMemberDto> getGroupMembers()

Returns all members of the group with their roles.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)

const { status, data } = await apiInstance.getGroupMembers(
    conversationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|


### Return type

**Array<GroupMemberDto>**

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

# **joinGroupViaInvite**
> JoinViaInviteResponse joinGroupViaInvite()

Join a group conversation using an invite code.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let inviteCode: string; // (default to undefined)

const { status, data } = await apiInstance.joinGroupViaInvite(
    inviteCode
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **inviteCode** | [**string**] |  | defaults to undefined|


### Return type

**JoinViaInviteResponse**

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

# **leaveGroup**
> leaveGroup()

Leave the group. Ownership transfers if Owner leaves.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)

const { status, data } = await apiInstance.leaveGroup(
    conversationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|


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

# **removeGroupMember**
> removeGroupMember()

Removes a member from the group. Admin/Owner only.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let userId: string; // (default to undefined)

const { status, data } = await apiInstance.removeGroupMember(
    conversationId,
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **conversationId** | [**string**] |  | defaults to undefined|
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

# **updateGroupDetails**
> updateGroupDetails(updateGroupRequest)

Updates group title and avatar. Admin/Owner only.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration,
    UpdateGroupRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let updateGroupRequest: UpdateGroupRequest; //

const { status, data } = await apiInstance.updateGroupDetails(
    conversationId,
    updateGroupRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateGroupRequest** | **UpdateGroupRequest**|  | |
| **conversationId** | [**string**] |  | defaults to undefined|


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

# **updateMemberRole**
> updateMemberRole(updateMemberRoleRequest)

Promotes/demotes a member. Owner only.

### Example

```typescript
import {
    GroupsEndpointsApi,
    Configuration,
    UpdateMemberRoleRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new GroupsEndpointsApi(configuration);

let conversationId: string; // (default to undefined)
let userId: string; // (default to undefined)
let updateMemberRoleRequest: UpdateMemberRoleRequest; //

const { status, data } = await apiInstance.updateMemberRole(
    conversationId,
    userId,
    updateMemberRoleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMemberRoleRequest** | **UpdateMemberRoleRequest**|  | |
| **conversationId** | [**string**] |  | defaults to undefined|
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

