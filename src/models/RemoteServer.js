/* eslint-disable no-unused-vars */
import Api from '../Api'
import * as errors from '../Errors'
import {
  getType, isArray, isInt, isObject, isString,
} from '../utils'
/* eslint-enable no-unused-vars */

// The model's attributes are its only state. Once an attribute is part of that state, whether given to the
// constructor, set or returned by the server, it can also be read, but not assigned, as a property of the model. The
// property always reads the current attributes, so it agrees with the getter after a set, an update or a save. A name
// the model already uses, for one of its members or a property assigned to it, keeps that use.
const exposeAttributes = (model, names) => {
  names.forEach(name => {
    if (!(name in model)) {
      Object.defineProperty(model, name, { get: () => model.attributes[name] })
    }
  })
}

// Makes attributes, as given to the constructor or returned by the server, the model's whole state, with '?' dropped
// from their names. The state is replaced only once the new attributes are complete.
const adoptAttributes = (model, attributes = {}) => {
  const adopted = {}
  Object.entries(attributes).forEach(([key, value]) => {
    adopted[key.replace('?', '')] = value
  })

  model.attributes = adopted
  exposeAttributes(model, Object.keys(adopted))
}

// The options a model keeps when a static method returns it. A call made without a client leaves its options with the
// model, as it always has. A call made through a client leaves the copy of its options taken when it began, client and
// overrides included, so the model's own requests are made as the one that returned it was; only the call's signal is
// left out, since cancelling the call that produced a model does not cancel the model's own requests.
const retainedOptions = options => {
  if (!options?.client) {
    return options
  }

  const { signal, ...context } = options
  return context
}

/**
 * Class RemoteServer
 */
class RemoteServer {
  attributes = {}

  options = {}

  constructor(attributes = {}, options = {}) {
    adoptAttributes(this, attributes)
    this.options = { ...options }
  }

  isLoaded = () => !!this.attributes.id

  // int64 # Remote Server ID
  getId = () => this.attributes.id

  setId = value => {
    this.attributes.id = value
    exposeAttributes(this, ['id'])
  }

  // boolean # If true, this Remote Server is disabled. Updating it clears this flag, except for retired Agent v1 records, which remain disabled.
  getDisabled = () => this.attributes.disabled

  setDisabled = value => {
    this.attributes.disabled = value
    exposeAttributes(this, ['disabled'])
  }

  // string # Type of authentication method to use
  getAuthenticationMethod = () => this.attributes.authentication_method

  setAuthenticationMethod = value => {
    this.attributes.authentication_method = value
    exposeAttributes(this, ['authentication_method'])
  }

  // string # Hostname or IP address. For Agent Remote Servers, the Agent reports the hostname it connects from at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. Except for Agent Remote Servers, changing this clears any saved credentials that are not provided with the change.
  getHostname = () => this.attributes.hostname

  setHostname = value => {
    this.attributes.hostname = value
    exposeAttributes(this, ['hostname'])
  }

  // string # Initial home folder on remote server
  getRemoteHomePath = () => this.attributes.remote_home_path

  setRemoteHomePath = value => {
    this.attributes.remote_home_path = value
    exposeAttributes(this, ['remote_home_path'])
  }

  // string # Upload staging path.  Applies to SFTP only.  If a path is provided here, files will first be uploaded to this path on the remote folder and the moved into the final correct path via an SFTP move command.  This is required by some remote MFT systems to emulate atomic uploads, which are otherwise not supoprted by SFTP.
  getUploadStagingPath = () => this.attributes.upload_staging_path

  setUploadStagingPath = value => {
    this.attributes.upload_staging_path = value
    exposeAttributes(this, ['upload_staging_path'])
  }

  // boolean # Allow relative paths in SFTP. If true, paths will not be forced to be absolute, allowing operations relative to the user's home directory.
  getAllowRelativePaths = () => this.attributes.allow_relative_paths

  setAllowRelativePaths = value => {
    this.attributes.allow_relative_paths = value
    exposeAttributes(this, ['allow_relative_paths'])
  }

  // string # Internal name for your reference
  getName = () => this.attributes.name

  setName = value => {
    this.attributes.name = value
    exposeAttributes(this, ['name'])
  }

  // string # Internal description for your reference
  getDescription = () => this.attributes.description

  setDescription = value => {
    this.attributes.description = value
    exposeAttributes(this, ['description'])
  }

  // int64 # Port for remote server. For Agent Remote Servers, the Agent reports its downstream proxy port at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent.
  getPort = () => this.attributes.port

  setPort = value => {
    this.attributes.port = value
    exposeAttributes(this, ['port'])
  }

  // string # If set to always, uploads to this server will be uploaded first to Files.com before being sent to the remote server. This can improve performance in certain access patterns, such as high-latency connections.  It will cause data to be temporarily stored in Files.com. If set to auto, we will perform this optimization if we believe it to be a benefit in a given situation.
  getBufferUploads = () => this.attributes.buffer_uploads

  setBufferUploads = value => {
    this.attributes.buffer_uploads = value
    exposeAttributes(this, ['buffer_uploads'])
  }

  // int64 # Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).
  getMaxConnections = () => this.attributes.max_connections

  setMaxConnections = value => {
    this.attributes.max_connections = value
    exposeAttributes(this, ['max_connections'])
  }

  // boolean # If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a site-wide setting which will force it to true.
  getPinToSiteRegion = () => this.attributes.pin_to_site_region

  setPinToSiteRegion = value => {
    this.attributes.pin_to_site_region = value
    exposeAttributes(this, ['pin_to_site_region'])
  }

  // string # If set, all communications with this remote server are made through the provided region.
  getPinnedRegion = () => this.attributes.pinned_region

  setPinnedRegion = value => {
    this.attributes.pinned_region = value
    exposeAttributes(this, ['pinned_region'])
  }

  // int64 # ID of Remote Server Credential, if applicable. Except for Agent Remote Servers, changing where the Remote Server connects clears this unless it is provided with the change.
  getRemoteServerCredentialId = () => this.attributes.remote_server_credential_id

  setRemoteServerCredentialId = value => {
    this.attributes.remote_server_credential_id = value
    exposeAttributes(this, ['remote_server_credential_id'])
  }

  // string # S3 bucket name
  getS3Bucket = () => this.attributes.s3_bucket

  setS3Bucket = value => {
    this.attributes.s3_bucket = value
    exposeAttributes(this, ['s3_bucket'])
  }

  // string # S3 region
  getS3Region = () => this.attributes.s3_region

  setS3Region = value => {
    this.attributes.s3_region = value
    exposeAttributes(this, ['s3_region'])
  }

  // string # ARN of the AWS KMS key that encrypts files written to the bucket (SSE-KMS). Leave blank unless your bucket requires a specific key.
  getS3KmsKeyId = () => this.attributes.s3_kms_key_id

  setS3KmsKeyId = value => {
    this.attributes.s3_kms_key_id = value
    exposeAttributes(this, ['s3_kms_key_id'])
  }

  // string # AWS Access Key.
  getAwsAccessKey = () => this.attributes.aws_access_key

  setAwsAccessKey = value => {
    this.attributes.aws_access_key = value
    exposeAttributes(this, ['aws_access_key'])
  }

  // string # AWS IAM Role ARN for AssumeRole authentication.
  getS3AssumeRoleArn = () => this.attributes.s3_assume_role_arn

  setS3AssumeRoleArn = value => {
    this.attributes.s3_assume_role_arn = value
    exposeAttributes(this, ['s3_assume_role_arn'])
  }

  // int64 # Session duration in seconds for AssumeRole authentication (900-43200).
  getS3AssumeRoleDurationSeconds = () => this.attributes.s3_assume_role_duration_seconds

  setS3AssumeRoleDurationSeconds = value => {
    this.attributes.s3_assume_role_duration_seconds = value
    exposeAttributes(this, ['s3_assume_role_duration_seconds'])
  }

  // string # External ID for AssumeRole authentication.
  getS3AssumeRoleExternalId = () => this.attributes.s3_assume_role_external_id

  setS3AssumeRoleExternalId = value => {
    this.attributes.s3_assume_role_external_id = value
    exposeAttributes(this, ['s3_assume_role_external_id'])
  }

  // string # Remote server certificate
  getServerCertificate = () => this.attributes.server_certificate

  setServerCertificate = value => {
    this.attributes.server_certificate = value
    exposeAttributes(this, ['server_certificate'])
  }

  // string # Pinned SSH host key or OpenSSH host certificate for SFTP. If omitted, Files.com detects and stores a host key, preferring plain keys over certificates. With `server_certificate=require_match` (the default), the server must present the exact pinned key or certificate and prove it holds the matching private key. A pinned certificate is compared in full, so renewal can require updating `server_host_key` even when its underlying key is unchanged. Files.com does not check certificate CA signatures, principals, or validity periods. Certificate expiration alone does not end the pin. Update `server_host_key` to replace the pin.
  getServerHostKey = () => this.attributes.server_host_key

  setServerHostKey = value => {
    this.attributes.server_host_key = value
    exposeAttributes(this, ['server_host_key'])
  }

  // string # Remote server type.
  getServerType = () => this.attributes.server_type

  setServerType = value => {
    this.attributes.server_type = value
    exposeAttributes(this, ['server_type'])
  }

  // boolean # Owner's preference for administrator access to this user-owned Remote Server. Null uses the Site policy's default. Only the owner may change it when the Site policy allows user choice.
  getSiteAdminAccess = () => this.attributes.site_admin_access

  setSiteAdminAccess = value => {
    this.attributes.site_admin_access = value
    exposeAttributes(this, ['site_admin_access'])
  }

  // boolean # Whether Site and Workspace Administrators can access this Remote Server under the current Site policy.
  getEffectiveSiteAdminAccess = () => this.attributes.effective_site_admin_access

  setEffectiveSiteAdminAccess = value => {
    this.attributes.effective_site_admin_access = value
    exposeAttributes(this, ['effective_site_admin_access'])
  }

  // int64 # ID of the Integration-Centric user who owns this personal Remote Server, if any. Connections created by Site and Workspace Administrators have no owner.
  getUserId = () => this.attributes.user_id

  setUserId = value => {
    this.attributes.user_id = value
    exposeAttributes(this, ['user_id'])
  }

  // int64 # Workspace ID (0 for default workspace)
  getWorkspaceId = () => this.attributes.workspace_id

  setWorkspaceId = value => {
    this.attributes.workspace_id = value
    exposeAttributes(this, ['workspace_id'])
  }

  // string # Should we require SSL?
  getSsl = () => this.attributes.ssl

  setSsl = value => {
    this.attributes.ssl = value
    exposeAttributes(this, ['ssl'])
  }

  // string # Remote server username.
  getUsername = () => this.attributes.username

  setUsername = value => {
    this.attributes.username = value
    exposeAttributes(this, ['username'])
  }

  // string # Google Cloud Storage: Bucket Name
  getGoogleCloudStorageBucket = () => this.attributes.google_cloud_storage_bucket

  setGoogleCloudStorageBucket = value => {
    this.attributes.google_cloud_storage_bucket = value
    exposeAttributes(this, ['google_cloud_storage_bucket'])
  }

  // string # Google Cloud Storage: Authentication method. Can be json, hmac, or oauth.
  getGoogleCloudStorageAuthenticationMethod = () => this.attributes.google_cloud_storage_authentication_method

  setGoogleCloudStorageAuthenticationMethod = value => {
    this.attributes.google_cloud_storage_authentication_method = value
    exposeAttributes(this, ['google_cloud_storage_authentication_method'])
  }

  // string # Google Cloud Storage: OAuth scope. Can be https://www.googleapis.com/auth/devstorage.read_only or https://www.googleapis.com/auth/devstorage.read_write.
  getGoogleCloudStorageOauthScope = () => this.attributes.google_cloud_storage_oauth_scope

  setGoogleCloudStorageOauthScope = value => {
    this.attributes.google_cloud_storage_oauth_scope = value
    exposeAttributes(this, ['google_cloud_storage_oauth_scope'])
  }

  // string # Google Cloud Storage: Project ID
  getGoogleCloudStorageProjectId = () => this.attributes.google_cloud_storage_project_id

  setGoogleCloudStorageProjectId = value => {
    this.attributes.google_cloud_storage_project_id = value
    exposeAttributes(this, ['google_cloud_storage_project_id'])
  }

