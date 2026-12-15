# Files.com JavaScript SDK

The Files.com JavaScript SDK lets JavaScript applications manage files, folders, users, and other resources through the Files.com API.

The [developer documentation](https://developers.files.com/javascript/) provides the complete API reference and additional guides for integrating the SDK into your application.

## Node.js Requirements

Version 2 of the `files.com` package requires Node.js 22 or later in the application that runs the SDK. Use a maintained Node.js release with current security patches. Tools that build, bundle or test your application have their own Node.js requirements.

If your application runs on an earlier Node.js version, keep your existing 1.x version of `files.com` until you upgrade Node.js, then move to version 2.

## Introduction

For integration choices and credential scope, start with [SDKs & APIs](https://www.files.com/docs/clients-and-protocols/sdks-and-apis). [Scripts, APIs & Application Workflows](https://www.files.com/docs/automated-workflows/scripts-apis-and-application-workflows) explains how to coordinate Files.com operations with the work your application owns.

The Files.com JavaScript SDK gives your application access to file and folder operations as well as administrative tasks, such as adding or removing users, onboarding partners and retrieving information about Automations.

The SDK uses HTTPS on port 443 for API requests and file transfers, so you usually do not need to open additional firewall ports. Your network must allow outbound HTTPS connections to Files.com and the storage hosts used for transfers.

### JavaScript is a Core Focus at Files.com

Several Files.com integrations use this SDK directly. We continue to develop and maintain it for those integrations and for the customer applications that depend on it.

### Installation

To install the package, use `yarn` or `npm`:

```shell
yarn add files.com
```

or

```shell
npm install files.com
```

### Usage

#### Import and Initialize

```js
import Files from "files.com/lib/Files.js";
```

##### `require()` vs. `import`

The examples use ES6 `import` syntax. If your application uses CommonJS `require()` instead, include `.default` when importing the SDK, as shown below:

```js
const Files = require("files.com/lib/Files.js").default;
const User = require("files.com/lib/models/User.js").default;

// destructure to directly assign a named export
const { LogLevel } = require("files.com/lib/Logger.js").default;
```

Explore the [files-sdk-javascript](https://github.com/Files-com/files-sdk-javascript) code on GitHub.

### Getting Support

The Files.com Support team provides official support for all of our official Files.com integration tools.

To initiate a support conversation, you can send an [Authenticated Support Request](https://www.files.com/docs/support-and-services/requesting-support) or simply send an E-Mail to support@files.com.

## Authentication

There are two ways to authenticate: API Key authentication and Session-based authentication.

### Authenticate with an API Key

Authenticating with an API key is the recommended authentication method for most scenarios, and is
the method used in the examples on this site.

To use an API Key, first generate an API key from the [web
interface](https://www.files.com/docs/security/authentication-and-credentials/api-keys) or [via the API or an
SDK](https://developers.files.com/javascript/resources/developers/api-keys).

A user key follows its account's permissions, narrowed by the key's permission scope, Workspace, and any path restriction on file operations. It can perform administrative operations only when both the account and key permit them. [API Keys](https://www.files.com/docs/security/authentication-and-credentials/api-keys) explains credential scope and lifecycle; [Workspaces](https://developers.files.com/javascript/overview/workspaces) explains request context and delegated administration.

```javascript title="Example Request"
import Files from 'files.com/lib/Files.js';
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

Files.setApiKey('YOUR_API_KEY');

try {
  // Alternatively, you can specify the API key on a per-object basis in the second parameter to a model constructor.
  const user = new User(params, { apiKey: 'YOUR_API_KEY' });

  // You may also specify the API key on a per-request basis in the final parameter to static methods.
  await User.find(id, params, { apiKey: 'YOUR_API_KEY' });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

Don't forget to replace the placeholder, `YOUR_API_KEY`, with your actual API key.

### Authenticate with a Session

Create a session with the username and password of an active user. The session uses that user's permissions, including any delegated administrative access. [Workspaces](https://developers.files.com/javascript/overview/workspaces) describes account scope and administrative access.

Sessions use the same timeout settings as sessions in the web interface. When a session expires, create a new one and use it to authenticate subsequent SDK calls. The SDK does not renew sessions automatically because doing so would require keeping your password in memory without your explicit consent.

#### Logging In

To create a session, call `Session.create()` with the user's username and password. The returned session object can be used to authenticate subsequent SDK calls.

```javascript title="Example Request"
import Session from 'files.com/lib/models/Session.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  const session = await Session.create({ username: 'motor', password: 'vroom' });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

#### Using a Session

Once you have created a session, you can configure it globally or use it to authenticate a particular object or request.

```javascript title="Example Request"
import Files from 'files.com/lib/Files.js';
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

// You may set the returned session ID to be used by default for subsequent requests.
Files.setSessionId(session.id);

try {
  // Alternatively, you can specify the session ID on a per-object basis in the second parameter to a model constructor.
  const user = new User(params, { session_id: session.id });

  // You may also specify the session ID on a per-request basis in the final parameter to static methods.
  await User.find(id, params, { session_id: session.id });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

The `sessionId` option is also supported. An explicit per-request or per-object
`apiKey` takes precedence over session authentication. Otherwise, a session takes
precedence over the globally configured API key.

#### Logging Out

To end the session used to authenticate a request, call `Session.destroy()`.

```javascript title="Example Request"
import Session from 'files.com/lib/models/Session.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  await Session.destroy();
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

## Configuration

You can configure the SDK globally by calling methods on the `Files` object, or create a `FilesClient` with its own settings when calls need independent configurations.

### Configuration Options

#### Base URL

Setting a base URL is optional for most sites. Use your site's full HTTPS address, such as `https://MY-SUBDOMAIN.files.com`, to identify the site even when authentication fails. This allows those failures to appear in your site's API logs. Without a site-specific URL, Files.com cannot associate an authentication failure with your site or record it in those logs.

You must set a site-specific base URL if your site has global acceleration disabled. You can also point the SDK at a mock server for development or CI.

```javascript title="Example setting"
import Files from 'files.com/lib/Files.js';

Files.setBaseUrl("https://MY-SUBDOMAIN.files.com");
```

#### Log Level

Supported values:

* LogLevel.NONE
* LogLevel.ERROR
* LogLevel.WARN
* LogLevel.INFO (default)
* LogLevel.DEBUG

```javascript title="Example setting"
import Files from 'files.com/lib/Files.js';
import { LogLevel } from 'files.com/lib/Logger.js';

Files.setLogLevel(LogLevel.INFO);
```

#### Debugging

Enable debug logging of API requests and/or response headers. Both settings default to `false`.

```javascript title="Example setting"
import Files from 'files.com/lib/Files.js';

Files.configureDebugging({
  debugRequest: true,
  debugResponseHeaders: true,
});
```

#### Network Settings

`networkTimeout` (in seconds, 110 by default) limits each attempt of a request as one budget, from sending it until its
response body has been read to its end; 0 or less sets no limit. An attempt that runs out of time before its response
arrives is retried like a network failure, up to `maxNetworkRetries`, and one whose body stops arriving fails with a
"Request timed out" `FilesError`. Each retry has a budget of its own, and the wait between attempts counts toward none.
Nothing limits a call as a whole: give it a `signal` in its options, such as `AbortSignal.timeout(milliseconds)`, for
that.

Aborting a call's `signal` stops its requests at once, a wait before a retry included, and starts no further attempt.
The call rejects with the signal's reason, unchanged, or, when the runtime gives none, an `Error` named `AbortError`.

A body that a call returns unread, as a stream, stays within its attempt until it has been read to its end: if the
budget runs out, or the signal is aborted, before then, the call has already resolved, so the stream is stopped and
fails with an error instead.

```javascript title="Example setting"
import Files from 'files.com/lib/Files.js';

Files.configureNetwork({
  // max retries (default: 3)
  maxNetworkRetries: 3,

  // minimum delay in seconds before retrying (default: 0.1)
  minNetworkRetryDelay: 0.1,

  // max delay in seconds before retrying (default: 1.5)
  maxNetworkRetryDelay: 1.5,

  // network timeout in seconds (default: 110.0)
  networkTimeout: 110.0,

  // auto-fetch all pages when results span multiple pages (default: `true`)
  autoPaginate: true,
});
```

#### Regional Relocation

When a site must be reached through another host, Files.com answers with a lockout region mismatch that names that
host. The SDK sends the same request again to the named host, as one of its `maxNetworkRetries` retries,
when the host is `files.com` or one of its subdomains over HTTPS on the default port. This keeps the request's
credentials and body within Files.com. The client, or the global settings, then uses that host for later calls.

Set `trustRegionHost` to approve any other HTTPS origin, such as your site's custom domain. It receives the origin
Files.com named and the request's original origin, and approves the move by returning `true`. Set
`followRegionMismatch: false` to handle mismatches yourself. The error's `regionMismatch` then describes the host, its
origin and the reason it was not followed. Both settings belong to a client or to `Files.configureNetwork()`.

```javascript title="Example setting"
import Files from 'files.com/lib/Files.js';

Files.configureNetwork({
  trustRegionHost: origin => origin === 'https://files.example.com',
});
```

## Sort and Filter

Several of the Files.com API resources have list operations that return multiple instances of the
resource. The List operations can be sorted and filtered.

### Sorting

To sort the returned data, pass in the ```sort_by``` method argument.

Each resource supports a unique set of valid sort fields and can only be sorted by one field at a
time.

Use a JavaScript object with the field name as its key and `"asc"` or `"desc"` as its value.

#### Folder Listing Order

Folder listings always place folders before files, regardless of the requested sort order. The sort parameters apply within each group. This preserves compatibility with the folder-first order used by other file-transfer and file-sharing services.

```javascript title="Sort Example"
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  // Users, sorted by username in ascending order.
  const users = await User.list({
    sort_by: { username: "asc" }
  });

  users.forEach(user => {
    console.log(user.username);
  });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

### Filtering

Filters apply selection criteria to the underlying query that returns the results. They can be
applied individually or combined with other filters, and the resulting data can be sorted by a
single field.

Each resource supports a unique set of valid filter fields, filter combinations, and combinations of
filters and sort fields.

Use a JavaScript object with the field name as its key and the comparison value as its value.

#### Filter Types

| Filter | Type | Description |
| --------- | --------- | --------- |
| `filter` | Exact | Find resources that have an exact field value match to a passed in value. (i.e., FIELD_VALUE = PASS_IN_VALUE). |
| `filter_prefix` | Pattern | Find resources where the specified field is prefixed by the supplied value. This is applicable to values that are strings. |
| `filter_gt` | Range | Find resources that have a field value that is greater than the passed in value.  (i.e., FIELD_VALUE > PASS_IN_VALUE). |
| `filter_gteq` | Range | Find resources that have a field value that is greater than or equal to the passed in value.  (i.e., FIELD_VALUE >=  PASS_IN_VALUE). |
| `filter_lt` | Range | Find resources that have a field value that is less than the passed in value.  (i.e., FIELD_VALUE < PASS_IN_VALUE). |
| `filter_lteq` | Range | Find resources that have a field value that is less than or equal to the passed in value.  (i.e., FIELD_VALUE \<= PASS_IN_VALUE). |

```javascript title="Exact Filter Example"
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  // Users who are not site admins.
  const users = await User.list({
    filter: { not_site_admin: true }
  });

  users.forEach(user => {
    console.log(user.username);
  });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

```javascript title="Range Filter Example"
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  // Users who have logged in on or after 2024-01-01.
  const users = await User.list({
    filter_gteq: { last_login_at: "2024-01-01" }
  });

  users.forEach(user => {
    console.log(user.username);
  });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

```javascript title="Pattern Filter Example"
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  // Users whose usernames start with 'test'.
  const users = await User.list({
    filter_prefix: { username: "test" }
  });

  users.forEach(user => {
    console.log(user.username);
  });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

```javascript title="Combination Filter with Sort Example"
import User from 'files.com/lib/models/User.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  // Users whose usernames start with 'test' and are not site admins, sorted by last login date.
  const users = await User.list({
    filter_prefix: { username: "test" },
    filter: { not_site_admin: true },
    sort_by: { last_login_at: "asc" }
  });

  users.forEach(user => {
    console.log(user.username);
  });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

## Paths

Files.com preserves the spelling of file and folder paths while comparing them using shared case and Unicode rules. Use the SDK comparison helpers when matching paths locally.
<div></div>

### Capitalization

Files.com uses case-insensitive path matching based on its fixed Unicode comparison map.

For example, the following paths have the same comparison key:

| Path Variant                          | Comparison Key              |
|---------------------------------------|------------------------------|
| `Documents/Reports/Q1.pdf`            | `documents/reports/q1.pdf`  |
| `documents/reports/q1.PDF`            | `documents/reports/q1.pdf`  |
| `DOCUMENTS/REPORTS/Q1.PDF`            | `documents/reports/q1.pdf`  |

This behavior applies across:
- API requests
- Folder and file lookup operations
- Automations and workflows

See also: [Case Sensitivity Documentation](https://www.files.com/docs/files-and-folders/file-system-semantics/case-sensitivity)

The `pathNormalizer.same` function in the Files.com SDK is designed to help you determine if two paths on
your native file system would be considered the same on Files.com. This is particularly important
when handling errors related to duplicate file names and when developing tools for folder
synchronization.

```javascript title="Compare Case-Insensitive Files and Paths"
import { pathNormalizer } from 'files.com/lib/utils.js';

if (pathNormalizer.same('Fïłèńämê.Txt', 'filename.txt')) {
  // the paths are the same
}
```

### Slashes

Use `/` between folder and file names, without leading or trailing slashes. SDK normalization helpers convert backslashes to `/`, remove duplicate separators, and discard exact `.` and `..` components. Discarding `..` leaves the preceding folder name intact.

| Input | Normalized path |
|-------|-----------------|
| `folder/subfolder/file.txt` | `folder/subfolder/file.txt` |
| `/folder/subfolder/file.txt` | `folder/subfolder/file.txt` |
| `folder/subfolder/file.txt/` | `folder/subfolder/file.txt` |
| `//folder//file.txt` | `folder/file.txt` |
| `folder/../file.txt` | `folder/file.txt` |

<div></div>

### Unicode and Path Comparison

Files.com compares paths using a fixed mapping shared by the server and SDKs. It treats case and many accent differences as equivalent: `Résumé.txt` and `resume.txt` identify the same file, as do `q` followed by a combining acute accent and `q`. The mapping also handles other equivalences, such as Hiragana and Katakana. Lowercasing or applying a standard Unicode normalization form alone does not reproduce these rules.

SDK comparison helpers normalize path separators and dot segments, then apply the bundled [versioned comparison map](https://github.com/Files-com/files-sdk-javascript/blob/master/shared/path_comparison.json). The [shared examples](https://github.com/Files-com/files-sdk-javascript/blob/master/shared/comparison_examples.json) give exact comparison results for integrations that implement their own matching. The map uses hexadecimal Unicode scalar values as keys: a missing entry preserves the character, an empty replacement removes it, and other replacements may contain several characters. Apply each replacement once without normalizing or lowercasing the result again.

Use comparison results only for matching. Send the original path spelling in API requests and preserve it for display and local filenames; comparison results can have a different spelling or length.

Trailing whitespace is significant for comparison. `report.txt` and `report.txt ` are different file paths, and SDK helpers preserve spaces, tabs, and newlines. Folder names cannot end in whitespace. See [Unicode Normalization](https://www.files.com/docs/files-and-folders/file-system-semantics/unicode-normalization) for the complete path rules.

<div></div>

## Workspaces

A Workspace groups files, users, groups, Partners, integrations, and workflows within a Files.com Site. An integration can provision a Workspace for a department or project and delegate its operation to a team without making that team Site Administrators. Every Site has a Default Workspace, with ID `0`; additional Workspaces have their own IDs and root folders.

Account membership, request context, and permission grants serve different purposes. Creating an account in a Workspace determines where it belongs. Selecting a Workspace determines which resources a request operates on. A permission grant determines what the caller can do there. Selecting a Workspace never grants access to it.

### Accounts and Administrative Access

A user's or group's `workspace_id` identifies the Workspace the account belongs to. Accounts belonging to a Custom Workspace stay within it. Default Workspace users and groups can receive permissions in one or more Custom Workspaces while keeping their existing accounts in Workspace `0`.

| Account | Workspace Administrator assignment | Scope |
| --- | --- | --- |
| User belonging to a Custom Workspace | Set the user's `workspace_admin` to `true`. | That user's own Custom Workspace. |
| Default Workspace user | Create an `admin` Permission for the user on a Custom Workspace's root folder. | Each Custom Workspace with a root grant. |
| Default Workspace group | Create an `admin` Permission for the group on a Custom Workspace's root folder. | Every member inherits administration of each Workspace with a root grant. |

`workspace_admin` is not a summary of a user's effective administrative access. A Default Workspace user can administer a Custom Workspace through a direct or group root grant while their `workspace_admin` remains `false`. Groups have no `workspace_admin` field. See [Users](https://developers.files.com/javascript/resources/user-accounts/users) and [Groups](https://developers.files.com/javascript/resources/user-accounts/groups) for account fields.

An `admin` grant on the **Custom Workspace root** provides full Workspace Administrator authority over its files, users, groups, Partners, workflows, and integrations. An `admin` grant on a subfolder provides Folder Admin authority over that folder and its descendants; it does not provide Workspace administration. Other permission levels provide their corresponding folder access without Workspace administration. [Permissions](https://developers.files.com/javascript/resources/user-accounts/permissions) defines the levels.

Site Administrators manage cross-Workspace assignments to Default Workspace accounts. Workspace Administrators manage accounts and permissions within their own scope. Site Administrators retain access to every Workspace; adding a Workspace grant does not narrow Site Administrator authority. The [product documentation](https://www.files.com/docs/workspaces/workspace-administrators) explains the administrator's operational scope and site-wide controls.

### Request Context and API Keys

You can include the `X-Files-Workspace-Id` REST header to select a Workspace for a request. SDK request options and CLI configuration send that same selection. When a Workspace is selected, Workspace-scoped resources are listed, created, and changed within that context, and ordinary paths are relative to its root.

A resource's `workspace_id` request field describes the resource's Workspace membership. It is separate from the SDK's Workspace request option or REST header. Creating a Workspace-scoped resource in a Custom Workspace defaults its `workspace_id` to the selected Workspace; a mismatching membership value is rejected with `not-authorized/insufficient-permission-for-params`.

Selecting another Workspace with an API key requires a **Full Access key created in the Default Workspace**. A user key follows that user's current access, including group permissions. A site-wide Full Access key created in the Default Workspace has Site Administrator authority in every Workspace. A Files Only key stays in its creation Workspace, even if its user has cross-Workspace access. Any key created in a Custom Workspace stays within that Workspace. Selecting another context with these confined keys is rejected with `bad-request/invalid-workspace-id-header`.

An account belonging to a Custom Workspace is scoped there when it authenticates normally. For a Default Workspace user, explicitly select the intended Workspace for an integration rather than relying on an interactive login preference. [API Keys](https://developers.files.com/javascript/resources/developers/api-keys) and [Authentication](https://developers.files.com/javascript/overview/authentication) cover credentials.

The Files.com JavaScript SDK supports workspace scoping by using the `Files.setWorkspaceId` configuration method. Scope a single request by passing `workspaceId` in the request options.

The adjacent scoping example uses a credential authorized for the selected Workspace. A group member uses their own Full Access user key from the Default Workspace; the Site Administrator credential used to assign the grant is not needed for their day-to-day work.

```javascript title="Example Request"
import Folder from "files.com/lib/models/Folder"
import Files from "files.com"

Files.setWorkspaceId(123)

Folder.listFor("/", {}, { workspaceId: 456 })
```

### Delegating a Workspace to an Existing Group

An operations team already represented by a Default Workspace group can administer a Custom Workspace through one root Permission. The group and its members stay in the Default Workspace, so the same team can receive different access in other Workspaces.

First retrieve the target [Workspace](https://developers.files.com/javascript/resources/settings/workspaces) and [Group](https://developers.files.com/javascript/resources/user-accounts/groups) IDs as a Site Administrator in Workspace `0`. The examples use Workspace `123`, group `456`, and member user `789`; replace them with your own IDs. Confirm that the group belongs to Workspace `0` and that the intended user is a member.

Create the Permission using a Default Workspace Full Access site-wide key or a Full Access user key belonging to a Site Administrator. Keep the request context at `0` and use the qualified root path `_/Workspaces/123`. Set `group_id` to the group's ID, `permission` to `admin`, and `recursive` to `true`. Save the returned Permission `id` for later removal. For an individual Default Workspace user, use `user_id` instead of `group_id`.

For a Default Workspace group, a Site Administrator can also select Workspace `123` and use an empty `path` to grant access to its root. The qualified path in Workspace `0` works for both Default Workspace users and groups and keeps the account scope and target Workspace explicit. Appending a subfolder to the path would grant Folder Admin access instead of Workspace Administrator authority.

After the grant, make a request as the member, using their own credential with Workspace `123` selected, such as listing that Workspace's root folder. That member can work with the Workspace's files and perform Workspace Administrator operations, such as managing its users, Partners, and integrations. A Site Administrator's successful request does not establish that the member has the intended access.

```javascript title="Grant group administration"
import Files from 'files.com'
import Permission from 'files.com/lib/models/Permission.js'

Files.setWorkspaceId(0)
const grant = await Permission.create({
  path: '_/Workspaces/123',
  group_id: 456,
  permission: 'admin',
  recursive: true,
}, { workspaceId: 0 })
console.log(grant.id)
```

### Permission Inspection and Removal

List the member's Permissions with `user_id` and `include_groups=true` to include grants inherited through group membership. Listing only direct user grants can miss the Permission that provides Workspace administration. In Workspace `0`, the Custom Workspace root appears as `_/Workspaces/123`; in Workspace `123`, paths are relative to that root. Inspect the root path and `permission=admin`, rather than treating the user's `workspace_admin` field as their effective administrative access.

Permission lists show individual grants, rather than a single flag for effective administrative access. Membership in several groups combines their access. A Permission using `group_ids` instead of `group_id` requires membership in all the specified groups; it is not a shorthand for assigning the same grant to several independent groups.

Removing a member ends access received through that group. Deleting the root Permission ends the group's Workspace Administrator grant for every member. These changes leave independent direct and other group grants in place, so review all applicable grants when withdrawing access. Default Workspace user API keys follow those permission changes without being recreated.

Group membership maintained through SCIM follows the same rule. A Group Admin allowed to add members can give those users the group's existing Workspace Administrator access. Choose who manages the group with that authority in mind.

Delete the Permission by its returned `id` as the Site Administrator in Workspace `0`. The removal examples use Permission ID `9001`; replace it with the ID returned by your create request. Permissions are created and deleted, rather than updated in place. If narrower folder access is still needed, assign it explicitly; deleting a broad grant does not restore narrower grants it previously replaced.

```javascript title="Inspect member grants and remove the group grant"
const grants = await Permission.list(
  { user_id: '789', include_groups: true }, { workspaceId: 0 }
)
await new Permission({ id: 9001 }, { workspaceId: 0 }).delete()
```

## Foreign Language Support

The Files.com Javascript SDK supports localized responses by using the `Files.setLanguage()` configuration method.
When configured, this guides the API in selecting a preferred language for applicable response content.

Language support currently applies to select human-facing fields only, such as notification messages
and error descriptions.

If the specified language is not supported or the value is omitted, the API defaults to English.

```javascript title="Example Request"
import Files from 'files.com/lib/Files.js';

Files.setLanguage('es');
```

## Errors

The JavaScript SDK throws exceptions when an operation fails. SDK exceptions originate within the SDK, such as parameter validation or connection failures. API exceptions represent errors returned by the Files.com API and are grouped by error type. The exception class identifies the kind of failure, and its `message` property provides further details.

Use standard JavaScript exception handling to respond to these errors. Handle the specific exception classes that need their own response first. You can then catch `FilesError` to handle any remaining SDK or API exceptions.

```javascript title="Example Error Handling"
import Session from 'files.com/lib/models/Session.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

try {
  const session = await Session.create({ username: 'USERNAME', password: 'BADPASSWORD' });
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

### Error Types

#### SDK Errors

SDK errors are general errors that occur within the SDK code.  These errors generate exceptions.  Each of these
exception classes inherit from a standard `FilesError` base class.

```javascript title="Example SDK Exception Class Inheritance Structure"
import * as FilesErrors from 'files.com/lib/Errors.js'

FilesErrors.ConfigurationError ->
FilesErrors.FilesError ->
Error
```
##### SDK Exception Classes

| Exception Class Name| Description |
| --------------- | ------------ |
| `ConfigurationError`| Invalid SDK configuration parameters |
| `EmptyPropertyError`| Missing a required property |
| `InvalidParameterError`| A passed in parameter is invalid |
| `MissingParameterError`| A method parameter is missing |
| `NotImplementedError`| The called method has not been implemented by the SDK |

#### API Errors

Each API exception class inherits from a base class for its error group. This lets you catch a specific error or handle the broader category through the group's base class.

```javascript title="Example API Exception Class Inheritance Structure"
import * as FilesErrors from 'files.com/lib/Errors.js'

FilesErrors.NotAuthorized_FolderAdminPermissionRequiredError ->
FilesErrors.NotAuthorizedError ->
FilesErrors.FilesApiError  ->
FilesErrors.FilesError  ->
Error
```
##### API Exception Classes

| Exception Class Name | Error Group |
| --------- | --------- |
|     `BadRequest_AgentUpgradeRequiredError`|  `BadRequestError` |
|     `BadRequest_AttachmentTooLargeError`|  `BadRequestError` |
|     `BadRequest_CannotDownloadDirectoryError`|  `BadRequestError` |
|     `BadRequest_CantMoveWithMultipleLocationsError`|  `BadRequestError` |
|     `BadRequest_DatetimeParseError`|  `BadRequestError` |
|     `BadRequest_DestinationSameError`|  `BadRequestError` |
|     `BadRequest_DestinationSiteMismatchError`|  `BadRequestError` |
|     `BadRequest_DoesNotSupportSortingError`|  `BadRequestError` |
|     `BadRequest_FolderMustNotBeAFileError`|  `BadRequestError` |
|     `BadRequest_FoldersNotAllowedError`|  `BadRequestError` |
|     `BadRequest_InternalGeneralErrorError`|  `BadRequestError` |
|     `BadRequest_InvalidBodyError`|  `BadRequestError` |
|     `BadRequest_InvalidCursorError`|  `BadRequestError` |
|     `BadRequest_InvalidCursorTypeForSortError`|  `BadRequestError` |
|     `BadRequest_InvalidEtagsError`|  `BadRequestError` |
|     `BadRequest_InvalidFilterAliasCombinationError`|  `BadRequestError` |
|     `BadRequest_InvalidFilterFieldError`|  `BadRequestError` |
|     `BadRequest_InvalidFilterParamError`|  `BadRequestError` |
|     `BadRequest_InvalidFilterParamFormatError`|  `BadRequestError` |
|     `BadRequest_InvalidFilterParamValueError`|  `BadRequestError` |
|     `BadRequest_InvalidInputEncodingError`|  `BadRequestError` |
|     `BadRequest_InvalidInterfaceError`|  `BadRequestError` |
|     `BadRequest_InvalidOauthProviderError`|  `BadRequestError` |
|     `BadRequest_InvalidPathError`|  `BadRequestError` |
|     `BadRequest_InvalidReturnToUrlError`|  `BadRequestError` |
|     `BadRequest_InvalidSearchQueryError`|  `BadRequestError` |
|     `BadRequest_InvalidSortFieldError`|  `BadRequestError` |
|     `BadRequest_InvalidSortFilterCombinationError`|  `BadRequestError` |
|     `BadRequest_InvalidUploadOffsetError`|  `BadRequestError` |
|     `BadRequest_InvalidUploadPartGapError`|  `BadRequestError` |
|     `BadRequest_InvalidUploadPartSizeError`|  `BadRequestError` |
|     `BadRequest_InvalidWorkspaceIdHeaderError`|  `BadRequestError` |
|     `BadRequest_MethodNotAllowedError`|  `BadRequestError` |
|     `BadRequest_MultipleSortParamsNotAllowedError`|  `BadRequestError` |
|     `BadRequest_NoValidInputParamsError`|  `BadRequestError` |
|     `BadRequest_OffsetUploadNotAllowedWithMalwareScanningError`|  `BadRequestError` |
|     `BadRequest_PartNumberTooLargeError`|  `BadRequestError` |
|     `BadRequest_PathCannotHaveTrailingWhitespaceError`|  `BadRequestError` |
|     `BadRequest_ReauthenticationNeededFieldsError`|  `BadRequestError` |
|     `BadRequest_RequestBodyTooLargeError`|  `BadRequestError` |
|     `BadRequest_RequestParamsContainInvalidCharacterError`|  `BadRequestError` |
|     `BadRequest_RequestParamsInvalidError`|  `BadRequestError` |
|     `BadRequest_RequestParamsRequiredError`|  `BadRequestError` |
|     `BadRequest_SearchAllOnChildPathError`|  `BadRequestError` |
|     `BadRequest_SearchQueryTooShortError`|  `BadRequestError` |
|     `BadRequest_UnrecognizedSortIndexError`|  `BadRequestError` |
|     `BadRequest_UnsupportedHttpResponseFormatError`|  `BadRequestError` |
|     `BadRequest_UnsupportedMediaTypeError`|  `BadRequestError` |
|     `BadRequest_UserIdInvalidError`|  `BadRequestError` |
|     `BadRequest_UserIdOnUserEndpointError`|  `BadRequestError` |
|     `BadRequest_UserRequiredError`|  `BadRequestError` |
|     `NotAuthenticated_AdditionalAuthenticationRequiredError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_ApiKeySessionsNotSupportedError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_AuthenticationRequiredError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_BundleRegistrationCodeFailedError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_InboxRegistrationCodeFailedError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_InvalidCredentialsError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_InvalidOauthError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_InvalidOrExpiredCodeError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_InvalidSessionError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_InvalidUsernameOrPasswordError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_LockedOutError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_LockoutRegionMismatchError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_OneTimePasswordIncorrectError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_TwoFactorAuthenticationErrorError`|  `NotAuthenticatedError` |
|     `NotAuthenticated_TwoFactorAuthenticationSetupExpiredError`|  `NotAuthenticatedError` |
|     `NotAuthorized_ApiKeyIsDisabledError`|  `NotAuthorizedError` |
|     `NotAuthorized_ApiKeyIsPathRestrictedError`|  `NotAuthorizedError` |
|     `NotAuthorized_ApiKeyOnlyForDesktopAppError`|  `NotAuthorizedError` |
|     `NotAuthorized_ApiKeyOnlyForFileOperationsError`|  `NotAuthorizedError` |
|     `NotAuthorized_ApiKeyOnlyForMobileAppError`|  `NotAuthorizedError` |
|     `NotAuthorized_ApiKeyOnlyForOfficeIntegrationError`|  `NotAuthorizedError` |
|     `NotAuthorized_BillingInformationHiddenError`|  `NotAuthorizedError` |
|     `NotAuthorized_BillingPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_BundleMaximumUsesReachedError`|  `NotAuthorizedError` |
|     `NotAuthorized_BundlePermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_CannotAdministerHigherLevelUserError`|  `NotAuthorizedError` |
|     `NotAuthorized_CannotLoginWhileUsingKeyError`|  `NotAuthorizedError` |
|     `NotAuthorized_CantActForOtherUserError`|  `NotAuthorizedError` |
|     `NotAuthorized_ContactAdminForPasswordChangeHelpError`|  `NotAuthorizedError` |
|     `NotAuthorized_FilesAgentFailedAuthorizationError`|  `NotAuthorizedError` |
|     `NotAuthorized_FolderAdminOrBillingPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_FolderAdminPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_ForbiddenError`|  `NotAuthorizedError` |
|     `NotAuthorized_FullPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_HistoryPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_InAppAiAssistantUnavailableError`|  `NotAuthorizedError` |
|     `NotAuthorized_InsufficientPermissionForParamsError`|  `NotAuthorizedError` |
|     `NotAuthorized_InsufficientPermissionForSiteError`|  `NotAuthorizedError` |
|     `NotAuthorized_MoverAccessDeniedError`|  `NotAuthorizedError` |
|     `NotAuthorized_MoverPackageRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_MustAuthenticateWithApiKeyError`|  `NotAuthorizedError` |
|     `NotAuthorized_NeedAdminPermissionForInboxError`|  `NotAuthorizedError` |
|     `NotAuthorized_NonAdminsMustQueryByFolderOrPathError`|  `NotAuthorizedError` |
|     `NotAuthorized_NotAllowedToCreateBundleError`|  `NotAuthorizedError` |
|     `NotAuthorized_NotEnqueuableSyncError`|  `NotAuthorizedError` |
|     `NotAuthorized_PasswordChangeNotRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_PasswordChangeRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_PaymentMethodErrorError`|  `NotAuthorizedError` |
|     `NotAuthorized_PreviewOnlyPermissionCannotDownloadError`|  `NotAuthorizedError` |
|     `NotAuthorized_ReadOnlySessionError`|  `NotAuthorizedError` |
|     `NotAuthorized_ReadPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_ReauthenticationFailedError`|  `NotAuthorizedError` |
|     `NotAuthorized_ReauthenticationFailedFinalError`|  `NotAuthorizedError` |
|     `NotAuthorized_ReauthenticationNeededActionError`|  `NotAuthorizedError` |
|     `NotAuthorized_RecaptchaFailedError`|  `NotAuthorizedError` |
|     `NotAuthorized_RemoteDesktopDebugLoggingDisabledError`|  `NotAuthorizedError` |
|     `NotAuthorized_RootFolderBehaviorSiteAdminRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_RootFolderBehaviorSkipSiteAdminRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SelfManagedRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteAdminOrPartnerAdminPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteAdminOrWorkspaceAdminOrFolderAdminPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteAdminOrWorkspaceAdminOrPartnerAdminOrFolderAdminPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteAdminOrWorkspaceAdminOrPartnerAdminPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteAdminOrWorkspaceAdminPermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteAdminRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_SiteFilesAreImmutableError`|  `NotAuthorizedError` |
|     `NotAuthorized_TwoFactorAuthenticationRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_UserIdWithoutSiteAdminError`|  `NotAuthorizedError` |
|     `NotAuthorized_WriteAndBundlePermissionRequiredError`|  `NotAuthorizedError` |
|     `NotAuthorized_WritePermissionRequiredError`|  `NotAuthorizedError` |
|     `NotFound_ApiKeyNotFoundError`|  `NotFoundError` |
|     `NotFound_BundlePathNotFoundError`|  `NotFoundError` |
|     `NotFound_BundleRegistrationNotFoundError`|  `NotFoundError` |
|     `NotFound_CodeNotFoundError`|  `NotFoundError` |
|     `NotFound_FileNotFoundError`|  `NotFoundError` |
|     `NotFound_FileUploadNotFoundError`|  `NotFoundError` |
|     `NotFound_GroupNotFoundError`|  `NotFoundError` |
|     `NotFound_InboxNotFoundError`|  `NotFoundError` |
|     `NotFound_NestedNotFoundError`|  `NotFoundError` |
|     `NotFound_PlanNotFoundError`|  `NotFoundError` |
|     `NotFound_SiteNotFoundError`|  `NotFoundError` |
|     `NotFound_UserNotFoundError`|  `NotFoundError` |
|     `ProcessingFailure_AgentPushUpdateBlockedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_AgentUnavailableError`|  `ProcessingFailureError` |
|     `ProcessingFailure_AiTaskCannotBeRunManuallyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_AlreadyCompletedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_AutomationCannotBeRunManuallyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_BehaviorNotAllowedOnRemoteServerError`|  `ProcessingFailureError` |
|     `ProcessingFailure_BufferedUploadDisabledForThisDestinationError`|  `ProcessingFailureError` |
|     `ProcessingFailure_BundleOnlyAllowsPreviewsError`|  `ProcessingFailureError` |
|     `ProcessingFailure_BundleOperationRequiresSubfolderError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ConfigurationLockedPathError`|  `ProcessingFailureError` |
|     `ProcessingFailure_CouldNotCreateParentError`|  `ProcessingFailureError` |
|     `ProcessingFailure_DestinationExistsError`|  `ProcessingFailureError` |
|     `ProcessingFailure_DestinationFolderLimitedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_DestinationParentConflictError`|  `ProcessingFailureError` |
|     `ProcessingFailure_DestinationParentDoesNotExistError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExceededRuntimeLimitError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExpectationAlreadyHasOpenWindowError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExpectationNotManualTriggerError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExpiredPrivateKeyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExpiredPublicKeyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExportFailureError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ExportNotReadyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FailedToChangePasswordError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FileLockedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FileNotUploadedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FilePendingProcessingError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FileProcessingErrorError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FileTooBigToDecryptError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FileTooBigToEncryptError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FileUploadedToWrongRegionError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FilenameTooLongError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FolderLockedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_FolderNotEmptyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_HistoryUnavailableError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidBundleCodeError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidFileTypeError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidFilenameError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidPriorityColorError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidRangeError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidSiteError`|  `ProcessingFailureError` |
|     `ProcessingFailure_InvalidZipFileError`|  `ProcessingFailureError` |
|     `ProcessingFailure_MetadataNotSupportedOnRemotesError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ModelSaveErrorError`|  `ProcessingFailureError` |
|     `ProcessingFailure_MultipleProcessingErrorsError`|  `ProcessingFailureError` |
|     `ProcessingFailure_PathTooLongError`|  `ProcessingFailureError` |
|     `ProcessingFailure_RecipientAlreadySharedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_RemoteEntryReadOnlyError`|  `ProcessingFailureError` |
|     `ProcessingFailure_RemoteServerErrorError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ResourceBelongsToParentSiteError`|  `ProcessingFailureError` |
|     `ProcessingFailure_ResourceLockedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_SearchTimedOutError`|  `ProcessingFailureError` |
|     `ProcessingFailure_SubfolderLockedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_SyncInProgressError`|  `ProcessingFailureError` |
|     `ProcessingFailure_TwoFactorAuthenticationCodeAlreadySentError`|  `ProcessingFailureError` |
|     `ProcessingFailure_TwoFactorAuthenticationCountryBlacklistedError`|  `ProcessingFailureError` |
|     `ProcessingFailure_TwoFactorAuthenticationGeneralErrorError`|  `ProcessingFailureError` |
|     `ProcessingFailure_TwoFactorAuthenticationMethodUnsupportedErrorError`|  `ProcessingFailureError` |
|     `ProcessingFailure_TwoFactorAuthenticationUnsubscribedRecipientError`|  `ProcessingFailureError` |
|     `ProcessingFailure_UpdatesNotAllowedForRemotesError`|  `ProcessingFailureError` |
|     `RateLimited_DuplicateShareRecipientError`|  `RateLimitedError` |
|     `RateLimited_FilesNativeStorageOverloadedError`|  `RateLimitedError` |
|     `RateLimited_ReauthenticationRateLimitedError`|  `RateLimitedError` |
|     `RateLimited_TooManyConcurrentLoginsError`|  `RateLimitedError` |
|     `RateLimited_TooManyConcurrentRequestsError`|  `RateLimitedError` |
|     `RateLimited_TooManyLoginAttemptsError`|  `RateLimitedError` |
|     `RateLimited_TooManyRequestsError`|  `RateLimitedError` |
|     `RateLimited_TooManySharesError`|  `RateLimitedError` |
|     `ServiceUnavailable_AutomationsUnavailableError`|  `ServiceUnavailableError` |
|     `ServiceUnavailable_LockOperationBusyError`|  `ServiceUnavailableError` |
|     `ServiceUnavailable_MigrationInProgressError`|  `ServiceUnavailableError` |
|     `ServiceUnavailable_SearchUnavailableError`|  `ServiceUnavailableError` |
|     `ServiceUnavailable_SiteDisabledError`|  `ServiceUnavailableError` |
|     `ServiceUnavailable_UploadsUnavailableError`|  `ServiceUnavailableError` |
|     `SiteConfiguration_AccountAlreadyExistsError`|  `SiteConfigurationError` |
|     `SiteConfiguration_AccountOverdueError`|  `SiteConfigurationError` |
|     `SiteConfiguration_NoAccountForSiteError`|  `SiteConfigurationError` |
|     `SiteConfiguration_SiteWasRemovedError`|  `SiteConfigurationError` |
|     `SiteConfiguration_TrialExpiredError`|  `SiteConfigurationError` |
|     `SiteConfiguration_TrialLockedError`|  `SiteConfigurationError` |
|     `SiteConfiguration_UserRequestsEnabledRequiredError`|  `SiteConfigurationError` |

## Pagination

Some API operations divide large lists of results into pages. By default, the JavaScript SDK fetches every page and returns the combined results in one array. You can set `autoPaginate` to `false` to fetch only the first page, or use an iterator such as `User.listIterator()` to fetch cursor-based results as you need them.

```javascript title="Example Request" hasDataFormatSelector
import Files from 'files.com';
import Folder from 'files.com/lib/models/Folder.js';
import * as FilesErrors from 'files.com/lib/Errors.js';

Files.configureNetwork({
  // true by default
  autoPaginate: true,
});

try {
  const files = await Folder.listFor(path, {
    search: "some-partial-filename",
  });
  for (const file of files) {
    // Operate on file
  }
} catch (err) {
  if (err instanceof FilesErrors.NotAuthenticatedError) {
    console.error(`Authentication Error Occurred (${err.constructor.name}): ${err.error}`);
  } else if (err instanceof FilesErrors.FilesError) {
    console.error(`Unknown Error Occurred (${err.constructor.name}): ${err.error}`);
  } else {
    throw err;
  }
}
```

## Mock Server

Files.com publishes a mock Files.com API server, which is useful for testing your use of the Files.com
SDKs and other direct integrations against the Files.com API in an integration test environment.
It never checks credentials: send any placeholder API key, such as `YOUR_API_KEY`, and never use
real Files.com credentials with it.

The server has two modes, chosen when it starts:

* **Legacy mode** (the default) checks required parameters and parameter types, then returns a fixed
  example response for each API endpoint. It does not maintain state and it does not deeply inspect
  your submissions for correctness, which makes it useful for testing basic network operations and
  JSON encoding for your SDK or API client.
* **Simulation mode** keeps records, files and folders in memory, so a test can create, list, update
  and delete resources, upload a file and download the same bytes, and make chosen requests fail,
  stall or lose their connection on purpose. Requests it does not simulate fail with a clear error
  instead of returning an example response.

### Quick Start with Docker

With [Docker](https://docs.docker.com/get-docker/) installed, start the published image from
[Docker Hub](https://hub.docker.com/r/filescom/files-mock-server) with the command shown. It runs
legacy mode at `http://127.0.0.1:4041`, reachable from your machine only: point your integration's
Files.com API base URL there and use a placeholder API key. Stop it with Ctrl+C; `--rm` removes its
container.

The published image is built for `linux/amd64` only, so the command asks for that platform;
without it, Docker on a machine of another architecture, such as an Apple silicon Mac, looks for
an image the tag does not have. The `latest` tag moves to whichever server was published last,
and `--pull=always` fetches it again each time, so it need not include simulation mode. To run
simulation mode, build the image from the source as below.

```shell title="Start the Mock Server with Docker"
docker run --platform linux/amd64 --rm --pull=always -p 127.0.0.1:4041:4041 filescom/files-mock-server:latest

## In another terminal, with a placeholder API key:
curl -H "X-FilesAPI-Key: YOUR_API_KEY" http://127.0.0.1:4041/api/rest/v1/users
```

### Simulation Mode in Docker

To run exactly the server the source's README describes, simulation mode included, build the image
from a checkout of the source on [GitHub](https://github.com/Files-com/files-mock-server) and run
it by the image ID you record with your test results. Only `linux/amd64` builds of the source have
been checked, so both commands ask for that platform.

Simulation mode listens only on loopback unless told otherwise, so the command binds it to the
container's interfaces with `-b tcp://0.0.0.0:4041` and publishes the port on your machine's
loopback address only. `FILES_MOCK_TRANSFER_ORIGIN` tells it the address your tests use, so the
upload and download URLs it returns point at the published port.

Simulation mode keeps its state only in the server process. Its control endpoints under
`/__files_mock/v1` report when the server is ready, reset it with your fixtures, add fault rules
and return the journal of the requests it received. It refuses work over its limits instead of
truncating it. The README in the source describes all of these, the operations it simulates and
how to configure its limits.

```shell title="Simulation Mode from the Source"
## In a checkout of the source:
docker build --platform linux/amd64 -t files-mock-server:local .
image=$(docker image inspect --format '{{.Id}}' files-mock-server:local)
echo "$image"   # record this ID with your test results
docker run --platform linux/amd64 --rm -e FILES_MOCK_MODE=simulation \
  -e FILES_MOCK_TRANSFER_ORIGIN=http://127.0.0.1:40410 \
  -p 127.0.0.1:40410:4041 "$image" -b tcp://0.0.0.0:4041

## In another terminal:
curl http://127.0.0.1:40410/__files_mock/v1/ready
```

### From the Source with Ruby

Start the server from its source with Ruby and Bundler. `FILES_MOCK_MODE` is read once at startup:
leaving it unset or setting it to `legacy` starts legacy mode, `simulation` starts simulation mode,
and any other value stops startup with an error. Legacy mode listens on port 4041 on all IPv4
interfaces, and simulation mode on `127.0.0.1:4041`.

```shell title="Start the Mock Server with Ruby"
bundle install

## Legacy mode
bundle exec puma

## Simulation mode
FILES_MOCK_MODE=simulation bundle exec puma
```

## TypeScript

The `files.com` package includes TypeScript declarations for all of its models, the upload and download helpers,
`Attachment`, errors, `Logger`, `Api` and the `Files` settings. No separate types package is needed.

Use TypeScript 5.9 or later. The declarations are written for the strictest settings, including
`exactOptionalPropertyTypes` and `noUncheckedIndexedAccess`, without `skipLibCheck`. They use Node.js's own types from
`@types/node`, which the package depends on (version 22.20.2 or later, so an application's own `@types/node` of such a
version is shared rather than duplicated).

Each model's types are in a namespace of the same name: `User.CreateParams`, `User.ListParams` and `User.Attributes`,
for example. Types shared by the whole SDK, such as `Files.RequestOptions` and `Files.DecimalString`, are in the
`Files` namespace.

```typescript title="Example"
import Files from 'files.com';
import User from 'files.com/lib/models/User.js';

Files.setApiKey('YOUR_API_KEY');

const params: User.CreateParams = { username: 'alice', name: 'Alice' };
const user = await User.create(params);
```

### Importing

In an ES module (`"module": "nodenext"`), import each class by its default export, and give deep imports their `.js`
extension. The package root, `files.com`, is the `Files` class; models, `Attachment` and the other modules have their
own paths. `Errors` has a named export for each error class, and `Logger` a named `LogLevel`. `files.com/index.js`
has named `Attachment`, `Files` and `Logger` exports.

From CommonJS, `import User = require('files.com/lib/models/User')` returns the class, as `require()` does, and so does
its `.default`. Default imports such as `import User from 'files.com/lib/models/User'` need `esModuleInterop`, which
TypeScript 7 always enables.

With `"moduleResolution": "bundler"`, the declarations of `files.com/src/...` paths, which the package's `module` field
points bundlers to, describe ES modules, and those of `files.com/lib/...` paths CommonJS modules. Only the CommonJS
modules make each class its own `.default`, so the package root's types, which serve every route to it, leave that
out: use the class itself, or `files.com/lib/Files` for the CommonJS module's exact types.

TypeScript accepts a named import of a CommonJS class's static method, such as `import { list } from
'files.com/lib/models/User.js'` or `import { setApiKey } from 'files.com'`, but Node.js provides none, and neither
does a bundle's package root: call it on the class instead. Named imports of types, such as
`import type { RequestOptions } from 'files.com'`, work everywhere.

```typescript title="Example"
import Files from 'files.com';
import Attachment from 'files.com/lib/Attachment.js';
import * as FilesErrors from 'files.com/lib/Errors.js';
import { LogLevel } from 'files.com/lib/Logger.js';
import File from 'files.com/lib/models/File.js';
```

### Models and Absent Values

The API does not say which fields it always returns, or which can be null. So every field of a model can be missing
(`undefined`) and every field the API returns can also be `null`: `user.getName()` is a `string | null | undefined`.
The same holds for the fields of an object nested in a model, such as an invoice's line items, which are plain objects
rather than models.

A model's state is its `attributes`. Setters such as `user.setName()`, updates and `save()` change it, and getters read
it. Each attribute in the state can also be read as a property of its name, such as `user.name`, which always agrees
with the getter; these properties are read-only, so use the setter. A name the model uses for a method keeps that use.
Fields the API returns that the SDK does not know yet are in `attributes` as `unknown`.

`update()` resolves with the same object, now holding what the API returned, and `save()` resolves with `true`. A
model's own methods, such as `update()` and `delete()`, take only their parameters: they use the options the model was
created with, which it keeps as `options`.

```typescript title="Example"
import User from 'files.com/lib/models/User.js';

const user = await User.find(1);
const displayName = user.getName() ?? user.getUsername() ?? 'unknown';

user.setName('Alice');
await user.save();
console.log(user.name); // 'Alice', once the API has returned it
```

### Values

Decimal amounts, such as an invoice's `amount`, are strings of type `Files.DecimalString` (`'10.50'`), exactly as
the API sends them, so that no precision is lost: convert them with a decimal library, or `Number()` when a
floating-point number is precise enough. Dates and times are ISO 8601 strings of type `Files.DateTimeString`, not
`Date` objects. Other numbers are JavaScript numbers.

A parameter with a list of values accepts only those. A field the API returns with a list of values can also hold
values added later, so its type includes `Files.OtherString`: handle unknown values.

Structured values, such as a behavior's `value` or an automation's `definition`, have types of their own, such as
`Behavior.Value`, following the JSON Schema the API publishes.

The API's schema currently describes some decimal parameters as numbers: `min_free_cpu` and `min_free_mem` of a
`RemoteMountBackend` are sent as numbers, although the API returns them as decimal strings.

```typescript title="Example"
import Files from 'files.com';
import Invoice from 'files.com/lib/models/Invoice.js';

// Invoice.list() returns account line items.
const items = await Invoice.list();
const amounts: Files.DecimalString[] = items.flatMap(item => item.getAmount() ?? []);
```

### Parameters and Options

A static method takes its path arguments and primary key first, then the parameters it requires besides them, then
the options of the call: `User.find(1, {}, { workspaceId: 0 })` rather than `User.find(1, { workspaceId: 0 })`. A
misspelled parameter or option is an error. A model's own methods take its primary key, and any other required value,
from its attributes when not given.

The options of one call, `Files.RequestOptions`, include credentials, headers, agents, `autoPaginate` and
`timeoutSecs`. `workspaceId: null` or `workspaceId: undefined` sends no workspace; leave the option out to keep the
configured one.

`timeoutSecs`, like the configured `networkTimeout`, limits each attempt of a request as one budget: from sending it,
through its redirects, until its response body has been read to its end, whatever the body's type, a body returned
unread as a stream included: read such a stream within the budget. If the budget runs out before it has been read to
its end, the stream is stopped and fails with an error, as the call has already resolved. Each retry has a budget of
its own, waiting between attempts counts toward none, and nothing limits the call as a whole, which can make several
attempts and request several pages. Leave `timeoutSecs` out, rather than giving it as `undefined`, to keep the
configured timeout.

Aborting the call's `signal` stops its requests at once, a wait before a retry included. The call then rejects with
the signal's reason, unchanged, or, when the runtime gives none, an `Error` named `AbortError`: not a `FilesError`, so
check `signal.aborted`. Once the call has resolved, aborting the signal still stops a body returned unread that has not
been read to its end: that stream fails with an error.

A list method, such as `User.list()`, resolves with an array: every page's items, or only the first page's with
`autoPaginate: false`.

Failures are not limited to `FilesError`s, such as a download's errors: catch errors as `unknown` and narrow them.

```typescript title="Example"
import * as FilesErrors from 'files.com/lib/Errors.js';
import User from 'files.com/lib/models/User.js';

try {
  const firstPage = await User.list({ per_page: 100 }, { autoPaginate: false });
  console.log(firstPage.length);
} catch (error) {
  if (error instanceof FilesErrors.NotAuthenticatedError) {
    console.error(error.title);
  } else {
    throw error;
  }
}
```

### Attachments and Logging

A file parameter, such as a behavior's `attachment_file`, takes an `Attachment` of a `Buffer` or other `Uint8Array`,
or of a Node.js `Readable` stream (`Attachment.Source`), with its `filename`, `type` and `maxBytes` options
(`Attachment.Options`). Only an `Attachment` made with its class is sent as a file: not the bytes themselves, and not
an object with the same fields.

`Files.setLogger()` takes any object with `error`, `warn`, `info` and `debug` methods (`Files.ApplicationLogger`),
or `null` to log to the console again.

```typescript title="Example (not available in browser)"
import { readFile } from 'node:fs/promises';
import Files from 'files.com';
import Attachment from 'files.com/lib/Attachment.js';
import Behavior from 'files.com/lib/models/Behavior.js';

Files.setLogger(console);

const behavior = await Behavior.create({
  path: 'invoices',
  behavior: 'watermark',
  value: { gravity: 'SouthEast', max_height_or_width: 20, transparency: 25 },
  attachment_file: new Attachment(await readFile('watermark.png'), { filename: 'watermark.png', type: 'image/png' }),
});
```

### File Transfers

`File.uploadData()` accepts a string, a `Buffer`, a Node.js readable stream, or an iterable or async iterable of
string or `Uint8Array` chunks. A bare `Uint8Array` is not accepted: wrap it, as `[bytes]` or `Buffer.from(bytes)`.
`uploadStream()` takes a Node.js readable stream, which the SDK does not close. A `determinePartUploadUri` option must
return the part's URL synchronously.

Uploads resolve with the uploaded `File`. Copy and move helpers, such as `copyTo()`, resolve with the API's response,
of type `File.ActionResponse`, whose `data` describes the operation.

Disk and stream transfers, `uploadFile()`, `downloadToFile()`, `downloadToStream()` and `downloadToString()`, work in
Node.js only; their types do not change in a browser, where they reject with a `NotImplementedError`. Downloads take
only their destination. `downloadToStream()` takes any writable Node.js stream, and ends it when the download completes.

```typescript title="Example (not available in browser)"
import { createWriteStream } from 'node:fs';
import File from 'files.com/lib/models/File.js';

const file = await File.uploadData('reports/today.csv', Buffer.from('a,b\n'), { mkdir_parents: true });
await file.downloadToStream(createWriteStream('today.csv'));
```

## Application Logger

The SDK writes its log messages to the console by default. To send them to your application's logger instead, pass any object with `error`, `warn`, `info` and `debug` methods to `Files.setLogger`. Each message goes to the method for its level, with the SDK's original values and no `[level]:` prefix. The SDK log level still decides which messages are sent, so debug messages are only sent after you select `LogLevel.DEBUG`.

```javascript
import Files from 'files.com/lib/Files.js';
import { LogLevel } from 'files.com/lib/Logger.js';

Files.setLogger(applicationLogger);
Files.setLogLevel(LogLevel.DEBUG);

// Send SDK log messages to the console again.
Files.setLogger(null);
```

`Files.setLogger` throws a `ConfigurationError` if the object is missing any of those methods. The logger is a single global setting for the SDK.

### Debug Output

`LogLevel.DEBUG` logs every request and response, including retries and requests to storage. Request entries contain the method, URL, options, headers and body. Response entries contain the status, headers and JSON or text body.

File downloads log every response's status and headers, including refused or unused range responses. As each body chunk is read, the log includes its file bytes with a label such as `Response Data (bytes 0-65535): `.

Stream bodies are logged by the reader consuming them. The SDK does not open a second reader, read ahead, copy chunks or retain them for logging. Below DEBUG, it performs no per-chunk logging work.

- A response stream returned unread by `Api.sendRequest()` logs `Response Data: ` chunks as you read it.
- A request stream logs `Request Data: ` chunks as the HTTP client reads it. Byte streams retain BYOB-reader support, and their locks are released on completion, failure or cancellation.
- A body discarded before a retry or drained during cleanup is logged as it is drained.
- An unread body from a refused response is logged as text, up to 64 KiB, before the call fails with the response's error.

Debug output is unredacted. It includes API keys, session IDs, signed URLs and file contents. Enable it only where that exposure is acceptable.

`debugResponseHeaders` remains supported for compatibility; DEBUG already includes response headers. `debugRequest` adds a `Request Options:` entry containing parameter names only.

## Clients

`Files.setApiKey()` and the other `Files` methods configure the SDK globally, and static model methods such as `User.list()` use those global settings. To work with more than one API key, site or workspace at a time, create a client with settings of its own, with `new FilesClient(config)` or `Files.createClient(config)`, which makes the same client:

```javascript
import FilesClient from 'files.com/lib/FilesClient.js';

const client = new FilesClient({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://MY-SUBDOMAIN.files.com',
  workspaceId: 0,
  logger: console, // optional: any object with error, warn, info and debug methods
});

const [user] = await client.users.list({ per_page: 1 });
user.setName('New Name');
await user.save(); // sent with the client's settings
```

Use the `headers` option for integration metadata. Do not put API keys, passwords, or other credentials in it. Use the SDK's API key or session settings for Files.com authentication.

The SDK sends the API key or session, the Workspace and these headers only to the API's origin. A redirect to another origin gets none of them, and neither does any later redirect of the same request, even one back to the API. A redirect that would send the request body to another origin, as HTTP 307 and 308 do, is not followed: the call fails with a `FilesError` whose `code` is the redirect's status.

### Configuration and Request Options

A client copies its configuration and headers, starting from SDK defaults rather than global settings. Later changes to your configuration object or the global settings do not affect it. A client without credentials does not use global credentials.

Both `new FilesClient(config)` and `Files.createClient(config)` throw `ConfigurationError` for an unknown setting. If you supply a logger, it must provide all four methods: `error`, `warn`, `info` and `debug`.

Resources such as `client.users` and `client.apiKeys` expose the models' static methods with the same arguments. Per-call options, such as `client.users.list({}, { workspaceId: null })`, override the client for that call without changing other calls.

Returned models retain their client and a copy of the options captured at the start of the call. Their methods, including `save()`, use that API key, Workspace and headers. Later changes to your options object do not affect them. The call's `signal` is not retained; it cancels that call alone.

### Agents and Logging

For each request or redirect, the SDK first tries the per-call agent options in this order: `getAgentForUrl`, `agent`, `httpsAgent`, then `httpAgent`. If none supplies an agent, it tries the client's `getAgentForUrl` callback and then its `agent` setting. Agents and callbacks are used by reference, and `getAgentForUrl` must return synchronously.

Each client has its own `logLevel`, `logger`, `debugRequest` and `debugResponseHeaders` settings. These start with the defaults of a fresh SDK: `LogLevel.INFO`, the console, `false` and `false`. Global calls to `Files.setLogLevel()`, `Files.setLogger()` and `Files.configureDebugging()` affect requests made without a client. `Logger.pause()` also pauses messages from every client.

### File Operations

`client.files` provides File's static methods and its upload, copy and move helpers, including `client.files.uploadData()` and `client.files.copyToRemoteServer()`. Their API requests use the client's settings, and returned File objects retain that client for subsequent methods and downloads.

Options passed directly to a File's `copyTo()` or `moveTo()` replace that File's options. The File's client still applies unless those options specify another client.

Upload parts use the agent selected by the call or client, the client's `fetch`, the call's `signal` and `timeoutSecs`, and the client's retry, timeout and log settings. Downloads use the selected agent and client log settings. Their `fetch` comes from the File's options or the client; see [Retries, Timeouts and the HTTP Client](#retries-timeouts-and-the-http-client). Transfers without a client use global settings and agent selection.

## Retries, Timeouts and the HTTP Client

Requests retry temporary failures up to `maxNetworkRetries`, which defaults to 3. This applies to every HTTP method after a network failure, a timeout before a response arrives, HTTP 429, or a server error other than 501. A browser's opaque network error is treated as a network failure. Each retry is logged at INFO with its reason, delay and number.

The SDK does not retry an aborted call, a certificate verification failure, an unusable URL or redirect `Location`, or a redirect-limit failure. It also cannot retry a body that has already been consumed, such as a stream.

### API Retry Delays

API retries start at `minNetworkRetryDelay` (0.1 seconds) and double up to `maxNetworkRetryDelay` (1.5 seconds). The default three retries wait 100, 200 and 400 ms.

### Storage Retries

Uploads and downloads manage retries of their own storage requests, so an HTTP retry loop does not run inside the transfer's retry loop. After HTTP 429 or 503, the transfer waits for the duration specified by `Retry-After`, whether expressed as seconds or a date, and admits no new requests during that delay. Without that header, it retries immediately rather than spending more of the signed URL's lifetime waiting. Other temporary failures wait 100 ms.

If a required delay exceeds the platform's timer limit (about 24.8 days), the SDK does not shorten it or retry the request. The request fails with its last response or error.

Only a failed upload part is resent, with the same number and bytes. Its grant must allow parallel parts and must not set `retry_parts: false`, even for a serial upload. A renewed grant that withdraws retry permission fails the upload. Each part and download range has its own retry count; delivering more download bytes restores that count.

An accepted upload part is never resent because its response body failed. The part keeps its concurrency slot until that body ends, the attempt times out or the call is aborted.

### Upload Completion and Unknown Outcomes

The request that completes an upload is retried only after HTTP 429 or a failure to reach the API at all. After a server error, broken connection or timeout, Files.com may already have completed the upload, so the SDK rejects without resending completion. The same uncertainty applies to any failure or 429 received after an API redirect. Check the destination before uploading again in those cases.

After Files.com reports that it is finalizing an upload, outcome checks can retry normally: they do not finalize the upload again. Exhausting those retries still leaves the outcome unknown. See [Uploads](#uploads).

### Expired Storage URLs

The SDK does not send a URL it knows has expired. It checks before the initial send, after retry delays and request callbacks such as logging and agent selection, and before following redirects. These checks use the local clock and either the part's `expires` value or the signed URL fields: `X-Amz-Date` with `X-Amz-Expires`, `X-Files-Date` with `X-Files-Expires`, `X-Goog-Date` with `X-Goog-Expires`, or Azure's `se`.

If an upload part's URL expires before sending, the SDK requests a fresh grant and calls `determinePartUploadUri` again before sending the same bytes to the replacement URL. This permits at most one renewal before the initial send and one before each retry. If the replacement URL has already expired, the part fails without being sent.

A redirect to an expired URL is not followed. The original part request may already have stored data, so resending it requires retry permission and consumes a retry. Without permission, the upload fails with the expired-URL `FilesError`.

A storage response identified by `isUrlExpiredResponse` follows the same renewal rules, regardless of the URL's expiration or the local clock. Without a permitted retry, the upload fails with that response's status. Other refusals, including ordinary `AccessDenied` or `SignatureDoesNotMatch` responses, do not renew URLs.

A File's download renews its URL through that File's request context, as described under [Downloads](#downloads). A direct call to `Api.sendFilePart()` has no such context and fails without sending an expired URL.

### Attempt Timeouts

`networkTimeout` defaults to 110 seconds for each attempt, covering the connection, response headers and reading the body to its end. That default leaves room for 30 seconds to connect and 80 to read within one shared budget. You can set `timeoutSecs` to change the budget for one call, or use 0 or less to disable the limit. Each retry gets a fresh budget, and delays between attempts count toward neither attempt. There is no deadline for the call as a whole.

A body returned unread by `Api.sendRequest()` or `Api.sendFilePart()` is a Node.js stream or a WHATWG `ReadableStream`, depending on the HTTP client. The SDK reads that body only as you consume it. The attempt's timeout and the call's `signal` continue to apply until the body ends, fails, or is cancelled or destroyed. A timeout after the call has returned the stream fails that stream with a "Request timed out" `FilesError`.

When the signal aborts, a WHATWG stream fails with the signal's original reason and cancels its source with that reason. A Node.js stream also fails with the original reason when it is truthy. Because a Node.js stream cannot fail with `null`, `false`, `0`, `NaN` or `''`, those reasons instead produce an `Error` named `AbortError`, with the original reason as its `cause`, following Node.js `addAbortSignal()` behavior.

A WHATWG source failure remains the stream's error even if it occurs before your first read; a later abort does not replace it. Byte streams retain BYOB support and are read through a BYOB reader.

For a response with no content, including 204, 205 and `Content-Length: 0`, the SDK still returns the empty body unread. Once the call has resolved, neither the timeout nor the signal applies to that body, including for a model's `delete()` call.

Upload parts and each File download request use the same per-attempt budget, through either a configured `fetch` or Node.js `https`. A download uses the File's `timeoutSecs` or its settings' `networkTimeout`; incoming data does not extend it. Timeouts follow the same retry and resumption rules as interrupted responses. Where a download can resume, the next request starts at the first byte not yet delivered. Increase the timeout for large downloads, or set it to 0.

### Custom HTTP Clients

To send requests with an HTTP client of your own, such as one for a corporate proxy, a custom TLS stack or instrumentation, set `fetch` to a function with the signature of the standard `fetch()`, such as Node.js's own `fetch` or a wrapper around it:

```javascript
const client = new FilesClient({
  apiKey: 'YOUR_API_KEY',
  fetch: (url, init) => instrumented(url, init), // or Node.js's own fetch
});

Files.configureNetwork({ fetch }); // for calls made without a client
await User.list({}, { fetch: otherFetch }); // for one call
```

A per-call `fetch` takes precedence. Otherwise a client uses its configured `fetch` or the SDK's cross-fetch default. Calls without a client use the global `fetch` from `Files.configureNetwork()`, falling back to cross-fetch. Clients do not inherit the global setting.

The selected `fetch` handles API requests and upload parts. Downloads use the File's own `fetch`, then its client's setting or, without a client, the global setting. With a configured `fetch`, a download requests the whole file in one GET with `Accept-Encoding: identity` so that the stored bytes arrive unchanged. It does not download ranges in parallel. If the response is interrupted, recovery follows the version and destination requirements under [Resuming a Download](#resuming-a-download). Each request follows the storage retry policy and must finish within its attempt's timeout.

Without a configured `fetch`, File downloads use Node.js `https` and the selected agent, including parallel ranges where supported.

The SDK remains responsible for redirects, retries, timeouts and logging. It also chooses an agent and passes it as `init.agent`; an HTTP client that does not use agents can ignore that option. Your `fetch` implementation must:

- leave redirects to the SDK: given `redirect: 'manual'`, resolve with the redirect's response and its `Location` instead of following it. A response your `fetch` reports as `redirected` fails the request.
- send each request once, without retrying it itself. The SDK's retry policy decides what is sent again, such as an upload part that must not be.
- stop the request and its response body when `init.signal` aborts. The SDK aborts that signal when the call is cancelled, the attempt times out, a download stops early or fails, or another part of the same upload fails.
- send a Node.js stream body, which comes with `duplex: 'half'`.
- report a TLS certificate verification failure with the same `code` Node.js uses, on the error or its `cause`, if you want the SDK to recognize it as a failure that must not be retried.

Pass a `signal` in the File's download options to control that download. Models do not retain the signal from the API call that returned them.

## Uploads

Upload helpers support both argument orders through separate method names. `upload()`, `uploadFromData()` and `uploadFromStream()` take the source first. `uploadFile()`, `uploadData()` and `uploadStream()` take the destination first. The SDK does not infer the order from the strings.

```javascript
await File.upload('local/report.csv', 'reports/report.csv');           // the same as uploadFile('reports/report.csv', 'local/report.csv')
await File.uploadFromData('hello', 'reports/hello.txt');               // uploadData('reports/hello.txt', 'hello')
await File.uploadFromStream(stream, 'reports/big.csv', {}, { size });  // uploadStream('reports/big.csv', stream, {}, { size })
await File.uploadFileToRemoteServer('local/report.csv', 1, 'report.csv'); // uploadToRemoteServer(1, 'report.csv', 'local/report.csv')
await File.uploadFileToRemoteServer('local/reports/report.csv', 1);       // to report.csv at the remote server's root
await client.files.upload('local/report.csv', 'reports/report.csv', { mkdir_parents: true });
```

For `uploadFileToRemoteServer()`, `uploadFileToSnapshot()` and `uploadFileToChildSite()`, the destination path follows the destination's ID. If you omit that path or pass `undefined`, the SDK uses the source file's name at the destination's root. An explicit destination path is used exactly as supplied.

An upload follows the [REST upload protocol](https://developers.files.com/rest/files/files/#upload-file-optimized). It begins with `begin_upload`, supplying the known size and `with_direct_connection_info`, then requests batches of part grants ahead of the parts that need them. Those requests stay within the upload plan, size and the grant's `available_parts`. Failed speculative grant requests and grants left unused when a stream ends do not fail the upload. The SDK waits for every grant request to settle before the upload settles.

To complete the upload, the SDK sends `action: 'end'`, the upload's `ref` and its exact size to the path where it began. If storage returns ETags, completion must include every part's `ETag`; the SDK refuses to complete an upload with only some of them. An upload whose storage returns no ETags completes without them. The `mkdir_parents`, `with_rename`, `buffered_upload` and `restart` parameters are sent to `begin_upload`, and the other parameters are sent to completion.

### Upload Finalization

The SDK adds `async_finalize: true` to the completion request. For a remote server integration or Files Agent, Files.com can finish the upload in the background and return HTTP 202 with `{ status: 'pending', ref }` while finalization continues. Other destinations, and servers that do not recognize the parameter, return the File directly.

After each pending response, the SDK reports finalization progress and waits before checking again: one second after the first, two after the second, and three thereafter. It resends the same completion parameters, including `ref`, size and ETags, with the original credentials, Workspace, headers and site. The upload resolves with the completed File or rejects with an error.

An API error, including a failure of finalization itself, reports the upload's outcome with `completionUnknown: false`. A pending response must be a JSON object with `status: 'pending'` and the upload's own `ref`. If it does not meet those requirements, the SDK stops sending requests and rejects with `completionUnknown: true`, because the upload's outcome is unknown.

The upload's `signal` can interrupt an active status request or the wait between requests, causing the upload to reject with the signal's reason. An exception from `onProgress` during finalization also stops waiting with `completionUnknown: true`. Files.com may still complete the upload after either interruption. The SDK imposes no overall deadline beyond `signal` and each request's own `timeoutSecs`.

### Upload Sources

`upload()` and `uploadFile()` open the local file after admission under `maxConcurrentFiles`, before starting the upload. They record its size, read parts at their positions and close it when the upload settles.

`uploadFromData()` accepts a string, bytes, an `ArrayBuffer`, or an array of string or byte chunks. These inputs have known sizes. Byte inputs, including arrays containing byte chunks, are copied during the call. You can reuse the buffers and array as soon as the call returns. If the copy cannot be admitted immediately, the call rejects with `FilesError` before sending anything; see [Upload Buffer Limits](#upload-buffer-limits).

Strings need no initial copy. The SDK retains the strings present at the call and encodes each part as UTF-8 when read.

Streams and iterables are read as parts need bytes. The SDK copies each supplied chunk immediately into the current part and a retained remainder for later parts. Changing a consumed chunk cannot change the uploaded bytes, including retries. The SDK leaves the source open and never ends or destroys it.

A stream's size is unknown unless supplied as `options.size`. Unknown-size uploads send parts serially and check for the end before requesting another grant.

Invalid transfer options reject with `InvalidParameterError` before opening a source, copying data, adding stream listeners or sending requests. Other request options retain their normal behavior.

### Upload Part Sizes

When the size is known and the grant fixes neither length nor checksum, the SDK plans part sizes. S3 uploads use parts of at least 8 MiB, enlarged to fit within 10,000 parts or a smaller `available_parts`. Parts can be at most 5 GiB, allowing files larger than 1 TB.

For remote server integrations and Files Agents identified by valid `direct_connection_info`, the API supplies the part size. The SDK uses the URL's `part_number` and `part_offset`, without a 10,000-part limit.

Other grants use `partsize`. A grant requesting the whole file sends it in one request.

### Upload Part Requests

Each part uses the grant's `http_method`, exact `headers` and signed URL. Its bytes form the raw body or, with form `parameters`, the last field of a multipart form. Size and type follow the grant's `send` instructions. A supplied form boundary is retained.

The SDK refuses a part before sending if it cannot honor the grant exactly. Examples include a fixed length differing from the part, a form content type other than `multipart/form-data`, a missing required boundary, or duplicate values for one field.

Every grant must retain the upload's `ref`. When it supplies a `path`, that path must identify the upload's file in its Workspace. The Workspace comes from the request's `workspaceId`, the site path (`_/Workspaces/<id>/...`), or, if neither specifies one, the API's first response.

Within that Workspace, the grant can use the original path or its site-path form. With `with_rename`, it can name the renamed file in the same folder. Later grants must identify that same file and Workspace.

### Parallel Upload Parts

The SDK uploads parts in parallel only when the grant allows it (`parallel_parts`) and the file size is known. If a later grant withdraws that permission, the SDK waits for the parts already sent to settle, then sends the remaining parts one at a time, in order.

### Stopping an Upload

A part failure or aborted `signal` stops further sends and reads, including waits for stream data. Other parts of that upload are stopped even without a timeout. Other uploads, including those in the same job, continue.

After all sent parts settle, the upload rejects with its first failure or the signal's original reason, including `null`, `NaN` and other falsy values. Cleanup does not replace that reason, and the upload never completes. See [Retries, Timeouts and the HTTP Client](#retries-timeouts-and-the-http-client) for retry rules and errors with `completionUnknown: true`.

## Transfer Concurrency

The concurrency controller chooses how many part or range requests a transfer can have in progress at once. Using a monotonic clock, it measures accepted bytes, request durations and how long the target capacity was in use. It evaluates a window only when requests occupied most of that capacity, then adjusts the target according to throughput and estimated queueing. The queue estimate compares the window's transfer rate with the fastest rate observed.

### Upload Startup

S3 uploads use Files.com's storage or a customer's bucket unless the first grant identifies a remote server integration or Files Agent.

With `startup: 'default'`, S3 uploads start at one part. A window without queueing raises the target by half, rounded up. The increase is retained if the second window delivers at least `baseline × (1 + 0.5·d/n)` with little queueing, where `n` is the prior target and `d` is the increase. Otherwise the controller withdraws it and waits two windows before another increase.

A window at 96 MiB/s ends warmup immediately. Warmup otherwise ends at the policy's starting target of 32.

With `startup: 'aggressive'`, S3 uploads start at 32. Remote server integrations and Files Agents also start at 32, without warmup, under either startup option. They use a separate controller from S3 uploads, including within a job.

### Concurrency After Startup

After startup, all uploads follow the same policy. The controller probes with four more requests and keeps the increase if throughput improves by 1%. It withdraws the increase after two windows without that gain. Rising queueing combined with falling throughput reduces the target by 8%, down to a minimum of 4. A temporary failure reduces it by 35%, and throttling reduces it by 10%. Further failures from attempts that began before a reduction do not reduce the target again. A throttle's `Retry-After` blocks new requests until the delay has elapsed.

`maxConcurrency` defaults to 32 and allows at most 1024. Both the policy's starting target and subsequent targets stay within that cap and the request budget. Grants requiring serial parts remain serial.

Parallel downloads start at eight ranges without warmup, then use the same policy. Their measurements exclude disk waits and paused time.

For fixed upload concurrency, set `concurrency: n`, optionally capped by `maxConcurrency`. It cannot be combined with `startup`. Transfer-specific options are validated before sending anything.

The hard budgets are separate from the controller: without a job, every transfer of the process shares 32 storage requests at once in each direction and 256 MiB of upload data, and learns on its own. A request permit is given back while a part waits to be retried, while its buffer stays held, and while a transfer is paused.

```javascript
const job = new Files.TransferJob({ maxConcurrency: 32, maxBufferBytes: 256 * 1024 * 1024, maxConcurrentFiles: 4 });
await Promise.all(paths.map(path => File.upload(path, `reports/${path}`, {}, { job })));
job.snapshot(); // { maxBufferBytes, maxConcurrency, maxConcurrentFiles, controllers: [{ key, target, phase, decisions, ... }] }
```

Pass `options.job` to share a `Files.TransferJob`'s budgets: `maxConcurrency` requests per direction (32 by default), `maxBufferBytes` of upload data and `maxConcurrentFiles` files (unlimited by default).

The job shares a controller across transfers with the same direction, destination kind (S3 or remote), startup and concurrency options. Measurements from one file inform the next. Separate jobs and transfers without a job learn independently.

Job budgets apply from the transfer call until it settles, including an upload's `begin_upload` and completion requests. Earlier API calls, such as `File.find()` or `file.download()` to obtain `download_uri`, fall outside them. To bound that entire sequence, use your own admission counter around `download()` and `downloadToFile()`.

### Upload Buffer Limits

`maxBufferBytes` accounts for upload data held by a job or, without a job, by the process. Bytes are reserved before allocation. It covers part buffers, forms, copies of in-memory data and retained stream chunks.

#### Part Buffers and Forms

A part's buffer counts from before reading until the part settles. A view into an existing data copy is not counted twice. Multipart forms count alongside their part buffers, with text encoded directly into the form.

A renewed form reuses the earlier form's allocation where possible. Additional space must fit immediately within the limit or the upload fails with `FilesError`. Other parts wait for buffer space.

#### In-Memory Upload Data

`uploadFromData()` copies byte inputs during the call, so both a file slot (`maxConcurrentFiles`) and buffer space must be available immediately. This prevents an upload waiting for a file slot from holding buffer space that an already admitted upload needs to finish. A copy larger than the entire budget is allowed only when the budget is otherwise empty, and no other upload can hold buffer space alongside it. The SDK retains the copy until the upload settles and uses views of it for the parts.

If the copy cannot be admitted immediately, the call rejects with `FilesError` before copying or sending anything. You can retry when space and a file slot are available, or supply a string, stream or local file. Strings need no initial copy, so they can wait for admission normally.

#### Stream Chunks

A stream chunk is copied as soon as the stream supplies it. The current part receives its bytes; the rest is retained for later parts. Before reading a part, the SDK reserves room for that remainder using the largest chunk seen so far, or initially the byte stream's `highWaterMark`.

An unexpectedly larger remainder is admitted if it fits the budget. It may exceed the budget only when all retained bytes belong to that upload. Otherwise the upload fails with `FilesError` before copying the remainder and does not retain the source chunk. Use smaller chunks or a larger budget in that case.

While an upload exceeds the budget, no other upload reads its stream. Parts consuming an oversized retained remainder are admitted one at a time. Checking whether a stream has ended consumes no bytes.

#### Budget Exceptions and Cleanup

One upload may exceed the budget while holding it alone: an oversized input copy, a stream remainder with the part reading it, or a part that cannot fit alongside its own upload's retained copy or remainder. Other parts wait.

If uploads hold all available space while each waits for space held by another, the last requester fails with `FilesError` and releases its allocation. The SDK does not raise the budget to break that deadlock.

An unknown-size source that the API requires in one request reserves the whole budget while reading. It fails if the source exceeds half the budget; supply `size` to avoid that limit.

Every upload releases its allocations and file slot when it settles. `maxBufferBytes` covers uploads; see [Download Memory Use](#download-memory-use) for downloads.

## Progress, Pause and Resume

```javascript
const control = new Files.TransferControl();
const onProgress = ({ bytesTransferred, totalBytes, bytesPerSecond, state }) => render(bytesTransferred, totalBytes, bytesPerSecond, state);
const upload = File.upload('local/big.iso', 'images/big.iso', {}, { control, onProgress });
control.pause();  // no new part is sent or read; parts already on the wire finish
control.resume(); // goes on where it stopped, with the same ref and the parts already stored
await upload;
```

`onProgress` receives `{ direction, bytesTransferred, bytesSent, totalBytes, bytesPerSecond, elapsedMs, finalizing, finalizationProgress, state }`. It runs at the start, at most every 100 ms while bytes transfer, after each pending finalization response, and at the end.

`bytesTransferred` counts each byte once after storage accepts its part or the destination receives it. `bytesSent` includes resent upload parts and download bytes received but not delivered. `elapsedMs` and `bytesPerSecond` use a monotonic clock and exclude paused time.

From the first pending upload response until its outcome, `finalizing` is `true`. The `finalizationProgress` field contains the percentage in the latest pending response, from 0 to 100, or `null` if that response supplied none. Byte counts remain unchanged during this wait. Even a pending response at 100 is still pending; the upload completes only when Files.com returns the File. The final report, and every download report, has `finalizing: false` and `finalizationProgress: null`.

An exception from `onProgress` fails an active transfer. An exception from the final report is ignored.

### Pausing Transfers

A `Files.TransferControl` affects every transfer using it as `options.control`. Pausing stops new requests and reads, retains accepted parts, written bytes and the upload's `ref`, and releases permits held by requests waiting for admission.

Requests being renewed or prepared by callbacks are checked before sending. Downloads using a configured `fetch`, including redirects, are checked after callbacks and immediately before calling `fetch`. A paused request waits within its `timeoutSecs` budget; a stopped request is not sent.

Downloads deliver no bytes while paused. A chunk arriving during the pause waits until resume. Responses remain unread, so storage or the attempt's timeout may end them during a long pause. The download then requests the bytes not yet delivered.

Pausing retains progress. Use the transfer's `signal` to cancel it.

## Signed URL Expiration in Browsers

The standalone helpers read Files.com, Amazon S3, Google Cloud Storage and Azure signed URL expiration without importing the SDK client or Node download code:

```javascript
import { getUrlExpiration, isUrlExpired } from 'files.com/lib/utils/urlExpiration'

const expiresAt = getUrlExpiration(downloadUri) // epoch milliseconds, or null if unknown
if (isUrlExpired(downloadUri)) {
  // Request a fresh URL through the API and the current viewing context.
}
```

Both helpers accept an optional second argument: an ISO date-time expiration supplied by the API. They use the earlier known expiration. Expiration at the current time counts as expired. They use the local clock, do not modify the signed URL, and do not validate its signature or renew it. Unknown or malformed expiration information returns `null` from `getUrlExpiration` and `false` from `isUrlExpired`; that does not prove a URL is valid or never expires.

An application can keep SDK 1.x and install 2.x under an npm alias, then import just this module:

```sh
npm install files-sdk-v2@npm:files.com@^2
```

```javascript
import { getUrlExpiration, isUrlExpired } from 'files-sdk-v2/lib/utils/urlExpiration'
```

A URL can stop working before its stated expiration. `isUrlExpiredResponse(status, body)` recognizes HTTP 400 or 403 responses that explicitly report expiry:

- A complete Files.com JSON error of at most 4096 bytes with top-level `type` `download_request_expired` or `upload_request_expired`.
- A non-JSON body whose first 4096 bytes contain S3's "Request has expired", the XML Code `ExpiredToken`, or Azure's "Signature not valid in the specified time frame", matched without regard to case.

A body beginning as JSON is evaluated only by that top-level type. Longer or malformed JSON does not qualify, and a marker embedded inside JSON does not qualify. Other statuses or responses, including `AccessDenied`, `SignatureDoesNotMatch` and login pages, are not treated as expired.

Pass a body you have already read as a string, `ArrayBuffer` or view such as `Uint8Array`. The helper inspects at most `URL_EXPIRED_RESPONSE_BYTES` (4096) bytes. Read at most 4097 bytes from a refused response stream; the extra byte establishes whether the complete body exceeds the limit.

```javascript
import { isUrlExpiredResponse } from 'files.com/lib/utils/urlExpiration'

// status and errorBody: a refused response's status and the bytes of its body already read, at most 4097 of them.
if (isUrlExpiredResponse(status, errorBody)) {
  // Request a fresh URL through the API and the current viewing context.
}
```

It neither sends requests nor renews URLs. The SDK's own uploads and downloads use it, and the URL helpers, as described under [Retries](#retries-timeouts-and-the-http-client) and [Downloads](#downloads).

A native video element makes its own requests, so the player still owns obtaining replacement URLs, preserving playback position and bounding renewal attempts. A media error does not give the failed response's body, so `isUrlExpiredResponse` cannot judge it. These helpers do not turn on the SDK's Node download renewal for a video element.

## Downloads

`file.downloadToFile(path, options)`, `file.downloadToStream(writable, options)` and `file.downloadToString(options)` take `{ signal, onProgress, control, job, maxConcurrency }`. A download's `maxConcurrency` (32 by default) bounds all its storage requests at once, its first response included; the job's, or the process's, request limit bounds them too.

### Initial Download Response

The download first requests the whole file. HTTP statuses other than 200 fail with that `status` before writing any response bytes, unless the status permits retry, such as 429, 503 or another server error. A whole or range response with `X-Files-Frontend-App` is refused with `FilesError` before reaching any destination.

### Resuming a Download

A response with a declared size, strong `ETag` and no content coding permits range-based recovery. After an interruption, the SDK requests the remaining bytes with `Range` and `If-Match`, accepting only that exact range of the same version. A stream never receives the same byte twice.

If a response indicates that the source version has changed, the SDK can reset a file or string destination and restart from byte zero. A stream that has already received bytes fails instead, because it cannot take back those bytes. Without the metadata required for range recovery, an interrupted download also restarts only for a file or string destination; a stream that has already received bytes fails.

### Renewing Download URLs

Before sending, the SDK checks the URL's signature expiration after request callbacks, logging and agent selection, alongside stop and pause checks. No callback runs between that final check and the send.

A File with a `path` renews through its own options, client, credentials and Workspace, as `download()` does, using the download's `signal`. Each request uses the agent selected for its actual URL. A File constructed from a URL alone cannot renew and fails with the expired-URL `FilesError`.

If a parallel download ends while a range is renewing its URL, that range is not sent. An unused renewal is cancelled. The download waits for renewal to settle before completing or renewing again.

Renewing before any request was sent does not consume a retry, even with `maxNetworkRetries: 0`. It still stops after two renewals without delivering a byte. A redirect to an expired URL counts as a retry because a request was already sent.

HTTP 400 or 403 identified by `isUrlExpiredResponse` follows the same rules as that redirect, regardless of the stated expiration or local clock. The SDK reads at most 4097 bytes of the refusal, without writing or logging them. Concurrent expiry responses share one renewal. That renewal may return the same URL; the SDK uses it unless its signature has expired.

The same limit of two renewals without delivering a byte applies. Exceeding it raises the expired-URL `FilesError`; exhausting retries fails with the refusal's status. Other refusals, including ordinary 403 responses, do not trigger renewal.

### Parallel Downloads to Disk

Files of at least 16 MiB can download in parallel 8 MiB ranges when using Node's `https.Agent` without `maxSockets` or `maxTotalSockets` limits, as with the default global agent. Other agents and configured `fetch` implementations download one response at a time.

While the first response waits unread, the SDK probes the second range. The probe requires a spare concurrency slot, counting the initial request. A limit of one prevents splitting. The download splits only if the probe returns an intact HTTP 206 with exactly the requested range of the same version within two seconds. Otherwise the initial response supplies the whole file.

After a successful probe, the first response supplies the first range and stops; the probe supplies the second. Later ranges wait for controller admission and both the download's and job's or process's request permits. Interrupted ranges resume at their first unwritten byte.

Storage requests use the selected agent with download preconditions and any `Range`, excluding client credentials and headers.

For new sockets created through the unmodified global agent, the SDK requests a 4 MiB `highWaterMark` without changing the agent. This applies only when its options specify none of `highWaterMark`, `readableHighWaterMark` or `writableHighWaterMark`. Existing sockets and other agents retain their own settings. This is a backpressure threshold, not a maximum allocation.

### Download Destinations

A local destination is opened and emptied after file admission under `maxConcurrentFiles`, before requesting content. Waiting or cancelling before opening leaves it unchanged, including cancellation immediately after the call or as admission is granted.

The SDK writes at each byte's position in 1 MiB batches. It closes the file before settling the promise and releasing admission, without flushing it to storage.

A stream receives bytes at its own pace. If its `write()` returns `false`, the SDK waits for the stream to drain or for cancellation before delivering more bytes. After delivering all bytes, it ends the stream and calls `close()` if available. If the download fails, the SDK closes or destroys the stream.

Completion requires the stream's finish after the SDK ends it. If another caller ends it first, the SDK stops delivering bytes and rejects with the first resulting failure, such as closure or a rejected write. Such a stream can complete the download only if it already received every byte and has neither closed nor failed. An exception from `end()` fails the download with that exception.

Failure or cancellation stops all outstanding requests, including those awaiting a response. The promise settles with the first failure after every request closes and every URL renewal settles, including failures during the final writes.

### Download Memory Use

Downloads have no configurable byte limit, and `maxBufferBytes` does not apply. Total memory also depends on the transport and destination buffers.

The SDK bounds the number of responses whose bytes it retains by requiring each request to hold permits under both the job's or process's `maxConcurrency` limit (32 per direction by default) and the download's own limit. Those permits remain held from sending until the request has closed and every byte received from it has been written or discarded, including a file's final batch. The same response limit applies across all files in progress.

- File staging holds less than 1 MiB of earlier chunks plus the latest transport chunk. That latest chunk is retained without copying, including any larger backing allocation. A chunk received while paused stays until resume.
- Transport buffering includes the response and socket buffers, or a configured `fetch` body and its conversion to a Node.js stream. `highWaterMark`, including the 4 MiB setting for new global-agent sockets, is a backpressure threshold, not a maximum.
- Stream destinations receive no more bytes after `write()` returns `false` until they drain or the download stops. Their own buffers can exceed `highWaterMark` by the latest chunk.
- Before retrying, staged bytes are written or discarded before permits are released. Delivered file or stream bytes remain. String chunks also remain unless the download restarts from byte zero.
- String downloads retain a copy of every chunk, then allocate a combined buffer and decoded string. At completion, the chunk copies and combined buffer occupy about twice the file size, in addition to the string.

## Folder Uploads and Downloads

`File.uploadDirectory()` uploads a local folder, with everything in it, to a new Files.com folder, and `File.downloadDirectory()` downloads a Files.com folder, with everything in it, into a new local folder. Both take the source first, and a client offers them too:

```javascript
const uploaded = await File.uploadDirectory('local/reports', 'reports/2026');
// { directories: ['empty', 'q1'], files: ['q1/jan.csv', 'summary.csv'], bytes: 4096 }
const downloaded = await client.files.downloadDirectory('reports/2026', 'copies/2026', { signal });
```

### Folder Destinations

Folder transfers create a new destination. An upload stops if the API reports `processing-failure/destination-exists`. A download creates its local folder without `recursive`, failing with `EEXIST` if anything occupies the path or `ENOENT` if the parent is missing. On Windows, a download refuses a local folder whose last component is a device name, such as `NUL` or `CON.txt`, with `InvalidParameterError` before sending any request. Transfers do not merge into an existing destination. After failure, the created folder and its contents remain.

### Folder Contents

Before sending anything, an upload reads the entire local tree. It refuses symbolic links, sockets, devices and anything other than folders or regular files. It then creates all folders, including empty ones, and transfers files with `uploadFile()`.

A download describes the source folder and lists each folder completely. It creates local folders, including empty ones, and opens each file exclusively with `'wx'`, preventing replacement or following of an existing file or symbolic link. An invalid local name (empty, `.`, `..`, or containing slash, backslash or NUL) fails before writing that entry. Other names are preserved exactly, including `#`, `%` and spaces.

### Folder Transfer Concurrency

Files transfer one at a time, sharing `options.job` or a job created for the call. This carries controller measurements between files within one set of budgets. Upload parts can still run in parallel. Downloads use `downloadToStream()`, one response at a time rather than parallel ranges.

### Folder Transfer Options and Limits

Request options apply to every API request. Transfer options apply to each file, and `onProgress` starts again for that file. `size` is refused because each file has its own size. The first failure ends the call with that failure. `signal` cancels with its original reason, including before work begins or while reading the upload tree; no further reading or sending occurs.

The API has no create-if-absent operation for files. An upload can replace a file another writer created at the same path. A site configured to create missing parents can also create the destination's parents. Downloads do not protect local folders from replacement by another process during the transfer.

### Folder Transfer Results

The result lists created folders, including empty ones, and transferred files in transfer order, using paths relative to the destination with `/` separators. It also reports transferred file bytes.

Uploads sort each folder's names by UTF-16 code units and visit a folder's contents before the next name. Byte counts come from the API's completed File, so a file changed after the initial tree scan counts as uploaded. Downloads follow API listing order, visiting each folder before subsequent entries, and count bytes written.

Folder transfers require Node.js.

## Lists, One Item at a Time

A list method such as `User.list()` requests every page and resolves to all of their items, unless `autoPaginate` is off. A list that pages with a cursor also has an iterator, such as `User.listIterator()` or `Folder.listForIterator()`. It takes the same arguments, gives the items one at a time, and requests a page only when its items are needed:

```javascript
for await (const user of client.users.listIterator({ per_page: 100 })) {
  if (user.getUsername() === 'admin') break; // no further page is requested
}
```

The iterator requests nothing until the first `next()`. It retains only the current page and requests the next after every item has been consumed. Calls to `next()` are answered sequentially in call order. A failed request or repeated cursor ends iteration with an error.

### Iterator Settings

Parameters, options and settings are captured when creating the iterator. Parameter objects and arrays are copied recursively, including `sort_by` and `filter` maps. Agents, functions and similar option values retain their references. The iterator uses its client's settings or captures the global settings when created without a client.

Every page uses the parameters, options and settings captured when the iterator was created, so later changes to your parameter objects or global settings do not affect its requests. Returned models retain the options and settings as with other client calls, including credentials, base URL and Workspace, but do not retain the signal. Changing a returned model's headers does not affect later pages.

Parameter validation occurs on the first `next()`, as for a list call. Invalid parameters, such as an array instead of a parameter object, reject before any request.

### Ending Iteration

Leaving the loop or calling `return()` stops further page requests. If `options.signal` aborts, an active page request is cancelled without retry. The next `next()` rejects with the original signal reason, even if unread items remain in a received page; those items are discarded.

After that rejection, later `next()` and `return()` calls report completion. An iterator already finished stays finished if the signal later aborts.

## Waiting for Copies, Moves and Deletions

A File's `copy()`, `move()` and `beginDelete()` methods resolve as soon as the API accepts the operation; the work may continue in the background. You can call these instance methods on a File returned by an API call or one you construct for a path, and they use that File's client and options. To wait until the operation finishes, call `waitForCompletion()` on the returned `FileAction`. Copy and move helpers also expose `waitForCompletion()` on their raw API responses:

```javascript
const reports = new File({ path: 'reports/2026' }, { client });
const copied = await reports.copy({ destination: 'archive/2026' });
await copied.waitForCompletion(); // resolves once the copy is confirmed complete

const deleting = await new File({ path: 'old-reports' }, { client }).beginDelete({ recursive: true });
await deleting.waitForCompletion({ timeoutMs: 10 * 60 * 1000, pollIntervalMs: 5000, signal });

const moved = await file.moveToRemoteServer(1, 'backup/report.csv'); // the API's response, as before
await moved.waitForCompletion();
```

### Completion Status and Errors

With a valid `file_migration_id`, the wait requests the File Migration immediately, then every `pollIntervalMs` (1000 by default). It continues through `pending` and `processing` and resolves only for `completed`. A `failed` or `cancelled` migration rejects with a `FilesError` containing its `failure_message`. Any other status, including `complete`, also rejects.

Without a migration, the action must itself report exactly `completed` to resolve immediately. Any other status or an invalid migration ID rejects immediately.

Errors produced by the wait, including timeouts, have `fileAction` and, once a migration response has been accepted, `fileMigration` with its latest value. Other failures pass through unchanged without those fields: request errors, invalid-option `InvalidParameterError`s and the signal's reason.

Completion confirms the reported action or migration. After a native-storage folder move, descendant paths can still be updating. The API exposes no status for that work; check a particular path before depending on it.

### Wait Deadlines and Cancellation

Set `timeoutMs` to impose an overall deadline; otherwise there is none. Expiration rejects with `FilesError`. Each status request retains ordinary request timeouts and retries.

The wait's `signal` interrupts an active request, an unaccepted response or the interval between requests. It rejects with the original reason, including falsy values. A completion response received after cancellation cannot resolve it, even if cancellation occurs while logging that response. Timeout and cancellation stop waiting; the action continues.

### Wait Request Context

Every status request uses the initiating request's site, credentials, Workspace and headers, including any relocated region host. Later client or global changes do not affect it. This context is private: it is not stored in model `attributes`, model `options` or response fields.

The wait takes its own signal. It does not reuse the initiating call's signal, even if the `FileAction` retains that signal in the original File's options.

Ordinary `delete()` resolves on HTTP 204. Use `beginDelete()` to wait for deletion to finish.

## Files.com Paths as Native File Handles and Directories

`client.fs` offers Node.js's `fs/promises` conventions over a client's Files.com paths, so code written for Node.js's own file handles and directories can work on Files.com by using it instead of `fs.promises`:

```javascript
const handle = await client.fs.open('reports/daily.csv', 'r+');
const { bytesRead } = await handle.read(buffer, 0, 64, null); // from the handle's position, as Node.js reads
await handle.write('total', 0);                                // published to Files.com before it resolves
await handle.close();

for await (const entry of await client.fs.opendir('reports')) {
  console.log(entry.parentPath, entry.name, entry.isDirectory());
}
```

A file handle has `FileHandle`'s methods, results and lifecycle: positions, encodings, vectors, truncation, streams and `close()`. Each change uploads the whole file and resolves only once that upload has completed, and `open(path, 'w')` creates or empties the file before it resolves.

A directory lists its entries a page at a time through the lazy Folder listing, as `Dir` does.

Unsupported operations reject with `NotImplementedError` before changing anything: append flags (`'a'` and related flags, including `O_APPEND`), exclusive creation, creation modes, ownership and timestamp changes, physical syncs and synchronous calls. This includes a path's `appendFile()` with its default append flag.

`appendFile()` with a supported non-append flag such as `'r+'` follows that flag. A mode is ignored when the flags do not create a file, matching Node.js.

Native file handles and directories require Node.js. See [the filesystem reference](docs/Filesystem.md) for supported methods and guarantees.

## Lockout Region Mismatch

A site requiring a particular region or cipher can report a lockout region mismatch when reached through another edge. The SDK recognizes the typed `not-authenticated/lockout-region-mismatch` HTTP 403, or a legacy plain-text 403 beginning `You have connected to a URL` with an `X-Files-Host` header, regardless of `Content-Type`.

The SDK resends the same method, path, query, body, headers and credentials to `data.host`, falling back to `X-Files-Host`.

### Trusted Region Hosts

Only a mismatch returned by the API's original origin qualifies, including redirects within that origin. A mismatch after a cross-origin redirect does not qualify, even if a later redirect returned to the original origin without credentials. Other 403 responses and non-API requests, such as upload parts, do not trigger relocation.

By default, relocation permits only HTTPS `files.com` and its subdomains on the default port. Set `trustRegionHost` to approve a custom HTTPS origin. The callback receives the proposed origin and the request's original origin and must return `true` to approve. It is not called for Files.com hosts or non-HTTPS hosts; non-HTTPS hosts are never trusted.

Set `followRegionMismatch: false` to handle mismatches yourself. Both settings belong to a client or `Files.configureNetwork()`.

### Region Retry Budget

Relocation consumes a retry from the same `maxNetworkRetries` budget as network failures and gets its own attempt timeout. With a limit of 0, no mismatch is followed. An aborted signal prevents resending and rejects with its original reason. A consumed stream body, including an attachment stream, cannot be resent.

### Lists and Later Calls

A list captures its site, headers, credentials and Workspace before preparing or logging its first request. Every page, including iterator pages, uses that context despite later configuration changes. A mismatch on any page changes only the list's host for that page and subsequent pages. Cursors go only to the original site or the approved relocation host. New calls capture the current settings.

A request using its client's site, credentials and Workspace updates that client's host. A request using global settings updates the global host. The update applies only if those settings still have the same site, credentials and Workspace when the mismatch arrives. Later calls use the relocated host, and `getBaseUrl()` returns it. Other clients are unaffected.

Per-call credentials or `workspaceId`, calls without credentials such as session creation, and calls whose settings changed while in progress relocate only their own operation.

### Handling Region Mismatches Yourself

An unfollowed mismatch fails with an error whose `regionMismatch` has:

- `host`: the API's host, or `null`.
- `origin`: its parsed HTTPS origin, or `null`.
- `from`: the original request origin.
- `approved`: whether the host is trusted.
- `reason`: `'disabled'`, `'untrusted-host'`, `'no-host'`, `'same-host'`, `'retry-budget'` or `'body-not-replayable'`.

An integration handling relocation can save an approved `origin` as its `baseUrl` for later requests.

```javascript
const client = new FilesClient({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://files.example.com',
  trustRegionHost: origin => origin === 'https://files-eu.example.com',
});
```

## Attachments

Some API parameters take a file, such as `attachment_file` when creating a behavior. Pass the file as an `Attachment`. The SDK sends it inside the request's JSON body as a file object with `encoded_content` and, when given, `filename` and `type`, alongside the request's other parameters, which are sent unchanged.

```javascript
import { readFile } from 'node:fs/promises';
import Attachment from 'files.com/lib/Attachment.js';
import Behavior from 'files.com/lib/models/Behavior.js';

const behavior = await Behavior.create({
  path: 'invoices',
  behavior: 'watermark',
  value: { gravity: 'SouthEast', max_height_or_width: 20, transparency: 25 },
  attachment_file: new Attachment(await readFile('watermark.png'), { filename: 'watermark.png', type: 'image/png' }),
});
```

`new Attachment(source, { filename, type, maxBytes })` accepts a `Buffer` or other `Uint8Array`, or a Node.js `Readable` stream of bytes, such as one from `fs.createReadStream`. A string is never treated as a file path. `filename` and `type` are sent exactly as given.

### Attachment Size and Memory

The `maxBytes` option limits each attachment to 64 MiB by default (`Attachment.DEFAULT_MAX_BYTES`), so the attachment file bytes in one request cannot exceed the sum of those individual limits. An oversized `Buffer` is rejected when you construct the `Attachment`. For a stream, the SDK rejects as soon as the available bytes would exceed the limit, before reading those bytes.

Encoding reads at most 48 KiB at a time without retaining a complete Base64 string, using well under 1 MiB. This excludes source buffers and the request's other JSON parameters.

### Attachment Source Ownership

The SDK uses `Buffer` and `Uint8Array` sources without copying. Keep their bytes unchanged until the request finishes.

A stream is read from its current position while sending, using only bytes already available. The SDK leaves no read pending. When the request ends through a response, error or timeout, reading stops immediately and later chunks remain available to you. The SDK does not close, rewind or destroy the stream, and consumed bytes are not restored after failure.

A stream belongs to one request from the time that request is made until it ends. Starting another request with the same stream throws `InvalidParameterError` before anything is sent. Once any bytes have been read from the stream, its `Attachment` cannot be sent again. An attachment whose stream has not been read can be used by a later request.

### Attachment Retries and Transfer

Requests containing only buffer or byte-array attachments can retry network failures with the same bytes. Once a request reads any stream attachment, it cannot retry a network failure. Create a new stream and `Attachment` to try again.

Buffer-only requests send an exact `Content-Length`. Stream attachments use chunked transfer encoding. As with other streamed bodies, redirects other than HTTP 303 are not followed.

If the server responds early, the SDK stops sending and leaves remaining stream bytes unread. It reads and returns the full response, then closes the connection so the partially sent request is not left open or reused, including with keep-alive agents.

### Attachment Errors

An invalid source, filename, type or limit throws `InvalidParameterError` before reading anything. A source failure or exceeded stream limit during sending ends the request with `FilesError` carrying the stream's error message.

Attachments require Node.js 22 or later and its `Readable` streams; they are not supported in browsers.

## Modification Dates During Downloads

`checkDownloadModificationTime` defaults to `true`. Configure it globally with `Files.configureNetwork({ checkDownloadModificationTime: false })`, or independently per client and download:

```javascript
const client = new FilesClient({ apiKey: '...', checkDownloadModificationTime: false })
const file = await client.files.download('remote.bin')
await file.downloadToFile('local.bin', { checkDownloadModificationTime: true })
```

The local value overrides the client/model setting. Each download snapshots the resolved boolean before starting; filesystem read handles inherit their client's setting.

Disabling this option suppresses automatic date preconditions and newer-date checks. Source changes detectable only by timestamps can then go undetected; strong ETag/version, size, byte and HTTP error checks remain enabled.

When storage supplies a valid `Last-Modified` HTTP date, the SDK retains that first date for the download. Subsequent requests, retries and signed URL renewals send it as `If-Unmodified-Since` unless stronger version protection applies. An HTTP 412 response, or a successful response with a newer valid date, stops the attempt before its body is used. A missing or invalid date does not by itself fail the download.

Because HTTP dates have one-second precision, this check cannot detect preserved timestamps, same-second edits or changes during a single response. It does not establish a strong version of the file, enable parallel downloads or provide the validation needed for persistent resume.

A file with a future modification time can be refused even if it has not changed. If that happens, correct the source machine's clock and the file's modification time before retrying.

When a source change is detected, a download to a file can discard the attempt's bytes and restart within the existing retry budget. A writable stream that has already received bytes fails instead of receiving those bytes again. A failed file download can leave a partial destination, so retry the complete download rather than relying on that partial file.

These preconditions apply to Node.js download helpers, including those using a configured `fetch`. The helpers are unavailable in browsers. Returning a signed URL alone sends no content request and does not add a precondition to a browser-managed download.
