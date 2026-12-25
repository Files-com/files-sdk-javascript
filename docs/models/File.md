# File

## Example File Object

```
{
  "path": "path/file.txt",
  "created_by_id": 1,
  "created_by_api_key_id": 1,
  "created_by_as2_incoming_message_id": 1,
  "created_by_automation_id": 1,
  "created_by_bundle_registration_id": 1,
  "created_by_inbox_id": 1,
  "created_by_remote_server_id": 1,
  "created_by_sync_id": 1,
  "custom_metadata": {
    "department": "finance"
  },
  "display_name": "file.txt",
  "type": "file",
  "size": 1024,
  "created_at": "2000-01-01T01:00:00Z",
  "last_modified_by_id": 1,
  "last_modified_by_api_key_id": 1,
  "last_modified_by_automation_id": 1,
  "last_modified_by_bundle_registration_id": 1,
  "last_modified_by_remote_server_id": 1,
  "last_modified_by_sync_id": 1,
  "mtime": "2000-01-01T01:00:00Z",
  "provided_mtime": "2000-01-01T01:00:00Z",
  "crc32": "70976923",
  "md5": "17c54824e9931a4688ca032d03f6663c",
  "sha1": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3",
  "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "mime_type": "application/octet-stream",
  "region": "us-east-1",
  "permissions": "rwd",
  "subfolders_locked?": true,
  "is_locked": true,
  "download_uri": "https://mysite.files.com/...",
  "direct_connection_info": {
    "version": 1,
    "server_name": "example",
    "addresses": [
      "example"
    ],
    "direct_uri": "example",
    "ca_pem": "example"
  },
  "priority_color": "red",
  "preview_id": 1,
  "preview": {
    "id": 1,
    "status": "complete",
    "download_uri": "https://mysite.files.com/...",
    "type": "image",
    "size": "large"
  }
}
```

* `path` (string): File/Folder path. This must be slash-delimited, but it must neither start nor end with a slash. Maximum of 5000 characters.
* `created_by_id` (int64): User ID of the User who created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_api_key_id` (int64): ID of the API key that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_as2_incoming_message_id` (int64): ID of the AS2 Incoming Message that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_automation_id` (int64): ID of the Automation that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_bundle_registration_id` (int64): ID of the Bundle Registration that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_inbox_id` (int64): ID of the Inbox that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_remote_server_id` (int64): ID of the Remote Server that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `created_by_sync_id` (int64): ID of the Sync that created the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `custom_metadata` (object): Custom metadata map of keys and values. Limited to 32 keys, 256 characters per key and 1024 characters per value.
* `display_name` (string): File/Folder display name
* `type` (string): Type: `directory` or `file`.
* `size` (int64): File/Folder size
* `created_at` (date-time): File created date/time
* `last_modified_by_id` (int64): User ID of the User who last modified the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `last_modified_by_api_key_id` (int64): ID of the API key that last modified the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `last_modified_by_automation_id` (int64): ID of the Automation that last modified the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `last_modified_by_bundle_registration_id` (int64): ID of the Bundle Registration that last modified the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `last_modified_by_remote_server_id` (int64): ID of the Remote Server that last modified the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `last_modified_by_sync_id` (int64): ID of the Sync that last modified the file/folder. Returned only to site-wide API keys, Site Admins, Read-Only Site Admins, Workspace Admins, Partner Admins, Group Admins, and Folder Admins outside Custom Workspaces. Not returned for files on another Site opened through Connected Sites or a Files.com Remote Server.
* `mtime` (date-time): File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.
* `provided_mtime` (date-time): File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.
* `crc32` (string): File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.
* `md5` (string): File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.
* `sha1` (string): File SHA1 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.
* `sha256` (string): File SHA256 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.
* `mime_type` (string): MIME Type.  This is determined by the filename extension and is not stored separately internally.
* `region` (string): Region location
* `permissions` (string): A short string representing the current user's permissions.  Can be `r` (Read),`w` (Write),`d` (Delete), `l` (List) or any combination
* `subfolders_locked?` (boolean): Are subfolders locked and unable to be modified?
* `is_locked` (boolean): Is this folder locked and unable to be modified?
* `download_uri` (string): Link to download file. Provided only in response to a download request.
* `direct_connection_info` (DirectConnectionInfo): Optional direct connection information for direct Agent transfer attempts
* `priority_color` (string): Bookmark/priority color of file/folder
* `preview_id` (int64): File preview ID
* `preview` (Preview): File preview
* `action` (string): The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist
* `length` (int64): Length of file.
* `mkdir_parents` (boolean): Create parent directories if they do not exist?
* `part` (int64): Part if uploading a part.
* `parts` (int64): How many parts to fetch?
* `ref` (string): 
* `restart` (int64): File byte offset to restart from.
* `copy_behaviors` (boolean): If copying a folder, also copy supported behaviors, email notification subscriptions, and per-folder branding to the destination folder tree?
* `structure` (string): If copying folder, copy just the structure?
* `with_rename` (boolean): Allow file rename instead of overwrite?
* `buffered_upload` (boolean): If true, and the path refers to a destination not stored on Files.com (such as a remote server mount), the upload will be uploaded first to Files.com before being sent to the remote server mount. This can allow clients to upload using parallel parts to a remote server destination that does not offer parallel parts support natively.
* `with_direct_connection_info` (boolean): Include optional direct connection information for a direct Agent transfer attempt?