  // string # Google Cloud Storage: S3-compatible Access Key.
  getGoogleCloudStorageS3CompatibleAccessKey = () => this.attributes.google_cloud_storage_s3_compatible_access_key

  setGoogleCloudStorageS3CompatibleAccessKey = value => {
    this.attributes.google_cloud_storage_s3_compatible_access_key = value
    exposeAttributes(this, ['google_cloud_storage_s3_compatible_access_key'])
  }

  // string # Backblaze B2 Cloud Storage: S3 Endpoint
  getBackblazeB2S3Endpoint = () => this.attributes.backblaze_b2_s3_endpoint

  setBackblazeB2S3Endpoint = value => {
    this.attributes.backblaze_b2_s3_endpoint = value
    exposeAttributes(this, ['backblaze_b2_s3_endpoint'])
  }

  // string # Backblaze B2 Cloud Storage: Bucket name
  getBackblazeB2Bucket = () => this.attributes.backblaze_b2_bucket

  setBackblazeB2Bucket = value => {
    this.attributes.backblaze_b2_bucket = value
    exposeAttributes(this, ['backblaze_b2_bucket'])
  }

  // string # Wasabi: Bucket name
  getWasabiBucket = () => this.attributes.wasabi_bucket

  setWasabiBucket = value => {
    this.attributes.wasabi_bucket = value
    exposeAttributes(this, ['wasabi_bucket'])
  }

  // string # Wasabi: Region
  getWasabiRegion = () => this.attributes.wasabi_region

  setWasabiRegion = value => {
    this.attributes.wasabi_region = value
    exposeAttributes(this, ['wasabi_region'])
  }

  // string # Wasabi: Access Key.
  getWasabiAccessKey = () => this.attributes.wasabi_access_key

  setWasabiAccessKey = value => {
    this.attributes.wasabi_access_key = value
    exposeAttributes(this, ['wasabi_access_key'])
  }

  // string # Either `in_setup` or `complete`
  getAuthStatus = () => this.attributes.auth_status

  setAuthStatus = value => {
    this.attributes.auth_status = value
    exposeAttributes(this, ['auth_status'])
  }

  // string # Describes the authorized account
  getAuthAccountName = () => this.attributes.auth_account_name

  setAuthAccountName = value => {
    this.attributes.auth_account_name = value
    exposeAttributes(this, ['auth_account_name'])
  }

  // string # OneDrive: Either personal or business_other account types
  getOneDriveAccountType = () => this.attributes.one_drive_account_type

  setOneDriveAccountType = value => {
    this.attributes.one_drive_account_type = value
    exposeAttributes(this, ['one_drive_account_type'])
  }

  // string # SharePoint: Microsoft Entra tenant ID for app-only authentication.
  getSharepointTenantId = () => this.attributes.sharepoint_tenant_id

  setSharepointTenantId = value => {
    this.attributes.sharepoint_tenant_id = value
    exposeAttributes(this, ['sharepoint_tenant_id'])
  }

  // string # SharePoint: Microsoft Entra application client ID for app-only authentication.
  getSharepointClientId = () => this.attributes.sharepoint_client_id

  setSharepointClientId = value => {
    this.attributes.sharepoint_client_id = value
    exposeAttributes(this, ['sharepoint_client_id'])
  }

  // boolean # SharePoint: If true, this remote server uses Microsoft Entra app-only authentication.
  getSharepointAppAuthentication = () => this.attributes.sharepoint_app_authentication

  setSharepointAppAuthentication = value => {
    this.attributes.sharepoint_app_authentication = value
    exposeAttributes(this, ['sharepoint_app_authentication'])
  }

  // string # SharePoint: App-only credential type. Either secret or certificate.
  getSharepointAppCredentialType = () => this.attributes.sharepoint_app_credential_type

  setSharepointAppCredentialType = value => {
    this.attributes.sharepoint_app_credential_type = value
    exposeAttributes(this, ['sharepoint_app_credential_type'])
  }

  // string # SharePoint: Site URL to scope app-only authentication to a single site. Leave blank to browse all sites.
  getSharepointSiteUrl = () => this.attributes.sharepoint_site_url

  setSharepointSiteUrl = value => {
    this.attributes.sharepoint_site_url = value
    exposeAttributes(this, ['sharepoint_site_url'])
  }

  // string # Azure Blob Storage: Account name. Changing this clears any saved credentials that are not provided with the change.
  getAzureBlobStorageAccount = () => this.attributes.azure_blob_storage_account

  setAzureBlobStorageAccount = value => {
    this.attributes.azure_blob_storage_account = value
    exposeAttributes(this, ['azure_blob_storage_account'])
  }

  // string # Azure Blob Storage: Container name
  getAzureBlobStorageContainer = () => this.attributes.azure_blob_storage_container

  setAzureBlobStorageContainer = value => {
    this.attributes.azure_blob_storage_container = value
    exposeAttributes(this, ['azure_blob_storage_container'])
  }

  // boolean # Azure Blob Storage: Does the storage account has hierarchical namespace feature enabled?
  getAzureBlobStorageHierarchicalNamespace = () => this.attributes.azure_blob_storage_hierarchical_namespace

  setAzureBlobStorageHierarchicalNamespace = value => {
    this.attributes.azure_blob_storage_hierarchical_namespace = value
    exposeAttributes(this, ['azure_blob_storage_hierarchical_namespace'])
  }

  // string # Azure Blob Storage: Custom DNS suffix. Changing this clears any saved credentials that are not provided with the change.
  getAzureBlobStorageDnsSuffix = () => this.attributes.azure_blob_storage_dns_suffix

  setAzureBlobStorageDnsSuffix = value => {
    this.attributes.azure_blob_storage_dns_suffix = value
    exposeAttributes(this, ['azure_blob_storage_dns_suffix'])
  }

  // string # Azure Files: Storage Account name. Changing this clears any saved credentials that are not provided with the change.
  getAzureFilesStorageAccount = () => this.attributes.azure_files_storage_account

  setAzureFilesStorageAccount = value => {
    this.attributes.azure_files_storage_account = value
    exposeAttributes(this, ['azure_files_storage_account'])
  }

  // string # Azure Files:  Storage Share name
  getAzureFilesStorageShareName = () => this.attributes.azure_files_storage_share_name

  setAzureFilesStorageShareName = value => {
    this.attributes.azure_files_storage_share_name = value
    exposeAttributes(this, ['azure_files_storage_share_name'])
  }

  // string # Azure Files: Custom DNS suffix. Changing this clears any saved credentials that are not provided with the change.
  getAzureFilesStorageDnsSuffix = () => this.attributes.azure_files_storage_dns_suffix

  setAzureFilesStorageDnsSuffix = value => {
    this.attributes.azure_files_storage_dns_suffix = value
    exposeAttributes(this, ['azure_files_storage_dns_suffix'])
  }

  // string # S3-compatible: Bucket name
  getS3CompatibleBucket = () => this.attributes.s3_compatible_bucket

  setS3CompatibleBucket = value => {
    this.attributes.s3_compatible_bucket = value
    exposeAttributes(this, ['s3_compatible_bucket'])
  }

  // string # S3-compatible: endpoint. Changing this clears any saved credentials that are not provided with the change.
  getS3CompatibleEndpoint = () => this.attributes.s3_compatible_endpoint

  setS3CompatibleEndpoint = value => {
    this.attributes.s3_compatible_endpoint = value
    exposeAttributes(this, ['s3_compatible_endpoint'])
  }

  // string # S3-compatible: region
  getS3CompatibleRegion = () => this.attributes.s3_compatible_region

  setS3CompatibleRegion = value => {
    this.attributes.s3_compatible_region = value
    exposeAttributes(this, ['s3_compatible_region'])
  }

  // boolean # S3-compatible: If true, use virtual-hosted-style URLs instead of path-style URLs
  getS3CompatibleVirtualHostedStyle = () => this.attributes.s3_compatible_virtual_hosted_style

  setS3CompatibleVirtualHostedStyle = value => {
    this.attributes.s3_compatible_virtual_hosted_style = value
    exposeAttributes(this, ['s3_compatible_virtual_hosted_style'])
  }

  // string # S3-compatible: Access Key
  getS3CompatibleAccessKey = () => this.attributes.s3_compatible_access_key

  setS3CompatibleAccessKey = value => {
    this.attributes.s3_compatible_access_key = value
    exposeAttributes(this, ['s3_compatible_access_key'])
  }

  // boolean # `true` if remote server only accepts connections from dedicated IPs
  getEnableDedicatedIps = () => this.attributes.enable_dedicated_ips

  setEnableDedicatedIps = value => {
    this.attributes.enable_dedicated_ips = value
    exposeAttributes(this, ['enable_dedicated_ips'])
  }

  // int64 # Custom Domain ID whose dedicated IP addresses are selected when this Remote Server uses dedicated IPs. Must be available to this Remote Server's workspace. Requires enable_dedicated_ips and cannot be combined with an outbound Agent. Set to null to use the site's default dedicated IPs.
  getCustomDomainId = () => this.attributes.custom_domain_id

  setCustomDomainId = value => {
    this.attributes.custom_domain_id = value
    exposeAttributes(this, ['custom_domain_id'])
  }

  // array(string) # Current eligible public IP addresses for the selected Custom Domain. Any address in this list may originate a connection. Empty when no domain is selected or its configuration is unavailable. Only included in responses for a single Remote Server.
  getOutboundIpAddresses = () => this.attributes.outbound_ip_addresses

  setOutboundIpAddresses = value => {
    this.attributes.outbound_ip_addresses = value
    exposeAttributes(this, ['outbound_ip_addresses'])
  }

  // string # Agent file permissions: `read_only`, `write_only`, or `read_write`. Files.com writes this value as `permission_set` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the permissions in its local configuration file, controlled by the host's system administrator, and reports them at registration, replacing the stored value.
  getFilesAgentPermissionSet = () => this.attributes.files_agent_permission_set

  setFilesAgentPermissionSet = value => {
    this.attributes.files_agent_permission_set = value
    exposeAttributes(this, ['files_agent_permission_set'])
  }

  // string # Agent local root path. Files.com writes this value as `root` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the root in its local configuration file, controlled by the host's system administrator, and reports it at registration, replacing the stored value.
  getFilesAgentRoot = () => this.attributes.files_agent_root

  setFilesAgentRoot = value => {
    this.attributes.files_agent_root = value
    exposeAttributes(this, ['files_agent_root'])
  }

  // string # Files.com Agent version reported by the Agent at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not update the running Agent.
  getFilesAgentVersion = () => this.attributes.files_agent_version

  setFilesAgentVersion = value => {
    this.attributes.files_agent_version = value
    exposeAttributes(this, ['files_agent_version'])
  }

  // boolean # If true, the Files Agent is up to date.
  getFilesAgentUpToDate = () => this.attributes.files_agent_up_to_date

  setFilesAgentUpToDate = value => {
    this.attributes.files_agent_up_to_date = value
    exposeAttributes(this, ['files_agent_up_to_date'])
  }

  // string # Latest available Files Agent version
  getFilesAgentLatestVersion = () => this.attributes.files_agent_latest_version

  setFilesAgentLatestVersion = value => {
    this.attributes.files_agent_latest_version = value
    exposeAttributes(this, ['files_agent_latest_version'])
  }

  // boolean # Files Agent supports receiving push updates
  getFilesAgentSupportsPushUpdates = () => this.attributes.files_agent_supports_push_updates

  setFilesAgentSupportsPushUpdates = value => {
    this.attributes.files_agent_supports_push_updates = value
    exposeAttributes(this, ['files_agent_supports_push_updates'])
  }

  // boolean # Whether the Files Agent Proxy recently validated a direct transfer connection. `true` means a direct connection was recently validated (actual availability can vary by client network), `false` means direct transfers are enabled but not currently available, and `null` means direct transfers are disabled or unsupported. Only provided for a connected Files Agent when showing a single Remote Server.
  getDirectTransferAvailable = () => this.attributes.direct_transfer_available

  setDirectTransferAvailable = value => {
    this.attributes.direct_transfer_available = value
    exposeAttributes(this, ['direct_transfer_available'])
  }