---

## Upload File

```
await File.create(path, {
  'custom_metadata': {"department":"finance"},
  'length': 1,
  'mkdir_parents': false,
  'part': 1,
  'parts': 1,
  'provided_mtime': "2000-01-01T01:00:00Z",
  'restart': 1,
  'size': 1,
  'copy_behaviors': false,
  'with_rename': false,
  'buffered_upload': false,
  'with_direct_connection_info': false,
})
```


### Parameters

* `path` (string): Required - Path to operate on.
* `action` (string): The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist
* `custom_metadata` (object): Custom metadata map to save when `action=end` completes the upload.  Replaces existing metadata; an empty map clears it.  No separate metadata-edit permission is required.  Supported on native files and configured remote mounts, excluding remote server automount paths.  Limited to 32 keys, 256 characters per key and 1024 characters per value.
* `etags[etag]` (array(string)): etag identifier.
* `etags[part]` (array(int64)): Part number.
* `length` (int64): Length of file.
* `mkdir_parents` (boolean): Create parent directories if they do not exist?
* `part` (int64): Part if uploading a part.
* `parts` (int64): How many parts to fetch?
* `provided_mtime` (string): User provided modification time.
* `ref` (string): 
* `restart` (int64): File byte offset to restart from.
* `size` (int64): Size of file.
* `copy_behaviors` (boolean): If copying a folder, also copy supported behaviors, email notification subscriptions, and per-folder branding to the destination folder tree?
* `structure` (string): If copying folder, copy just the structure?
* `with_rename` (boolean): Allow file rename instead of overwrite?
* `buffered_upload` (boolean): If true, and the path refers to a destination not stored on Files.com (such as a remote server mount), the upload will be uploaded first to Files.com before being sent to the remote server mount. This can allow clients to upload using parallel parts to a remote server destination that does not offer parallel parts support natively.
* `with_direct_connection_info` (boolean): Include optional direct connection information for a direct Agent transfer attempt?

---

## Find File/Folder by Path

```
await File.find(path, {
  'with_previews': false,
  'with_priority_color': false,
})
```


### Parameters

* `path` (string): Required - Path to operate on.
* `preview_size` (string): Request a preview size.  Can be `small` (default), `large`, `xlarge`, or `pdf`.
* `with_previews` (boolean): Include file preview information?
* `with_priority_color` (boolean): Include file priority color information?

---

## Create a ZIP from one or more paths and save it to a destination path

```
await File.zip({
  'paths': ["paths"],
  'destination': "destination",
  'overwrite': false,
})
```


### Parameters

* `paths` (array(string)): Required - Paths to include in the ZIP.
* `destination` (string): Required - Destination file path for the ZIP.
* `archive_format` (string): Archive format to create.
* `overwrite` (boolean): Overwrite existing file in the destination?

---

## Download File

```
const file = await File.find(path)

await file.download({
  'with_previews': false,
  'with_priority_color': false,
  'with_direct_connection_info': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `action` (string): Can be blank, `redirect` or `stat`.  If set to `stat`, we will return file information but without a download URL, and without logging a download.  If set to `redirect` we will serve a 302 redirect directly to the file.  This is used for integrations with Zapier, and is not recommended for most integrations.
* `preview_size` (string): Request a preview size.  Can be `small` (default), `large`, `xlarge`, or `pdf`.
* `with_previews` (boolean): Include file preview information?
* `with_priority_color` (boolean): Include file priority color information?
* `with_direct_connection_info` (boolean): Include optional direct connection information for a direct Agent transfer attempt?

### Example Response

```json
{
  "path": "path/file.txt",
  "created_by_id": 1,
  "created_by_api_key_id": 1,
  "created_by_as2_incoming_message_id": 1,
  "created_by_automation_id": 1,
  "created_by_bundle_registration_id": 1,
  "created_by_inbox_id": 1,
  "created_by_remote_server_id": 1,
  "created_by_sync_id": 1,
  "custom_metadata": {
    "department": "finance"
  },
  "display_name": "file.txt",
  "type": "file",
  "size": 1024,
  "created_at": "2000-01-01T01:00:00Z",
  "last_modified_by_id": 1,
  "last_modified_by_api_key_id": 1,
  "last_modified_by_automation_id": 1,
  "last_modified_by_bundle_registration_id": 1,
  "last_modified_by_remote_server_id": 1,
  "last_modified_by_sync_id": 1,
  "mtime": "2000-01-01T01:00:00Z",
  "provided_mtime": "2000-01-01T01:00:00Z",
  "crc32": "70976923",
  "md5": "17c54824e9931a4688ca032d03f6663c",
  "sha1": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3",
  "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "mime_type": "application/octet-stream",
  "region": "us-east-1",
  "permissions": "rwd",
  "subfolders_locked?": true,
  "is_locked": true,
  "download_uri": "https://mysite.files.com/...",
  "direct_connection_info": {
    "version": 1,
    "server_name": "example",
    "addresses": [
      "example"
    ],
    "direct_uri": "example",
    "ca_pem": "example"
  },
  "priority_color": "red",
  "preview_id": 1,
  "preview": {
    "id": 1,
    "status": "complete",
    "download_uri": "https://mysite.files.com/...",
    "type": "image",
    "size": "large"
  }
}
```

---

## Update File/Folder Metadata

```
const file = await File.find(path)