  // int64 # Route traffic to outbound on a files-agent. Changing this clears any saved credentials that are not provided with the change. OAuth accounts must be reconnected after the change is saved.
  getOutboundAgentId = () => this.attributes.outbound_agent_id

  setOutboundAgentId = value => {
    this.attributes.outbound_agent_id = value
    exposeAttributes(this, ['outbound_agent_id'])
  }

  // string # Filebase: Bucket name
  getFilebaseBucket = () => this.attributes.filebase_bucket

  setFilebaseBucket = value => {
    this.attributes.filebase_bucket = value
    exposeAttributes(this, ['filebase_bucket'])
  }

  // string # Filebase: Access Key.
  getFilebaseAccessKey = () => this.attributes.filebase_access_key

  setFilebaseAccessKey = value => {
    this.attributes.filebase_access_key = value
    exposeAttributes(this, ['filebase_access_key'])
  }

  // string # Files.com direct link: paired API key prefix.
  getFilesApiKeyPrefix = () => this.attributes.files_api_key_prefix

  setFilesApiKeyPrefix = value => {
    this.attributes.files_api_key_prefix = value
    exposeAttributes(this, ['files_api_key_prefix'])
  }

  // string # Cloudflare: Bucket name
  getCloudflareBucket = () => this.attributes.cloudflare_bucket

  setCloudflareBucket = value => {
    this.attributes.cloudflare_bucket = value
    exposeAttributes(this, ['cloudflare_bucket'])
  }

  // string # Cloudflare: Access Key.
  getCloudflareAccessKey = () => this.attributes.cloudflare_access_key

  setCloudflareAccessKey = value => {
    this.attributes.cloudflare_access_key = value
    exposeAttributes(this, ['cloudflare_access_key'])
  }

  // string # Cloudflare: endpoint. Changing this clears any saved credentials that are not provided with the change.
  getCloudflareEndpoint = () => this.attributes.cloudflare_endpoint

  setCloudflareEndpoint = value => {
    this.attributes.cloudflare_endpoint = value
    exposeAttributes(this, ['cloudflare_endpoint'])
  }

  // boolean # Dropbox: If true, list Team folders in root?
  getDropboxTeams = () => this.attributes.dropbox_teams

  setDropboxTeams = value => {
    this.attributes.dropbox_teams = value
    exposeAttributes(this, ['dropbox_teams'])
  }

  // string # Linode: Bucket name
  getLinodeBucket = () => this.attributes.linode_bucket

  setLinodeBucket = value => {
    this.attributes.linode_bucket = value
    exposeAttributes(this, ['linode_bucket'])
  }

  // string # Linode: Access Key
  getLinodeAccessKey = () => this.attributes.linode_access_key

  setLinodeAccessKey = value => {
    this.attributes.linode_access_key = value
    exposeAttributes(this, ['linode_access_key'])
  }

  // string # Linode: region
  getLinodeRegion = () => this.attributes.linode_region

  setLinodeRegion = value => {
    this.attributes.linode_region = value
    exposeAttributes(this, ['linode_region'])
  }

  // boolean # If true, this remote server supports file versioning. This value is determined automatically by Files.com.
  getSupportsVersioning = () => this.attributes.supports_versioning

  setSupportsVersioning = value => {
    this.attributes.supports_versioning = value
    exposeAttributes(this, ['supports_versioning'])
  }

  // string # Password, if needed.
  getPassword = () => this.attributes.password

  setPassword = value => {
    this.attributes.password = value
    exposeAttributes(this, ['password'])
  }

  // string # Private key, if needed.
  getPrivateKey = () => this.attributes.private_key

  setPrivateKey = value => {
    this.attributes.private_key = value
    exposeAttributes(this, ['private_key'])
  }

  // string # Passphrase for private key if needed.
  getPrivateKeyPassphrase = () => this.attributes.private_key_passphrase

  setPrivateKeyPassphrase = value => {
    this.attributes.private_key_passphrase = value
    exposeAttributes(this, ['private_key_passphrase'])
  }

  // boolean # Reset authenticated account?
  getResetAuthentication = () => this.attributes.reset_authentication

  setResetAuthentication = value => {
    this.attributes.reset_authentication = value
    exposeAttributes(this, ['reset_authentication'])
  }

  // string # SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication.
  getSharepointClientCertificate = () => this.attributes.sharepoint_client_certificate

  setSharepointClientCertificate = value => {
    this.attributes.sharepoint_client_certificate = value
    exposeAttributes(this, ['sharepoint_client_certificate'])
  }

  // string # SharePoint: Microsoft Entra application client secret for app-only authentication.
  getSharepointClientSecret = () => this.attributes.sharepoint_client_secret

  setSharepointClientSecret = value => {
    this.attributes.sharepoint_client_secret = value
    exposeAttributes(this, ['sharepoint_client_secret'])
  }

  // string # SSL client certificate.
  getSslCertificate = () => this.attributes.ssl_certificate

  setSslCertificate = value => {
    this.attributes.ssl_certificate = value
    exposeAttributes(this, ['ssl_certificate'])
  }

  // string # AWS: secret key.
  getAwsSecretKey = () => this.attributes.aws_secret_key

  setAwsSecretKey = value => {
    this.attributes.aws_secret_key = value
    exposeAttributes(this, ['aws_secret_key'])
  }

  // string # Azure Blob Storage: Access Key
  getAzureBlobStorageAccessKey = () => this.attributes.azure_blob_storage_access_key

  setAzureBlobStorageAccessKey = value => {
    this.attributes.azure_blob_storage_access_key = value
    exposeAttributes(this, ['azure_blob_storage_access_key'])
  }

  // string # Azure Blob Storage: Shared Access Signature (SAS) token
  getAzureBlobStorageSasToken = () => this.attributes.azure_blob_storage_sas_token

  setAzureBlobStorageSasToken = value => {
    this.attributes.azure_blob_storage_sas_token = value
    exposeAttributes(this, ['azure_blob_storage_sas_token'])
  }

  // string # Azure File Storage: Access Key
  getAzureFilesStorageAccessKey = () => this.attributes.azure_files_storage_access_key

  setAzureFilesStorageAccessKey = value => {
    this.attributes.azure_files_storage_access_key = value
    exposeAttributes(this, ['azure_files_storage_access_key'])
  }

  // string # Azure File Storage: Shared Access Signature (SAS) token
  getAzureFilesStorageSasToken = () => this.attributes.azure_files_storage_sas_token

  setAzureFilesStorageSasToken = value => {
    this.attributes.azure_files_storage_sas_token = value
    exposeAttributes(this, ['azure_files_storage_sas_token'])
  }

  // string # Backblaze B2 Cloud Storage: applicationKey
  getBackblazeB2ApplicationKey = () => this.attributes.backblaze_b2_application_key

  setBackblazeB2ApplicationKey = value => {
    this.attributes.backblaze_b2_application_key = value
    exposeAttributes(this, ['backblaze_b2_application_key'])
  }

  // string # Backblaze B2 Cloud Storage: keyID
  getBackblazeB2KeyId = () => this.attributes.backblaze_b2_key_id

  setBackblazeB2KeyId = value => {
    this.attributes.backblaze_b2_key_id = value
    exposeAttributes(this, ['backblaze_b2_key_id'])
  }

  // string # Cloudflare: Secret Key
  getCloudflareSecretKey = () => this.attributes.cloudflare_secret_key

  setCloudflareSecretKey = value => {
    this.attributes.cloudflare_secret_key = value
    exposeAttributes(this, ['cloudflare_secret_key'])
  }

  // string # Filebase: Secret Key
  getFilebaseSecretKey = () => this.attributes.filebase_secret_key

  setFilebaseSecretKey = value => {
    this.attributes.filebase_secret_key = value
    exposeAttributes(this, ['filebase_secret_key'])
  }

  // string # Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey
  getGoogleCloudStorageCredentialsJson = () => this.attributes.google_cloud_storage_credentials_json

  setGoogleCloudStorageCredentialsJson = value => {
    this.attributes.google_cloud_storage_credentials_json = value
    exposeAttributes(this, ['google_cloud_storage_credentials_json'])
  }

  // string # Google Cloud Storage: S3-compatible secret key
  getGoogleCloudStorageS3CompatibleSecretKey = () => this.attributes.google_cloud_storage_s3_compatible_secret_key

  setGoogleCloudStorageS3CompatibleSecretKey = value => {
    this.attributes.google_cloud_storage_s3_compatible_secret_key = value
    exposeAttributes(this, ['google_cloud_storage_s3_compatible_secret_key'])
  }

  // string # Linode: Secret Key
  getLinodeSecretKey = () => this.attributes.linode_secret_key

  setLinodeSecretKey = value => {
    this.attributes.linode_secret_key = value
    exposeAttributes(this, ['linode_secret_key'])
  }

  // string # S3-compatible: Secret Key
  getS3CompatibleSecretKey = () => this.attributes.s3_compatible_secret_key

  setS3CompatibleSecretKey = value => {
    this.attributes.s3_compatible_secret_key = value
    exposeAttributes(this, ['s3_compatible_secret_key'])
  }

  // string # Wasabi: Secret Key
  getWasabiSecretKey = () => this.attributes.wasabi_secret_key

  setWasabiSecretKey = value => {
    this.attributes.wasabi_secret_key = value
    exposeAttributes(this, ['wasabi_secret_key'])
  }

  // string # Files.com direct link: API key used once to pair the remote server.
  getFilesApiKey = () => this.attributes.files_api_key

  setFilesApiKey = value => {
    this.attributes.files_api_key = value
    exposeAttributes(this, ['files_api_key'])
  }

  // List Files.com Agent nodes
  agentNodes = async (params = {}) => {
    if (!this.attributes.id) {
      throw new errors.EmptyPropertyError('Current object has no id')
    }

    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
    params = { ...params }
    params.id = this.attributes.id
    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    if (!params.id) {
      if (this.attributes.id) {
        params.id = this.id
      } else {
        throw new errors.MissingParameterError('Parameter missing: id')
      }
    }

    const response = await Api.sendRequest(`/remote_servers/${encodeURIComponent(params.id)}/agent_nodes`, 'GET', params, this.options)

    const AgentNode = require('./AgentNode.js').default
    return new AgentNode(response?.data, this.options)
  }

  // Push update to Files Agent
  agentPushUpdate = async (params = {}) => {
    if (!this.attributes.id) {
      throw new errors.EmptyPropertyError('Current object has no id')
    }

    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
    params = { ...params }
    params.id = this.attributes.id
    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    if (!params.id) {
      if (this.attributes.id) {
        params.id = this.id
      } else {
        throw new errors.MissingParameterError('Parameter missing: id')
      }
    }

    const response = await Api.sendRequest(`/remote_servers/${encodeURIComponent(params.id)}/agent_push_update`, 'POST', params, this.options)

    const AgentPushUpdate = require('./AgentPushUpdate.js').default
    return new AgentPushUpdate(response?.data, this.options)
  }

  // Parameters:
  //   password - string - Password, if needed.
  //   private_key - string - Private key, if needed.
  //   private_key_passphrase - string - Passphrase for private key if needed.
  //   reset_authentication - boolean - Reset authenticated account?
  //   sharepoint_client_certificate - string - SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication.
  //   sharepoint_client_secret - string - SharePoint: Microsoft Entra application client secret for app-only authentication.
  //   ssl_certificate - string - SSL client certificate.
  //   aws_secret_key - string - AWS: secret key.
  //   azure_blob_storage_access_key - string - Azure Blob Storage: Access Key
  //   azure_blob_storage_sas_token - string - Azure Blob Storage: Shared Access Signature (SAS) token
  //   azure_files_storage_access_key - string - Azure File Storage: Access Key
  //   azure_files_storage_sas_token - string - Azure File Storage: Shared Access Signature (SAS) token
  //   backblaze_b2_application_key - string - Backblaze B2 Cloud Storage: applicationKey
  //   backblaze_b2_key_id - string - Backblaze B2 Cloud Storage: keyID
  //   cloudflare_secret_key - string - Cloudflare: Secret Key
  //   filebase_secret_key - string - Filebase: Secret Key
  //   google_cloud_storage_credentials_json - string - Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey
  //   google_cloud_storage_s3_compatible_secret_key - string - Google Cloud Storage: S3-compatible secret key
  //   linode_secret_key - string - Linode: Secret Key
  //   s3_compatible_secret_key - string - S3-compatible: Secret Key
  //   wasabi_secret_key - string - Wasabi: Secret Key
  //   allow_relative_paths - boolean - Allow relative paths in SFTP. If true, paths will not be forced to be absolute, allowing operations relative to the user's home directory.
  //   aws_access_key - string - AWS Access Key.
  //   azure_blob_storage_account - string - Azure Blob Storage: Account name. Changing this clears any saved credentials that are not provided with the change.
  //   azure_blob_storage_container - string - Azure Blob Storage: Container name
  //   azure_blob_storage_dns_suffix - string - Azure Blob Storage: Custom DNS suffix. Changing this clears any saved credentials that are not provided with the change.
  //   azure_blob_storage_hierarchical_namespace - boolean - Azure Blob Storage: Does the storage account has hierarchical namespace feature enabled?
  //   azure_files_storage_account - string - Azure Files: Storage Account name. Changing this clears any saved credentials that are not provided with the change.
  //   azure_files_storage_dns_suffix - string - Azure Files: Custom DNS suffix. Changing this clears any saved credentials that are not provided with the change.
  //   azure_files_storage_share_name - string - Azure Files:  Storage Share name
  //   backblaze_b2_bucket - string - Backblaze B2 Cloud Storage: Bucket name
  //   backblaze_b2_s3_endpoint - string - Backblaze B2 Cloud Storage: S3 Endpoint
  //   buffer_uploads - string - If set to always, uploads to this server will be uploaded first to Files.com before being sent to the remote server. This can improve performance in certain access patterns, such as high-latency connections.  It will cause data to be temporarily stored in Files.com. If set to auto, we will perform this optimization if we believe it to be a benefit in a given situation.
  //   cloudflare_access_key - string - Cloudflare: Access Key.
  //   cloudflare_bucket - string - Cloudflare: Bucket name
  //   cloudflare_endpoint - string - Cloudflare: endpoint. Changing this clears any saved credentials that are not provided with the change.
  //   description - string - Internal description for your reference
  //   dropbox_teams - boolean - Dropbox: If true, list Team folders in root?
  //   enable_dedicated_ips - boolean - `true` if remote server only accepts connections from dedicated IPs
  //   filebase_access_key - string - Filebase: Access Key.
  //   filebase_bucket - string - Filebase: Bucket name
  //   files_api_key - string - Files.com direct link: API key used once to pair the remote server.
  //   files_agent_permission_set - string - Agent file permissions: `read_only`, `write_only`, or `read_write`. Files.com writes this value as `permission_set` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the permissions in its local configuration file, controlled by the host's system administrator, and reports them at registration, replacing the stored value.
  //   files_agent_root - string - Agent local root path. Files.com writes this value as `root` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the root in its local configuration file, controlled by the host's system administrator, and reports it at registration, replacing the stored value.
  //   files_agent_version - string - Files.com Agent version reported by the Agent at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not update the running Agent.
  //   outbound_agent_id - int64 - Route traffic to outbound on a files-agent. Changing this clears any saved credentials that are not provided with the change. OAuth accounts must be reconnected after the change is saved.
  //   custom_domain_id - int64 - Custom Domain ID whose dedicated IP addresses are selected when this Remote Server uses dedicated IPs. Must be available to this Remote Server's workspace. Requires enable_dedicated_ips and cannot be combined with an outbound Agent. Set to null to use the site's default dedicated IPs.
  //   google_cloud_storage_authentication_method - string - Google Cloud Storage: Authentication method. Can be json, hmac, or oauth.
  //   google_cloud_storage_bucket - string - Google Cloud Storage: Bucket Name
  //   google_cloud_storage_oauth_scope - string - Google Cloud Storage: OAuth scope. Can be https://www.googleapis.com/auth/devstorage.read_only or https://www.googleapis.com/auth/devstorage.read_write.
  //   google_cloud_storage_project_id - string - Google Cloud Storage: Project ID
  //   google_cloud_storage_s3_compatible_access_key - string - Google Cloud Storage: S3-compatible Access Key.
  //   hostname - string - Hostname or IP address. For Agent Remote Servers, the Agent reports the hostname it connects from at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. Except for Agent Remote Servers, changing this clears any saved credentials that are not provided with the change.
  //   linode_access_key - string - Linode: Access Key
  //   linode_bucket - string - Linode: Bucket name
  //   linode_region - string - Linode: region
  //   max_connections - int64 - Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).
  //   name - string - Internal name for your reference
  //   one_drive_account_type - string - OneDrive: Either personal or business_other account types
  //   pin_to_site_region - boolean - If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a site-wide setting which will force it to true.
  //   port - int64 - Port for remote server. For Agent Remote Servers, the Agent reports its downstream proxy port at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent.
  //   upload_staging_path - string - Upload staging path.  Applies to SFTP only.  If a path is provided here, files will first be uploaded to this path on the remote folder and the moved into the final correct path via an SFTP move command.  This is required by some remote MFT systems to emulate atomic uploads, which are otherwise not supoprted by SFTP.
  //   remote_server_credential_id - int64 - ID of Remote Server Credential, if applicable. Except for Agent Remote Servers, changing where the Remote Server connects clears this unless it is provided with the change.
  //   s3_assume_role_arn - string - AWS IAM Role ARN for AssumeRole authentication.
  //   s3_assume_role_duration_seconds - int64 - Session duration in seconds for AssumeRole authentication (900-43200).
  //   s3_bucket - string - S3 bucket name
  //   s3_compatible_access_key - string - S3-compatible: Access Key
  //   s3_compatible_bucket - string - S3-compatible: Bucket name
  //   s3_compatible_endpoint - string - S3-compatible: endpoint. Changing this clears any saved credentials that are not provided with the change.
  //   s3_compatible_region - string - S3-compatible: region
  //   s3_compatible_virtual_hosted_style - boolean - S3-compatible: If true, use virtual-hosted-style URLs instead of path-style URLs
  //   s3_kms_key_id - string - ARN of the AWS KMS key that encrypts files written to the bucket (SSE-KMS). Leave blank unless your bucket requires a specific key.
  //   s3_region - string - S3 region
  //   server_certificate - string - Remote server certificate
  //   server_host_key - string - Pinned SSH host key or OpenSSH host certificate for SFTP. If omitted, Files.com detects and stores a host key, preferring plain keys over certificates. With `server_certificate=require_match` (the default), the server must present the exact pinned key or certificate and prove it holds the matching private key. A pinned certificate is compared in full, so renewal can require updating `server_host_key` even when its underlying key is unchanged. Files.com does not check certificate CA signatures, principals, or validity periods. Certificate expiration alone does not end the pin. Update `server_host_key` to replace the pin.
  //   server_type - string - Remote server type.
  //   site_admin_access - boolean - Owner's preference for administrator access to this user-owned Remote Server. Null uses the Site policy's default. Only the owner may change it when the Site policy allows user choice.
  //   sharepoint_client_id - string - SharePoint: Microsoft Entra application client ID for app-only authentication.
  //   sharepoint_site_url - string - SharePoint: Site URL to scope app-only authentication to a single site. Leave blank to browse all sites.
  //   sharepoint_tenant_id - string - SharePoint: Microsoft Entra tenant ID for app-only authentication.
  //   ssl - string - Should we require SSL?
  //   username - string - Remote server username.
  //   wasabi_access_key - string - Wasabi: Access Key.
  //   wasabi_bucket - string - Wasabi: Bucket name
  //   wasabi_region - string - Wasabi: Region
  update = async (params = {}) => {
    if (!this.attributes.id) {
      throw new errors.EmptyPropertyError('Current object has no id')
    }

    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
    params = { ...params }
    params.id = this.attributes.id
    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    if (params.password !== undefined && params.password !== null && !isString(params.password)) {
      throw new errors.InvalidParameterError(`Bad parameter: password must be of type String, received ${getType(params.password)}`)
    }

    if (params.private_key !== undefined && params.private_key !== null && !isString(params.private_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: private_key must be of type String, received ${getType(params.private_key)}`)
    }

    if (params.private_key_passphrase !== undefined && params.private_key_passphrase !== null && !isString(params.private_key_passphrase)) {
      throw new errors.InvalidParameterError(`Bad parameter: private_key_passphrase must be of type String, received ${getType(params.private_key_passphrase)}`)
    }

    if (isArray(params.reset_authentication) || isObject(params.reset_authentication)) {
      throw new errors.InvalidParameterError(`Bad parameter: reset_authentication must be of type Boolean, received ${getType(params.reset_authentication)}`)
    }

    if (params.sharepoint_client_certificate !== undefined && params.sharepoint_client_certificate !== null && !isString(params.sharepoint_client_certificate)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_client_certificate must be of type String, received ${getType(params.sharepoint_client_certificate)}`)
    }

    if (params.sharepoint_client_secret !== undefined && params.sharepoint_client_secret !== null && !isString(params.sharepoint_client_secret)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_client_secret must be of type String, received ${getType(params.sharepoint_client_secret)}`)
    }

    if (params.ssl_certificate !== undefined && params.ssl_certificate !== null && !isString(params.ssl_certificate)) {
      throw new errors.InvalidParameterError(`Bad parameter: ssl_certificate must be of type String, received ${getType(params.ssl_certificate)}`)
    }

    if (params.aws_secret_key !== undefined && params.aws_secret_key !== null && !isString(params.aws_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: aws_secret_key must be of type String, received ${getType(params.aws_secret_key)}`)
    }

    if (params.azure_blob_storage_access_key !== undefined && params.azure_blob_storage_access_key !== null && !isString(params.azure_blob_storage_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_access_key must be of type String, received ${getType(params.azure_blob_storage_access_key)}`)
    }

    if (params.azure_blob_storage_sas_token !== undefined && params.azure_blob_storage_sas_token !== null && !isString(params.azure_blob_storage_sas_token)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_sas_token must be of type String, received ${getType(params.azure_blob_storage_sas_token)}`)
    }

    if (params.azure_files_storage_access_key !== undefined && params.azure_files_storage_access_key !== null && !isString(params.azure_files_storage_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_access_key must be of type String, received ${getType(params.azure_files_storage_access_key)}`)
    }

    if (params.azure_files_storage_sas_token !== undefined && params.azure_files_storage_sas_token !== null && !isString(params.azure_files_storage_sas_token)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_sas_token must be of type String, received ${getType(params.azure_files_storage_sas_token)}`)
    }

    if (params.backblaze_b2_application_key !== undefined && params.backblaze_b2_application_key !== null && !isString(params.backblaze_b2_application_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_application_key must be of type String, received ${getType(params.backblaze_b2_application_key)}`)
    }

    if (params.backblaze_b2_key_id !== undefined && params.backblaze_b2_key_id !== null && !isString(params.backblaze_b2_key_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_key_id must be of type String, received ${getType(params.backblaze_b2_key_id)}`)
    }

    if (params.cloudflare_secret_key !== undefined && params.cloudflare_secret_key !== null && !isString(params.cloudflare_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_secret_key must be of type String, received ${getType(params.cloudflare_secret_key)}`)
    }

    if (params.filebase_secret_key !== undefined && params.filebase_secret_key !== null && !isString(params.filebase_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: filebase_secret_key must be of type String, received ${getType(params.filebase_secret_key)}`)
    }