await file.update({
  'custom_metadata': {"department":"finance"},
  'provided_mtime': "2000-01-01T01:00:00Z",
  'priority_color': "red",
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `custom_metadata` (object): Custom metadata map. Replaces existing metadata; an empty map clears it. Requires Full or Admin permission. Uploaders with Write permission can supply custom metadata when completing an upload instead.
* `provided_mtime` (string): Modified time of file.
* `priority_color` (string): Priority/Bookmark color of file.

### Example Response

```json
{
  "path": "path/file.txt",
  "created_by_id": 1,
  "created_by_api_key_id": 1,
  "created_by_as2_incoming_message_id": 1,
  "created_by_automation_id": 1,
  "created_by_bundle_registration_id": 1,
  "created_by_inbox_id": 1,
  "created_by_remote_server_id": 1,
  "created_by_sync_id": 1,
  "custom_metadata": {
    "department": "finance"
  },
  "display_name": "file.txt",
  "type": "file",
  "size": 1024,
  "created_at": "2000-01-01T01:00:00Z",
  "last_modified_by_id": 1,
  "last_modified_by_api_key_id": 1,
  "last_modified_by_automation_id": 1,
  "last_modified_by_bundle_registration_id": 1,
  "last_modified_by_remote_server_id": 1,
  "last_modified_by_sync_id": 1,
  "mtime": "2000-01-01T01:00:00Z",
  "provided_mtime": "2000-01-01T01:00:00Z",
  "crc32": "70976923",
  "md5": "17c54824e9931a4688ca032d03f6663c",
  "sha1": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3",
  "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "mime_type": "application/octet-stream",
  "region": "us-east-1",
  "permissions": "rwd",
  "subfolders_locked?": true,
  "is_locked": true,
  "download_uri": "https://mysite.files.com/...",
  "direct_connection_info": {
    "version": 1,
    "server_name": "example",
    "addresses": [
      "example"
    ],
    "direct_uri": "example",
    "ca_pem": "example"
  },
  "priority_color": "red",
  "preview_id": 1,
  "preview": {
    "id": 1,
    "status": "complete",
    "download_uri": "https://mysite.files.com/...",
    "type": "image",
    "size": "large"
  }
}
```

---

## Delete File/Folder

```
const file = await File.find(path)

await file.delete({
  'recursive': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `recursive` (boolean): If true, will recursively delete folders.  Otherwise, will error on non-empty folders.


---

## List the contents of a ZIP file

```
const file = await File.find(path)

await file.zipListContents()
```

### Parameters

* `path` (string): Required - Path to operate on.

### Example Response

```json
[
  {
    "path": "example",
    "size": 1
  }
]
```

---

## Extract a ZIP file to a destination folder

```
const file = await File.find(path)

await file.unzip({
  'destination': "destination",
  'overwrite': false,
})
```

### Parameters

* `path` (string): Required - ZIP file path to extract.
* `destination` (string): Required - Destination folder path for extracted files.
* `filename` (string): Optional single entry filename to extract.
* `overwrite` (boolean): Overwrite existing files in the destination?

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Encrypt a file with GPG and save it to a destination path

```
const file = await File.find(path)

await file.gpgEncrypt({
  'destination': "destination",
  'gpg_key_partner_id': 1,
  'signing_key_id': 1,
  'armor': false,
  'overwrite': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `destination` (string): Required - Destination file path for the encrypted file.
* `gpg_key_ids` (array(int64)): GPG Key IDs to encrypt with.
* `gpg_key_partner_id` (int64): Partner ID whose GPG keys should be used for encryption.
* `signing_key_id` (int64): Optional GPG Key ID to sign with.
* `armor` (boolean): Output ASCII-armored encrypted data.
* `overwrite` (boolean): Overwrite existing file in the destination?

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Decrypt a GPG-encrypted file and save it to a destination path

```
const file = await File.find(path)

await file.gpgDecrypt({
  'destination': "destination",
  'gpg_key_partner_id': 1,
  'use_all_private_keys': false,
  'ignore_mdc_error': false,
  'overwrite': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `destination` (string): Required - Destination file path for the decrypted file.
* `gpg_key_ids` (array(int64)): GPG Key IDs to decrypt with. If omitted, every accessible private GPG key in the source workspace is used.
* `gpg_key_partner_id` (int64): Partner ID whose GPG keys should be used for decryption.
* `use_all_private_keys` (boolean): Use every accessible private GPG key in the source workspace for decryption.
* `ignore_mdc_error` (boolean): Ignore errors from the MDC (modification detection code) check.
* `overwrite` (boolean): Overwrite existing file in the destination?

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Transform a file and save the output to a destination path

```
const file = await File.find(path)

await file.transform({
  'destination': "destination",
  'transform_type': "transform_type",
  'target_format': "target_format",
  'width': 1,
  'height': 1,
  'overwrite': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `destination` (string): Required - Destination file path for the transformed output.
* `transform_type` (string): Required - Transform type. Supported values are `image_convert`, `document_convert`, and `files_transform_script_execute`.
* `target_format` (string): Required - Destination format to create.
* `script` (string): Files TransformScript source. Required when transform_type is `files_transform_script_execute`.
* `width` (int64): Maximum output width for image_convert.
* `height` (int64): Maximum output height for image_convert.
* `overwrite` (boolean): Overwrite existing file in the destination?

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Move File/Folder

```
const file = await File.find(path)

await file.move({
  'destination': "destination",
  'overwrite': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `destination` (string): Required - Move destination path.
* `overwrite` (boolean): Overwrite existing file(s) in the destination?

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Copy File/Folder

```
const file = await File.find(path)

await file.copy({
  'destination': "destination",
  'copy_behaviors': false,
  'structure': false,
  'overwrite': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `destination` (string): Required - Copy destination path.
* `copy_behaviors` (boolean): If copying a folder, also copy supported behaviors, email notification subscriptions, and per-folder branding to the destination folder tree?
* `structure` (boolean): Copy structure only?
* `overwrite` (boolean): Overwrite existing file(s) in the destination?

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Delete File/Folder and return its File Action.  A pending or processing deletion continues in the background after this returns; check its File Migration for completion.  Waiting for the File Migration does not cancel the deletion

```
const file = await File.find(path)

await file.beginDelete({
  'recursive': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `recursive` (boolean): If true, will recursively delete folders.  Otherwise, will error on non-empty folders.

### Example Response

```json
{
  "status": "pending",
  "file_migration_id": 1
}
```

---

## Begin File Upload

```
const file = await File.find(path)

await file.beginUpload({
  'mkdir_parents': false,
  'part': 1,
  'parts': 1,
  'ref': "upload-1",
  'restart': 1,
  'size': 1,
  'with_rename': false,
  'buffered_upload': false,
  'with_direct_connection_info': false,
})
```

### Parameters

* `path` (string): Required - Path to operate on.
* `mkdir_parents` (boolean): Create parent directories if they do not exist?
* `part` (int64): Part if uploading a part.
* `parts` (int64): How many parts to fetch?
* `ref` (string): 
* `restart` (int64): File byte offset to restart from.
* `size` (int64): Total bytes of file being uploaded (include bytes being retained if appending/restarting).
* `with_rename` (boolean): Allow file rename instead of overwrite?
* `buffered_upload` (boolean): If true, and the path refers to a destination not stored on Files.com (such as a remote server mount), the upload will be uploaded first to Files.com before being sent to the remote server mount. This can allow clients to upload using parallel parts to a remote server destination that does not offer parallel parts support natively.
* `with_direct_connection_info` (boolean): Include optional direct connection information for a direct Agent transfer attempt?

### Example Response

```json
[
  {
    "send": {
      "key": "example value"
    },
    "action": "multipart",
    "ask_about_overwrites": true,
    "available_parts": 1,
    "expires": "example",
    "headers": {
      "key": "example value"
    },
    "http_method": "PUT",
    "next_partsize": 1,
    "parallel_parts": true,
    "retry_parts": true,
    "parameters": {
      "key": "example value"
    },
    "part_number": 1,
    "partsize": 1,
    "path": "",
    "ref": "upload-1",
    "upload_uri": "example",
    "direct_connection_info": {
      "version": 1,
      "server_name": "example",
      "addresses": [
        "example"
      ],
      "direct_uri": "example",
      "ca_pem": "example"
    }
  }
]
```