    if (params.google_cloud_storage_credentials_json !== undefined && params.google_cloud_storage_credentials_json !== null && !isString(params.google_cloud_storage_credentials_json)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_credentials_json must be of type String, received ${getType(params.google_cloud_storage_credentials_json)}`)
    }

    if (params.google_cloud_storage_s3_compatible_secret_key !== undefined && params.google_cloud_storage_s3_compatible_secret_key !== null && !isString(params.google_cloud_storage_s3_compatible_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_s3_compatible_secret_key must be of type String, received ${getType(params.google_cloud_storage_s3_compatible_secret_key)}`)
    }

    if (params.linode_secret_key !== undefined && params.linode_secret_key !== null && !isString(params.linode_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_secret_key must be of type String, received ${getType(params.linode_secret_key)}`)
    }

    if (params.s3_compatible_secret_key !== undefined && params.s3_compatible_secret_key !== null && !isString(params.s3_compatible_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_secret_key must be of type String, received ${getType(params.s3_compatible_secret_key)}`)
    }

    if (params.wasabi_secret_key !== undefined && params.wasabi_secret_key !== null && !isString(params.wasabi_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_secret_key must be of type String, received ${getType(params.wasabi_secret_key)}`)
    }

    if (isArray(params.allow_relative_paths) || isObject(params.allow_relative_paths)) {
      throw new errors.InvalidParameterError(`Bad parameter: allow_relative_paths must be of type Boolean, received ${getType(params.allow_relative_paths)}`)
    }

    if (params.aws_access_key !== undefined && params.aws_access_key !== null && !isString(params.aws_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: aws_access_key must be of type String, received ${getType(params.aws_access_key)}`)
    }

    if (params.azure_blob_storage_account !== undefined && params.azure_blob_storage_account !== null && !isString(params.azure_blob_storage_account)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_account must be of type String, received ${getType(params.azure_blob_storage_account)}`)
    }

    if (params.azure_blob_storage_container !== undefined && params.azure_blob_storage_container !== null && !isString(params.azure_blob_storage_container)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_container must be of type String, received ${getType(params.azure_blob_storage_container)}`)
    }

    if (params.azure_blob_storage_dns_suffix !== undefined && params.azure_blob_storage_dns_suffix !== null && !isString(params.azure_blob_storage_dns_suffix)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_dns_suffix must be of type String, received ${getType(params.azure_blob_storage_dns_suffix)}`)
    }

    if (isArray(params.azure_blob_storage_hierarchical_namespace) || isObject(params.azure_blob_storage_hierarchical_namespace)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_hierarchical_namespace must be of type Boolean, received ${getType(params.azure_blob_storage_hierarchical_namespace)}`)
    }

    if (params.azure_files_storage_account !== undefined && params.azure_files_storage_account !== null && !isString(params.azure_files_storage_account)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_account must be of type String, received ${getType(params.azure_files_storage_account)}`)
    }

    if (params.azure_files_storage_dns_suffix !== undefined && params.azure_files_storage_dns_suffix !== null && !isString(params.azure_files_storage_dns_suffix)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_dns_suffix must be of type String, received ${getType(params.azure_files_storage_dns_suffix)}`)
    }

    if (params.azure_files_storage_share_name !== undefined && params.azure_files_storage_share_name !== null && !isString(params.azure_files_storage_share_name)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_share_name must be of type String, received ${getType(params.azure_files_storage_share_name)}`)
    }

    if (params.backblaze_b2_bucket !== undefined && params.backblaze_b2_bucket !== null && !isString(params.backblaze_b2_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_bucket must be of type String, received ${getType(params.backblaze_b2_bucket)}`)
    }

    if (params.backblaze_b2_s3_endpoint !== undefined && params.backblaze_b2_s3_endpoint !== null && !isString(params.backblaze_b2_s3_endpoint)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_s3_endpoint must be of type String, received ${getType(params.backblaze_b2_s3_endpoint)}`)
    }

    if (params.buffer_uploads !== undefined && params.buffer_uploads !== null && !isString(params.buffer_uploads)) {
      throw new errors.InvalidParameterError(`Bad parameter: buffer_uploads must be of type String, received ${getType(params.buffer_uploads)}`)
    }

    if (params.cloudflare_access_key !== undefined && params.cloudflare_access_key !== null && !isString(params.cloudflare_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_access_key must be of type String, received ${getType(params.cloudflare_access_key)}`)
    }

    if (params.cloudflare_bucket !== undefined && params.cloudflare_bucket !== null && !isString(params.cloudflare_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_bucket must be of type String, received ${getType(params.cloudflare_bucket)}`)
    }

    if (params.cloudflare_endpoint !== undefined && params.cloudflare_endpoint !== null && !isString(params.cloudflare_endpoint)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_endpoint must be of type String, received ${getType(params.cloudflare_endpoint)}`)
    }

    if (params.description !== undefined && params.description !== null && !isString(params.description)) {
      throw new errors.InvalidParameterError(`Bad parameter: description must be of type String, received ${getType(params.description)}`)
    }

    if (isArray(params.dropbox_teams) || isObject(params.dropbox_teams)) {
      throw new errors.InvalidParameterError(`Bad parameter: dropbox_teams must be of type Boolean, received ${getType(params.dropbox_teams)}`)
    }

    if (isArray(params.enable_dedicated_ips) || isObject(params.enable_dedicated_ips)) {
      throw new errors.InvalidParameterError(`Bad parameter: enable_dedicated_ips must be of type Boolean, received ${getType(params.enable_dedicated_ips)}`)
    }

    if (params.filebase_access_key !== undefined && params.filebase_access_key !== null && !isString(params.filebase_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: filebase_access_key must be of type String, received ${getType(params.filebase_access_key)}`)
    }

    if (params.filebase_bucket !== undefined && params.filebase_bucket !== null && !isString(params.filebase_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: filebase_bucket must be of type String, received ${getType(params.filebase_bucket)}`)
    }

    if (params.files_api_key !== undefined && params.files_api_key !== null && !isString(params.files_api_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_api_key must be of type String, received ${getType(params.files_api_key)}`)
    }

    if (params.files_agent_permission_set !== undefined && params.files_agent_permission_set !== null && !isString(params.files_agent_permission_set)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_agent_permission_set must be of type String, received ${getType(params.files_agent_permission_set)}`)
    }

    if (params.files_agent_root !== undefined && params.files_agent_root !== null && !isString(params.files_agent_root)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_agent_root must be of type String, received ${getType(params.files_agent_root)}`)
    }

    if (params.files_agent_version !== undefined && params.files_agent_version !== null && !isString(params.files_agent_version)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_agent_version must be of type String, received ${getType(params.files_agent_version)}`)
    }

    if (params.outbound_agent_id !== undefined && params.outbound_agent_id !== null && !isInt(params.outbound_agent_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: outbound_agent_id must be of type Int, received ${getType(params.outbound_agent_id)}`)
    }

    if (params.custom_domain_id !== undefined && params.custom_domain_id !== null && !isInt(params.custom_domain_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: custom_domain_id must be of type Int, received ${getType(params.custom_domain_id)}`)
    }

    if (params.google_cloud_storage_authentication_method !== undefined && params.google_cloud_storage_authentication_method !== null && !isString(params.google_cloud_storage_authentication_method)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_authentication_method must be of type String, received ${getType(params.google_cloud_storage_authentication_method)}`)
    }

    if (params.google_cloud_storage_bucket !== undefined && params.google_cloud_storage_bucket !== null && !isString(params.google_cloud_storage_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_bucket must be of type String, received ${getType(params.google_cloud_storage_bucket)}`)
    }

    if (params.google_cloud_storage_oauth_scope !== undefined && params.google_cloud_storage_oauth_scope !== null && !isString(params.google_cloud_storage_oauth_scope)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_oauth_scope must be of type String, received ${getType(params.google_cloud_storage_oauth_scope)}`)
    }

    if (params.google_cloud_storage_project_id !== undefined && params.google_cloud_storage_project_id !== null && !isString(params.google_cloud_storage_project_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_project_id must be of type String, received ${getType(params.google_cloud_storage_project_id)}`)
    }

    if (params.google_cloud_storage_s3_compatible_access_key !== undefined && params.google_cloud_storage_s3_compatible_access_key !== null && !isString(params.google_cloud_storage_s3_compatible_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_s3_compatible_access_key must be of type String, received ${getType(params.google_cloud_storage_s3_compatible_access_key)}`)
    }

    if (params.hostname !== undefined && params.hostname !== null && !isString(params.hostname)) {
      throw new errors.InvalidParameterError(`Bad parameter: hostname must be of type String, received ${getType(params.hostname)}`)
    }

    if (params.linode_access_key !== undefined && params.linode_access_key !== null && !isString(params.linode_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_access_key must be of type String, received ${getType(params.linode_access_key)}`)
    }

    if (params.linode_bucket !== undefined && params.linode_bucket !== null && !isString(params.linode_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_bucket must be of type String, received ${getType(params.linode_bucket)}`)
    }

    if (params.linode_region !== undefined && params.linode_region !== null && !isString(params.linode_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_region must be of type String, received ${getType(params.linode_region)}`)
    }

    if (params.max_connections !== undefined && params.max_connections !== null && !isInt(params.max_connections)) {
      throw new errors.InvalidParameterError(`Bad parameter: max_connections must be of type Int, received ${getType(params.max_connections)}`)
    }

    if (params.name !== undefined && params.name !== null && !isString(params.name)) {
      throw new errors.InvalidParameterError(`Bad parameter: name must be of type String, received ${getType(params.name)}`)
    }

    if (params.one_drive_account_type !== undefined && params.one_drive_account_type !== null && !isString(params.one_drive_account_type)) {
      throw new errors.InvalidParameterError(`Bad parameter: one_drive_account_type must be of type String, received ${getType(params.one_drive_account_type)}`)
    }

    if (isArray(params.pin_to_site_region) || isObject(params.pin_to_site_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: pin_to_site_region must be of type Boolean, received ${getType(params.pin_to_site_region)}`)
    }

    if (params.port !== undefined && params.port !== null && !isInt(params.port)) {
      throw new errors.InvalidParameterError(`Bad parameter: port must be of type Int, received ${getType(params.port)}`)
    }

    if (params.upload_staging_path !== undefined && params.upload_staging_path !== null && !isString(params.upload_staging_path)) {
      throw new errors.InvalidParameterError(`Bad parameter: upload_staging_path must be of type String, received ${getType(params.upload_staging_path)}`)
    }

    if (params.remote_server_credential_id !== undefined && params.remote_server_credential_id !== null && !isInt(params.remote_server_credential_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: remote_server_credential_id must be of type Int, received ${getType(params.remote_server_credential_id)}`)
    }

    if (params.s3_assume_role_arn !== undefined && params.s3_assume_role_arn !== null && !isString(params.s3_assume_role_arn)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_assume_role_arn must be of type String, received ${getType(params.s3_assume_role_arn)}`)
    }

    if (params.s3_assume_role_duration_seconds !== undefined && params.s3_assume_role_duration_seconds !== null && !isInt(params.s3_assume_role_duration_seconds)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_assume_role_duration_seconds must be of type Int, received ${getType(params.s3_assume_role_duration_seconds)}`)
    }

    if (params.s3_bucket !== undefined && params.s3_bucket !== null && !isString(params.s3_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_bucket must be of type String, received ${getType(params.s3_bucket)}`)
    }

    if (params.s3_compatible_access_key !== undefined && params.s3_compatible_access_key !== null && !isString(params.s3_compatible_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_access_key must be of type String, received ${getType(params.s3_compatible_access_key)}`)
    }

    if (params.s3_compatible_bucket !== undefined && params.s3_compatible_bucket !== null && !isString(params.s3_compatible_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_bucket must be of type String, received ${getType(params.s3_compatible_bucket)}`)
    }

    if (params.s3_compatible_endpoint !== undefined && params.s3_compatible_endpoint !== null && !isString(params.s3_compatible_endpoint)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_endpoint must be of type String, received ${getType(params.s3_compatible_endpoint)}`)
    }

    if (params.s3_compatible_region !== undefined && params.s3_compatible_region !== null && !isString(params.s3_compatible_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_region must be of type String, received ${getType(params.s3_compatible_region)}`)
    }

    if (isArray(params.s3_compatible_virtual_hosted_style) || isObject(params.s3_compatible_virtual_hosted_style)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_virtual_hosted_style must be of type Boolean, received ${getType(params.s3_compatible_virtual_hosted_style)}`)
    }

    if (params.s3_kms_key_id !== undefined && params.s3_kms_key_id !== null && !isString(params.s3_kms_key_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_kms_key_id must be of type String, received ${getType(params.s3_kms_key_id)}`)
    }

    if (params.s3_region !== undefined && params.s3_region !== null && !isString(params.s3_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_region must be of type String, received ${getType(params.s3_region)}`)
    }

    if (params.server_certificate !== undefined && params.server_certificate !== null && !isString(params.server_certificate)) {
      throw new errors.InvalidParameterError(`Bad parameter: server_certificate must be of type String, received ${getType(params.server_certificate)}`)
    }

    if (params.server_host_key !== undefined && params.server_host_key !== null && !isString(params.server_host_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: server_host_key must be of type String, received ${getType(params.server_host_key)}`)
    }

    if (params.server_type !== undefined && params.server_type !== null && !isString(params.server_type)) {
      throw new errors.InvalidParameterError(`Bad parameter: server_type must be of type String, received ${getType(params.server_type)}`)
    }

    if (isArray(params.site_admin_access) || isObject(params.site_admin_access)) {
      throw new errors.InvalidParameterError(`Bad parameter: site_admin_access must be of type Boolean, received ${getType(params.site_admin_access)}`)
    }

    if (params.sharepoint_client_id !== undefined && params.sharepoint_client_id !== null && !isString(params.sharepoint_client_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_client_id must be of type String, received ${getType(params.sharepoint_client_id)}`)
    }

    if (params.sharepoint_site_url !== undefined && params.sharepoint_site_url !== null && !isString(params.sharepoint_site_url)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_site_url must be of type String, received ${getType(params.sharepoint_site_url)}`)
    }

    if (params.sharepoint_tenant_id !== undefined && params.sharepoint_tenant_id !== null && !isString(params.sharepoint_tenant_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_tenant_id must be of type String, received ${getType(params.sharepoint_tenant_id)}`)
    }

    if (params.ssl !== undefined && params.ssl !== null && !isString(params.ssl)) {
      throw new errors.InvalidParameterError(`Bad parameter: ssl must be of type String, received ${getType(params.ssl)}`)
    }

    if (params.username !== undefined && params.username !== null && !isString(params.username)) {
      throw new errors.InvalidParameterError(`Bad parameter: username must be of type String, received ${getType(params.username)}`)
    }

    if (params.wasabi_access_key !== undefined && params.wasabi_access_key !== null && !isString(params.wasabi_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_access_key must be of type String, received ${getType(params.wasabi_access_key)}`)
    }

    if (params.wasabi_bucket !== undefined && params.wasabi_bucket !== null && !isString(params.wasabi_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_bucket must be of type String, received ${getType(params.wasabi_bucket)}`)
    }

    if (params.wasabi_region !== undefined && params.wasabi_region !== null && !isString(params.wasabi_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_region must be of type String, received ${getType(params.wasabi_region)}`)
    }

    if (!params.id) {
      if (this.attributes.id) {
        params.id = this.id
      } else {
        throw new errors.MissingParameterError('Parameter missing: id')
      }
    }

    const response = await Api.sendRequest(`/remote_servers/${encodeURIComponent(params.id)}`, 'PATCH', params, this.options)

    adoptAttributes(this, response?.data)
    return this
  }

  delete = async (params = {}) => {
    if (!this.attributes.id) {
      throw new errors.EmptyPropertyError('Current object has no id')
    }

    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
    params = { ...params }
    params.id = this.attributes.id
    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    if (!params.id) {
      if (this.attributes.id) {
        params.id = this.id
      } else {
        throw new errors.MissingParameterError('Parameter missing: id')
      }
    }

    await Api.sendRequest(`/remote_servers/${encodeURIComponent(params.id)}`, 'DELETE', params, this.options)
  }

  destroy = (params = {}) =>
    this.delete(params)

  save = async () => {
    if (this.attributes.id) {
      await this.update(this.attributes)
      return true
    }

    const newObject = await RemoteServer.create(this.attributes, this.options)
    adoptAttributes(this, newObject.attributes)
    return true
  }

  // Parameters:
  //   user_id - int64 - User ID.  Provide a value of `0` to operate the current session's user.
  //   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
  //   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
  //   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name`, `server_type`, `backblaze_b2_bucket`, `google_cloud_storage_bucket`, `wasabi_bucket`, `s3_bucket`, `azure_blob_storage_container`, `azure_files_storage_share_name`, `s3_compatible_bucket`, `filebase_bucket`, `cloudflare_bucket` or `linode_bucket`.
  //   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `name`, `server_type`, `workspace_id`, `backblaze_b2_bucket`, `google_cloud_storage_bucket`, `wasabi_bucket`, `s3_bucket`, `azure_blob_storage_container`, `azure_files_storage_share_name`, `s3_compatible_bucket`, `filebase_bucket`, `cloudflare_bucket` or `linode_bucket`. Valid field combinations are `[ server_type, name ]`, `[ workspace_id, name ]`, `[ backblaze_b2_bucket, name ]`, `[ google_cloud_storage_bucket, name ]`, `[ wasabi_bucket, name ]`, `[ s3_bucket, name ]`, `[ azure_blob_storage_container, name ]`, `[ azure_files_storage_share_name, name ]`, `[ s3_compatible_bucket, name ]`, `[ filebase_bucket, name ]`, `[ cloudflare_bucket, name ]`, `[ linode_bucket, name ]`, `[ workspace_id, server_type ]` or `[ workspace_id, server_type, name ]`.
  //   filter_prefix - object - If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`, `backblaze_b2_bucket`, `google_cloud_storage_bucket`, `wasabi_bucket`, `s3_bucket`, `azure_blob_storage_container`, `azure_files_storage_share_name`, `s3_compatible_bucket`, `filebase_bucket`, `cloudflare_bucket` or `linode_bucket`. Valid field combinations are `[ backblaze_b2_bucket, name ]`, `[ google_cloud_storage_bucket, name ]`, `[ wasabi_bucket, name ]`, `[ s3_bucket, name ]`, `[ azure_blob_storage_container, name ]`, `[ azure_files_storage_share_name, name ]`, `[ s3_compatible_bucket, name ]`, `[ filebase_bucket, name ]`, `[ cloudflare_bucket, name ]` or `[ linode_bucket, name ]`.
  static list = async (params = {}, options = {}) => {
    if (params.user_id !== undefined && params.user_id !== null && !isInt(params.user_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: user_id must be of type Int, received ${getType(params.user_id)}`)
    }

    if (params.cursor !== undefined && params.cursor !== null && !isString(params.cursor)) {
      throw new errors.InvalidParameterError(`Bad parameter: cursor must be of type String, received ${getType(params.cursor)}`)
    }

    if (params.per_page !== undefined && params.per_page !== null && !isInt(params.per_page)) {
      throw new errors.InvalidParameterError(`Bad parameter: per_page must be of type Int, received ${getType(params.per_page)}`)
    }

    const response = await Api.sendRequest('/remote_servers', 'GET', params, options)

    return response?.data?.map(obj => new RemoteServer(obj, retainedOptions(options))) || []
  }

  static all = (params = {}, options = {}) =>
    RemoteServer.list(params, options)

  // The items list() lists, one at a time: an async iterator that requests each page
  // through list() only once the items before it have been taken (see Api._iterate).
  static listIterator = (params = {}, options = {}) =>
    Api._iterate(params, options, (pageParams, pageOptions) =>
      RemoteServer.list(pageParams, pageOptions))

  // Parameters:
  //   id (required) - int64 - Remote Server ID.
  static find = async (id, params = {}, options = {}) => {
    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params stay as they were.
    params = { ...params }
    params.id = id

    if (!params.id) {
      throw new errors.MissingParameterError('Parameter missing: id')
    }

    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    const response = await Api.sendRequest(`/remote_servers/${encodeURIComponent(params.id)}`, 'GET', params, options)

    return new RemoteServer(response?.data, retainedOptions(options))
  }

  static get = (id, params = {}, options = {}) =>
    RemoteServer.find(id, params, options)

  // Parameters:
  //   id (required) - int64 - Remote Server ID.
  static findConfigurationFile = async (id, params = {}, options = {}) => {
    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params stay as they were.
    params = { ...params }
    params.id = id

    if (!params.id) {
      throw new errors.MissingParameterError('Parameter missing: id')
    }

    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    const response = await Api.sendRequest(`/remote_servers/${encodeURIComponent(params.id)}/configuration_file`, 'GET', params, options)

    const RemoteServerConfigurationFile = require('./RemoteServerConfigurationFile.js').default
    return new RemoteServerConfigurationFile(response?.data, retainedOptions(options))
  }

  // Parameters:
  //   user_id - int64 - User ID.  Provide a value of `0` to operate the current session's user.
  //   password - string - Password, if needed.
  //   private_key - string - Private key, if needed.
  //   private_key_passphrase - string - Passphrase for private key if needed.
  //   reset_authentication - boolean - Reset authenticated account?
  //   sharepoint_client_certificate - string - SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication.
  //   sharepoint_client_secret - string - SharePoint: Microsoft Entra application client secret for app-only authentication.
  //   ssl_certificate - string - SSL client certificate.
  //   aws_secret_key - string - AWS: secret key.
  //   azure_blob_storage_access_key - string - Azure Blob Storage: Access Key
  //   azure_blob_storage_sas_token - string - Azure Blob Storage: Shared Access Signature (SAS) token
  //   azure_files_storage_access_key - string - Azure File Storage: Access Key
  //   azure_files_storage_sas_token - string - Azure File Storage: Shared Access Signature (SAS) token
  //   backblaze_b2_application_key - string - Backblaze B2 Cloud Storage: applicationKey
  //   backblaze_b2_key_id - string - Backblaze B2 Cloud Storage: keyID
  //   cloudflare_secret_key - string - Cloudflare: Secret Key
  //   filebase_secret_key - string - Filebase: Secret Key
  //   google_cloud_storage_credentials_json - string - Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey
  //   google_cloud_storage_s3_compatible_secret_key - string - Google Cloud Storage: S3-compatible secret key
  //   linode_secret_key - string - Linode: Secret Key
  //   s3_compatible_secret_key - string - S3-compatible: Secret Key
  //   wasabi_secret_key - string - Wasabi: Secret Key
  //   allow_relative_paths - boolean - Allow relative paths in SFTP. If true, paths will not be forced to be absolute, allowing operations relative to the user's home directory.
  //   aws_access_key - string - AWS Access Key.
  //   azure_blob_storage_account - string - Azure Blob Storage: Account name. Changing this clears any saved credentials that are not provided with the change.
  //   azure_blob_storage_container - string - Azure Blob Storage: Container name
  //   azure_blob_storage_dns_suffix - string - Azure Blob Storage: Custom DNS suffix. Changing this clears any saved credentials that are not provided with the change.
  //   azure_blob_storage_hierarchical_namespace - boolean - Azure Blob Storage: Does the storage account has hierarchical namespace feature enabled?
  //   azure_files_storage_account - string - Azure Files: Storage Account name. Changing this clears any saved credentials that are not provided with the change.
  //   azure_files_storage_dns_suffix - string - Azure Files: Custom DNS suffix. Changing this clears any saved credentials that are not provided with the change.
  //   azure_files_storage_share_name - string - Azure Files:  Storage Share name
  //   backblaze_b2_bucket - string - Backblaze B2 Cloud Storage: Bucket name
  //   backblaze_b2_s3_endpoint - string - Backblaze B2 Cloud Storage: S3 Endpoint
  //   buffer_uploads - string - If set to always, uploads to this server will be uploaded first to Files.com before being sent to the remote server. This can improve performance in certain access patterns, such as high-latency connections.  It will cause data to be temporarily stored in Files.com. If set to auto, we will perform this optimization if we believe it to be a benefit in a given situation.
  //   cloudflare_access_key - string - Cloudflare: Access Key.
  //   cloudflare_bucket - string - Cloudflare: Bucket name
  //   cloudflare_endpoint - string - Cloudflare: endpoint. Changing this clears any saved credentials that are not provided with the change.
  //   description - string - Internal description for your reference
  //   dropbox_teams - boolean - Dropbox: If true, list Team folders in root?
  //   enable_dedicated_ips - boolean - `true` if remote server only accepts connections from dedicated IPs
  //   filebase_access_key - string - Filebase: Access Key.
  //   filebase_bucket - string - Filebase: Bucket name
  //   files_api_key - string - Files.com direct link: API key used once to pair the remote server.
  //   files_agent_permission_set - string - Agent file permissions: `read_only`, `write_only`, or `read_write`. Files.com writes this value as `permission_set` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the permissions in its local configuration file, controlled by the host's system administrator, and reports them at registration, replacing the stored value.
  //   files_agent_root - string - Agent local root path. Files.com writes this value as `root` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the root in its local configuration file, controlled by the host's system administrator, and reports it at registration, replacing the stored value.
  //   files_agent_version - string - Files.com Agent version reported by the Agent at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not update the running Agent.
  //   outbound_agent_id - int64 - Route traffic to outbound on a files-agent. Changing this clears any saved credentials that are not provided with the change. OAuth accounts must be reconnected after the change is saved.
  //   custom_domain_id - int64 - Custom Domain ID whose dedicated IP addresses are selected when this Remote Server uses dedicated IPs. Must be available to this Remote Server's workspace. Requires enable_dedicated_ips and cannot be combined with an outbound Agent. Set to null to use the site's default dedicated IPs.
  //   google_cloud_storage_authentication_method - string - Google Cloud Storage: Authentication method. Can be json, hmac, or oauth.
  //   google_cloud_storage_bucket - string - Google Cloud Storage: Bucket Name
  //   google_cloud_storage_oauth_scope - string - Google Cloud Storage: OAuth scope. Can be https://www.googleapis.com/auth/devstorage.read_only or https://www.googleapis.com/auth/devstorage.read_write.
  //   google_cloud_storage_project_id - string - Google Cloud Storage: Project ID
  //   google_cloud_storage_s3_compatible_access_key - string - Google Cloud Storage: S3-compatible Access Key.
  //   hostname - string - Hostname or IP address. For Agent Remote Servers, the Agent reports the hostname it connects from at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. Except for Agent Remote Servers, changing this clears any saved credentials that are not provided with the change.
  //   linode_access_key - string - Linode: Access Key
  //   linode_bucket - string - Linode: Bucket name
  //   linode_region - string - Linode: region
  //   max_connections - int64 - Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).
  //   name - string - Internal name for your reference
  //   one_drive_account_type - string - OneDrive: Either personal or business_other account types
  //   pin_to_site_region - boolean - If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a site-wide setting which will force it to true.
  //   port - int64 - Port for remote server. For Agent Remote Servers, the Agent reports its downstream proxy port at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent.
  //   upload_staging_path - string - Upload staging path.  Applies to SFTP only.  If a path is provided here, files will first be uploaded to this path on the remote folder and the moved into the final correct path via an SFTP move command.  This is required by some remote MFT systems to emulate atomic uploads, which are otherwise not supoprted by SFTP.
  //   remote_server_credential_id - int64 - ID of Remote Server Credential, if applicable. Except for Agent Remote Servers, changing where the Remote Server connects clears this unless it is provided with the change.
  //   s3_assume_role_arn - string - AWS IAM Role ARN for AssumeRole authentication.
  //   s3_assume_role_duration_seconds - int64 - Session duration in seconds for AssumeRole authentication (900-43200).
  //   s3_bucket - string - S3 bucket name
  //   s3_compatible_access_key - string - S3-compatible: Access Key
  //   s3_compatible_bucket - string - S3-compatible: Bucket name
  //   s3_compatible_endpoint - string - S3-compatible: endpoint. Changing this clears any saved credentials that are not provided with the change.
  //   s3_compatible_region - string - S3-compatible: region
  //   s3_compatible_virtual_hosted_style - boolean - S3-compatible: If true, use virtual-hosted-style URLs instead of path-style URLs
  //   s3_kms_key_id - string - ARN of the AWS KMS key that encrypts files written to the bucket (SSE-KMS). Leave blank unless your bucket requires a specific key.
  //   s3_region - string - S3 region
  //   server_certificate - string - Remote server certificate
  //   server_host_key - string - Pinned SSH host key or OpenSSH host certificate for SFTP. If omitted, Files.com detects and stores a host key, preferring plain keys over certificates. With `server_certificate=require_match` (the default), the server must present the exact pinned key or certificate and prove it holds the matching private key. A pinned certificate is compared in full, so renewal can require updating `server_host_key` even when its underlying key is unchanged. Files.com does not check certificate CA signatures, principals, or validity periods. Certificate expiration alone does not end the pin. Update `server_host_key` to replace the pin.
  //   server_type - string - Remote server type.
  //   site_admin_access - boolean - Owner's preference for administrator access to this user-owned Remote Server. Null uses the Site policy's default. Only the owner may change it when the Site policy allows user choice.
  //   sharepoint_client_id - string - SharePoint: Microsoft Entra application client ID for app-only authentication.
  //   sharepoint_site_url - string - SharePoint: Site URL to scope app-only authentication to a single site. Leave blank to browse all sites.
  //   sharepoint_tenant_id - string - SharePoint: Microsoft Entra tenant ID for app-only authentication.
  //   ssl - string - Should we require SSL?
  //   username - string - Remote server username.
  //   wasabi_access_key - string - Wasabi: Access Key.
  //   wasabi_bucket - string - Wasabi: Bucket name
  //   wasabi_region - string - Wasabi: Region
  //   workspace_id - int64 - Workspace ID (0 for default workspace)
  static create = async (params = {}, options = {}) => {
    if (params.user_id !== undefined && params.user_id !== null && !isInt(params.user_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: user_id must be of type Int, received ${getType(params.user_id)}`)
    }

    if (params.password !== undefined && params.password !== null && !isString(params.password)) {
      throw new errors.InvalidParameterError(`Bad parameter: password must be of type String, received ${getType(params.password)}`)
    }

    if (params.private_key !== undefined && params.private_key !== null && !isString(params.private_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: private_key must be of type String, received ${getType(params.private_key)}`)
    }

    if (params.private_key_passphrase !== undefined && params.private_key_passphrase !== null && !isString(params.private_key_passphrase)) {
      throw new errors.InvalidParameterError(`Bad parameter: private_key_passphrase must be of type String, received ${getType(params.private_key_passphrase)}`)
    }

    if (isArray(params.reset_authentication) || isObject(params.reset_authentication)) {
      throw new errors.InvalidParameterError(`Bad parameter: reset_authentication must be of type Boolean, received ${getType(params.reset_authentication)}`)
    }

    if (params.sharepoint_client_certificate !== undefined && params.sharepoint_client_certificate !== null && !isString(params.sharepoint_client_certificate)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_client_certificate must be of type String, received ${getType(params.sharepoint_client_certificate)}`)
    }

    if (params.sharepoint_client_secret !== undefined && params.sharepoint_client_secret !== null && !isString(params.sharepoint_client_secret)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_client_secret must be of type String, received ${getType(params.sharepoint_client_secret)}`)
    }

    if (params.ssl_certificate !== undefined && params.ssl_certificate !== null && !isString(params.ssl_certificate)) {
      throw new errors.InvalidParameterError(`Bad parameter: ssl_certificate must be of type String, received ${getType(params.ssl_certificate)}`)
    }

    if (params.aws_secret_key !== undefined && params.aws_secret_key !== null && !isString(params.aws_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: aws_secret_key must be of type String, received ${getType(params.aws_secret_key)}`)
    }

    if (params.azure_blob_storage_access_key !== undefined && params.azure_blob_storage_access_key !== null && !isString(params.azure_blob_storage_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_access_key must be of type String, received ${getType(params.azure_blob_storage_access_key)}`)
    }

    if (params.azure_blob_storage_sas_token !== undefined && params.azure_blob_storage_sas_token !== null && !isString(params.azure_blob_storage_sas_token)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_sas_token must be of type String, received ${getType(params.azure_blob_storage_sas_token)}`)
    }

    if (params.azure_files_storage_access_key !== undefined && params.azure_files_storage_access_key !== null && !isString(params.azure_files_storage_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_access_key must be of type String, received ${getType(params.azure_files_storage_access_key)}`)
    }

    if (params.azure_files_storage_sas_token !== undefined && params.azure_files_storage_sas_token !== null && !isString(params.azure_files_storage_sas_token)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_sas_token must be of type String, received ${getType(params.azure_files_storage_sas_token)}`)
    }

    if (params.backblaze_b2_application_key !== undefined && params.backblaze_b2_application_key !== null && !isString(params.backblaze_b2_application_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_application_key must be of type String, received ${getType(params.backblaze_b2_application_key)}`)
    }

    if (params.backblaze_b2_key_id !== undefined && params.backblaze_b2_key_id !== null && !isString(params.backblaze_b2_key_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_key_id must be of type String, received ${getType(params.backblaze_b2_key_id)}`)
    }

    if (params.cloudflare_secret_key !== undefined && params.cloudflare_secret_key !== null && !isString(params.cloudflare_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_secret_key must be of type String, received ${getType(params.cloudflare_secret_key)}`)
    }

    if (params.filebase_secret_key !== undefined && params.filebase_secret_key !== null && !isString(params.filebase_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: filebase_secret_key must be of type String, received ${getType(params.filebase_secret_key)}`)
    }

    if (params.google_cloud_storage_credentials_json !== undefined && params.google_cloud_storage_credentials_json !== null && !isString(params.google_cloud_storage_credentials_json)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_credentials_json must be of type String, received ${getType(params.google_cloud_storage_credentials_json)}`)
    }

    if (params.google_cloud_storage_s3_compatible_secret_key !== undefined && params.google_cloud_storage_s3_compatible_secret_key !== null && !isString(params.google_cloud_storage_s3_compatible_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_s3_compatible_secret_key must be of type String, received ${getType(params.google_cloud_storage_s3_compatible_secret_key)}`)
    }

    if (params.linode_secret_key !== undefined && params.linode_secret_key !== null && !isString(params.linode_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_secret_key must be of type String, received ${getType(params.linode_secret_key)}`)
    }

    if (params.s3_compatible_secret_key !== undefined && params.s3_compatible_secret_key !== null && !isString(params.s3_compatible_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_secret_key must be of type String, received ${getType(params.s3_compatible_secret_key)}`)
    }

    if (params.wasabi_secret_key !== undefined && params.wasabi_secret_key !== null && !isString(params.wasabi_secret_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_secret_key must be of type String, received ${getType(params.wasabi_secret_key)}`)
    }

    if (isArray(params.allow_relative_paths) || isObject(params.allow_relative_paths)) {
      throw new errors.InvalidParameterError(`Bad parameter: allow_relative_paths must be of type Boolean, received ${getType(params.allow_relative_paths)}`)
    }

    if (params.aws_access_key !== undefined && params.aws_access_key !== null && !isString(params.aws_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: aws_access_key must be of type String, received ${getType(params.aws_access_key)}`)
    }

    if (params.azure_blob_storage_account !== undefined && params.azure_blob_storage_account !== null && !isString(params.azure_blob_storage_account)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_account must be of type String, received ${getType(params.azure_blob_storage_account)}`)
    }

    if (params.azure_blob_storage_container !== undefined && params.azure_blob_storage_container !== null && !isString(params.azure_blob_storage_container)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_container must be of type String, received ${getType(params.azure_blob_storage_container)}`)
    }

    if (params.azure_blob_storage_dns_suffix !== undefined && params.azure_blob_storage_dns_suffix !== null && !isString(params.azure_blob_storage_dns_suffix)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_dns_suffix must be of type String, received ${getType(params.azure_blob_storage_dns_suffix)}`)
    }

    if (isArray(params.azure_blob_storage_hierarchical_namespace) || isObject(params.azure_blob_storage_hierarchical_namespace)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_blob_storage_hierarchical_namespace must be of type Boolean, received ${getType(params.azure_blob_storage_hierarchical_namespace)}`)
    }

    if (params.azure_files_storage_account !== undefined && params.azure_files_storage_account !== null && !isString(params.azure_files_storage_account)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_account must be of type String, received ${getType(params.azure_files_storage_account)}`)
    }

    if (params.azure_files_storage_dns_suffix !== undefined && params.azure_files_storage_dns_suffix !== null && !isString(params.azure_files_storage_dns_suffix)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_dns_suffix must be of type String, received ${getType(params.azure_files_storage_dns_suffix)}`)
    }

    if (params.azure_files_storage_share_name !== undefined && params.azure_files_storage_share_name !== null && !isString(params.azure_files_storage_share_name)) {
      throw new errors.InvalidParameterError(`Bad parameter: azure_files_storage_share_name must be of type String, received ${getType(params.azure_files_storage_share_name)}`)
    }

    if (params.backblaze_b2_bucket !== undefined && params.backblaze_b2_bucket !== null && !isString(params.backblaze_b2_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_bucket must be of type String, received ${getType(params.backblaze_b2_bucket)}`)
    }

    if (params.backblaze_b2_s3_endpoint !== undefined && params.backblaze_b2_s3_endpoint !== null && !isString(params.backblaze_b2_s3_endpoint)) {
      throw new errors.InvalidParameterError(`Bad parameter: backblaze_b2_s3_endpoint must be of type String, received ${getType(params.backblaze_b2_s3_endpoint)}`)
    }

    if (params.buffer_uploads !== undefined && params.buffer_uploads !== null && !isString(params.buffer_uploads)) {
      throw new errors.InvalidParameterError(`Bad parameter: buffer_uploads must be of type String, received ${getType(params.buffer_uploads)}`)
    }

    if (params.cloudflare_access_key !== undefined && params.cloudflare_access_key !== null && !isString(params.cloudflare_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_access_key must be of type String, received ${getType(params.cloudflare_access_key)}`)
    }

    if (params.cloudflare_bucket !== undefined && params.cloudflare_bucket !== null && !isString(params.cloudflare_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_bucket must be of type String, received ${getType(params.cloudflare_bucket)}`)
    }

    if (params.cloudflare_endpoint !== undefined && params.cloudflare_endpoint !== null && !isString(params.cloudflare_endpoint)) {
      throw new errors.InvalidParameterError(`Bad parameter: cloudflare_endpoint must be of type String, received ${getType(params.cloudflare_endpoint)}`)
    }

    if (params.description !== undefined && params.description !== null && !isString(params.description)) {
      throw new errors.InvalidParameterError(`Bad parameter: description must be of type String, received ${getType(params.description)}`)
    }

    if (isArray(params.dropbox_teams) || isObject(params.dropbox_teams)) {
      throw new errors.InvalidParameterError(`Bad parameter: dropbox_teams must be of type Boolean, received ${getType(params.dropbox_teams)}`)
    }

    if (isArray(params.enable_dedicated_ips) || isObject(params.enable_dedicated_ips)) {
      throw new errors.InvalidParameterError(`Bad parameter: enable_dedicated_ips must be of type Boolean, received ${getType(params.enable_dedicated_ips)}`)
    }

    if (params.filebase_access_key !== undefined && params.filebase_access_key !== null && !isString(params.filebase_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: filebase_access_key must be of type String, received ${getType(params.filebase_access_key)}`)
    }

    if (params.filebase_bucket !== undefined && params.filebase_bucket !== null && !isString(params.filebase_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: filebase_bucket must be of type String, received ${getType(params.filebase_bucket)}`)
    }

    if (params.files_api_key !== undefined && params.files_api_key !== null && !isString(params.files_api_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_api_key must be of type String, received ${getType(params.files_api_key)}`)
    }

    if (params.files_agent_permission_set !== undefined && params.files_agent_permission_set !== null && !isString(params.files_agent_permission_set)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_agent_permission_set must be of type String, received ${getType(params.files_agent_permission_set)}`)
    }

    if (params.files_agent_root !== undefined && params.files_agent_root !== null && !isString(params.files_agent_root)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_agent_root must be of type String, received ${getType(params.files_agent_root)}`)
    }

    if (params.files_agent_version !== undefined && params.files_agent_version !== null && !isString(params.files_agent_version)) {
      throw new errors.InvalidParameterError(`Bad parameter: files_agent_version must be of type String, received ${getType(params.files_agent_version)}`)
    }

    if (params.outbound_agent_id !== undefined && params.outbound_agent_id !== null && !isInt(params.outbound_agent_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: outbound_agent_id must be of type Int, received ${getType(params.outbound_agent_id)}`)
    }

    if (params.custom_domain_id !== undefined && params.custom_domain_id !== null && !isInt(params.custom_domain_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: custom_domain_id must be of type Int, received ${getType(params.custom_domain_id)}`)
    }

    if (params.google_cloud_storage_authentication_method !== undefined && params.google_cloud_storage_authentication_method !== null && !isString(params.google_cloud_storage_authentication_method)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_authentication_method must be of type String, received ${getType(params.google_cloud_storage_authentication_method)}`)
    }

    if (params.google_cloud_storage_bucket !== undefined && params.google_cloud_storage_bucket !== null && !isString(params.google_cloud_storage_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_bucket must be of type String, received ${getType(params.google_cloud_storage_bucket)}`)
    }

    if (params.google_cloud_storage_oauth_scope !== undefined && params.google_cloud_storage_oauth_scope !== null && !isString(params.google_cloud_storage_oauth_scope)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_oauth_scope must be of type String, received ${getType(params.google_cloud_storage_oauth_scope)}`)
    }

    if (params.google_cloud_storage_project_id !== undefined && params.google_cloud_storage_project_id !== null && !isString(params.google_cloud_storage_project_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_project_id must be of type String, received ${getType(params.google_cloud_storage_project_id)}`)
    }

    if (params.google_cloud_storage_s3_compatible_access_key !== undefined && params.google_cloud_storage_s3_compatible_access_key !== null && !isString(params.google_cloud_storage_s3_compatible_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: google_cloud_storage_s3_compatible_access_key must be of type String, received ${getType(params.google_cloud_storage_s3_compatible_access_key)}`)
    }

    if (params.hostname !== undefined && params.hostname !== null && !isString(params.hostname)) {
      throw new errors.InvalidParameterError(`Bad parameter: hostname must be of type String, received ${getType(params.hostname)}`)
    }

    if (params.linode_access_key !== undefined && params.linode_access_key !== null && !isString(params.linode_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_access_key must be of type String, received ${getType(params.linode_access_key)}`)
    }

    if (params.linode_bucket !== undefined && params.linode_bucket !== null && !isString(params.linode_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_bucket must be of type String, received ${getType(params.linode_bucket)}`)
    }

    if (params.linode_region !== undefined && params.linode_region !== null && !isString(params.linode_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: linode_region must be of type String, received ${getType(params.linode_region)}`)
    }

    if (params.max_connections !== undefined && params.max_connections !== null && !isInt(params.max_connections)) {
      throw new errors.InvalidParameterError(`Bad parameter: max_connections must be of type Int, received ${getType(params.max_connections)}`)
    }

    if (params.name !== undefined && params.name !== null && !isString(params.name)) {
      throw new errors.InvalidParameterError(`Bad parameter: name must be of type String, received ${getType(params.name)}`)
    }

    if (params.one_drive_account_type !== undefined && params.one_drive_account_type !== null && !isString(params.one_drive_account_type)) {
      throw new errors.InvalidParameterError(`Bad parameter: one_drive_account_type must be of type String, received ${getType(params.one_drive_account_type)}`)
    }

    if (isArray(params.pin_to_site_region) || isObject(params.pin_to_site_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: pin_to_site_region must be of type Boolean, received ${getType(params.pin_to_site_region)}`)
    }

    if (params.port !== undefined && params.port !== null && !isInt(params.port)) {
      throw new errors.InvalidParameterError(`Bad parameter: port must be of type Int, received ${getType(params.port)}`)
    }

    if (params.upload_staging_path !== undefined && params.upload_staging_path !== null && !isString(params.upload_staging_path)) {
      throw new errors.InvalidParameterError(`Bad parameter: upload_staging_path must be of type String, received ${getType(params.upload_staging_path)}`)
    }

    if (params.remote_server_credential_id !== undefined && params.remote_server_credential_id !== null && !isInt(params.remote_server_credential_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: remote_server_credential_id must be of type Int, received ${getType(params.remote_server_credential_id)}`)
    }

    if (params.s3_assume_role_arn !== undefined && params.s3_assume_role_arn !== null && !isString(params.s3_assume_role_arn)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_assume_role_arn must be of type String, received ${getType(params.s3_assume_role_arn)}`)
    }

    if (params.s3_assume_role_duration_seconds !== undefined && params.s3_assume_role_duration_seconds !== null && !isInt(params.s3_assume_role_duration_seconds)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_assume_role_duration_seconds must be of type Int, received ${getType(params.s3_assume_role_duration_seconds)}`)
    }

    if (params.s3_bucket !== undefined && params.s3_bucket !== null && !isString(params.s3_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_bucket must be of type String, received ${getType(params.s3_bucket)}`)
    }

    if (params.s3_compatible_access_key !== undefined && params.s3_compatible_access_key !== null && !isString(params.s3_compatible_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_access_key must be of type String, received ${getType(params.s3_compatible_access_key)}`)
    }

    if (params.s3_compatible_bucket !== undefined && params.s3_compatible_bucket !== null && !isString(params.s3_compatible_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_bucket must be of type String, received ${getType(params.s3_compatible_bucket)}`)
    }

    if (params.s3_compatible_endpoint !== undefined && params.s3_compatible_endpoint !== null && !isString(params.s3_compatible_endpoint)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_endpoint must be of type String, received ${getType(params.s3_compatible_endpoint)}`)
    }

    if (params.s3_compatible_region !== undefined && params.s3_compatible_region !== null && !isString(params.s3_compatible_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_region must be of type String, received ${getType(params.s3_compatible_region)}`)
    }

    if (isArray(params.s3_compatible_virtual_hosted_style) || isObject(params.s3_compatible_virtual_hosted_style)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_compatible_virtual_hosted_style must be of type Boolean, received ${getType(params.s3_compatible_virtual_hosted_style)}`)
    }

    if (params.s3_kms_key_id !== undefined && params.s3_kms_key_id !== null && !isString(params.s3_kms_key_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_kms_key_id must be of type String, received ${getType(params.s3_kms_key_id)}`)
    }

    if (params.s3_region !== undefined && params.s3_region !== null && !isString(params.s3_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_region must be of type String, received ${getType(params.s3_region)}`)
    }

    if (params.server_certificate !== undefined && params.server_certificate !== null && !isString(params.server_certificate)) {
      throw new errors.InvalidParameterError(`Bad parameter: server_certificate must be of type String, received ${getType(params.server_certificate)}`)
    }

    if (params.server_host_key !== undefined && params.server_host_key !== null && !isString(params.server_host_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: server_host_key must be of type String, received ${getType(params.server_host_key)}`)
    }

    if (params.server_type !== undefined && params.server_type !== null && !isString(params.server_type)) {
      throw new errors.InvalidParameterError(`Bad parameter: server_type must be of type String, received ${getType(params.server_type)}`)
    }

    if (isArray(params.site_admin_access) || isObject(params.site_admin_access)) {
      throw new errors.InvalidParameterError(`Bad parameter: site_admin_access must be of type Boolean, received ${getType(params.site_admin_access)}`)
    }

    if (params.sharepoint_client_id !== undefined && params.sharepoint_client_id !== null && !isString(params.sharepoint_client_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_client_id must be of type String, received ${getType(params.sharepoint_client_id)}`)
    }

    if (params.sharepoint_site_url !== undefined && params.sharepoint_site_url !== null && !isString(params.sharepoint_site_url)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_site_url must be of type String, received ${getType(params.sharepoint_site_url)}`)
    }

    if (params.sharepoint_tenant_id !== undefined && params.sharepoint_tenant_id !== null && !isString(params.sharepoint_tenant_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: sharepoint_tenant_id must be of type String, received ${getType(params.sharepoint_tenant_id)}`)
    }

    if (params.ssl !== undefined && params.ssl !== null && !isString(params.ssl)) {
      throw new errors.InvalidParameterError(`Bad parameter: ssl must be of type String, received ${getType(params.ssl)}`)
    }

    if (params.username !== undefined && params.username !== null && !isString(params.username)) {
      throw new errors.InvalidParameterError(`Bad parameter: username must be of type String, received ${getType(params.username)}`)
    }

    if (params.wasabi_access_key !== undefined && params.wasabi_access_key !== null && !isString(params.wasabi_access_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_access_key must be of type String, received ${getType(params.wasabi_access_key)}`)
    }

    if (params.wasabi_bucket !== undefined && params.wasabi_bucket !== null && !isString(params.wasabi_bucket)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_bucket must be of type String, received ${getType(params.wasabi_bucket)}`)
    }

    if (params.wasabi_region !== undefined && params.wasabi_region !== null && !isString(params.wasabi_region)) {
      throw new errors.InvalidParameterError(`Bad parameter: wasabi_region must be of type String, received ${getType(params.wasabi_region)}`)
    }

    if (params.workspace_id !== undefined && params.workspace_id !== null && !isInt(params.workspace_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: workspace_id must be of type Int, received ${getType(params.workspace_id)}`)
    }

    const response = await Api.sendRequest('/remote_servers', 'POST', params, options)

    return new RemoteServer(response?.data, retainedOptions(options))
  }
}

export default RemoteServer

module.exports = RemoteServer
module.exports.default = RemoteServer
