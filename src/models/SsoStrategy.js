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
 * Class SsoStrategy
 */
class SsoStrategy {
  attributes = {}

  options = {}

  constructor(attributes = {}, options = {}) {
    adoptAttributes(this, attributes)
    this.options = { ...options }
  }

  isLoaded = () => !!this.attributes.id

  // string # SSO Protocol
  getProtocol = () => this.attributes.protocol

  // string # Provider name
  getProvider = () => this.attributes.provider

  // string # Custom label for the SSO provider on the login page.
  getLabel = () => this.attributes.label

  // string # URL holding a custom logo for the SSO provider on the login page.
  getLogoUrl = () => this.attributes.logo_url

  // int64 # ID
  getId = () => this.attributes.id

  // boolean # Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.
  getEnabled = () => this.attributes.enabled

  // int64 # Count of users with this SSO Strategy
  getUserCount = () => this.attributes.user_count

  // string # Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.
  getSamlProviderCertFingerprint = () => this.attributes.saml_provider_cert_fingerprint

  // string # Identity provider issuer url
  getSamlProviderIssuerUrl = () => this.attributes.saml_provider_issuer_url

  // string # Custom identity provider metadata
  getSamlProviderMetadataContent = () => this.attributes.saml_provider_metadata_content

  // string # Metadata URL for the SAML identity provider
  getSamlProviderMetadataUrl = () => this.attributes.saml_provider_metadata_url

  // string # Identity provider SLO endpoint
  getSamlProviderSloTargetUrl = () => this.attributes.saml_provider_slo_target_url

  // string # Identity provider SSO endpoint if saml_provider_metadata_url is not available.
  getSamlProviderSsoTargetUrl = () => this.attributes.saml_provider_sso_target_url

  // string # SCIM authentication type.
  getScimAuthenticationMethod = () => this.attributes.scim_authentication_method

  // string # SCIM username.
  getScimUsername = () => this.attributes.scim_username

  // string # SCIM OAuth Access Token. Only returned when the token is first issued or reset.
  getScimOauthAccessToken = () => this.attributes.scim_oauth_access_token

  // string # SCIM OAuth Access Token Expiration Time.
  getScimOauthAccessTokenExpiresAt = () => this.attributes.scim_oauth_access_token_expires_at

  // string # Subdomain or domain name for your auth provider.   Example: `https://[subdomain].okta.com/`
  getSubdomain = () => this.attributes.subdomain

  // boolean # Auto-provision users?
  getProvisionUsers = () => this.attributes.provision_users

  // boolean # Auto-provision group membership based on group memberships on the SSO side?
  getProvisionGroups = () => this.attributes.provision_groups

  // boolean # Auto-deprovision users?
  getDeprovisionUsers = () => this.attributes.deprovision_users

  // boolean # Auto-deprovision group membership based on group memberships on the SSO side?
  getDeprovisionGroups = () => this.attributes.deprovision_groups

  // string # Method used for deprovisioning users.
  getDeprovisionBehavior = () => this.attributes.deprovision_behavior

  // string # Comma-separated list of group names for groups to automatically add all auto-provisioned users to.
  getProvisionGroupDefault = () => this.attributes.provision_group_default

  // string # Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.
  getProvisionGroupExclusion = () => this.attributes.provision_group_exclusion

  // string # Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.
  getProvisionGroupInclusion = () => this.attributes.provision_group_inclusion

  // string # Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.
  getProvisionGroupRequired = () => this.attributes.provision_group_required

  // string # Comma-separated list of group names whose members sign in with email_signup authentication instead of SSO. Applies when a directory sync adds a user to a listed group, or first includes a member who was added another way; adding a member any other way does not itself change how they sign in. A user who is no longer in any listed group returns to SSO.
  getProvisionEmailSignupGroups = () => this.attributes.provision_email_signup_groups

  // string # Comma-separated list of group names used to grant or remove Read-Only Site Admin access for users on this SSO provider. A directory sync that adds a user to a listed group, or first includes a member who was added another way, grants this access. When this list is nonempty, a directory sync that changes a user's groups and leaves them in no listed group removes it, including access granted manually. Directory syncs include SCIM requests from any provider on the site, LDAP syncs, and sign-ins that set the user's groups from the identity provider. Membership changes made any other way, including through the web app, API, SDKs, or CLI, do not affect administrator access.
  getProvisionReadonlySiteAdminGroups = () => this.attributes.provision_readonly_site_admin_groups

  // string # Comma-separated list of group names used to grant or remove Site Admin access for users on this SSO provider. A directory sync that adds a user to a listed group, or first includes a member who was added another way, grants this access. When this list is nonempty, a directory sync that changes a user's groups and leaves them in no listed group removes it, including access granted manually. Directory syncs include SCIM requests from any provider on the site, LDAP syncs, and sign-ins that set the user's groups from the identity provider. Membership changes made any other way, including through the web app, API, SDKs, or CLI, do not affect administrator access.
  getProvisionSiteAdminGroups = () => this.attributes.provision_site_admin_groups

  // string # Comma-separated list of group names whose members become Group Admins of that group when a directory sync adds them, or first includes them after they were added another way.
  getProvisionGroupAdminGroups = () => this.attributes.provision_group_admin_groups

  // boolean
  getProvisionAttachmentsPermission = () => this.attributes.provision_attachments_permission

  // boolean # Auto-provisioned users get WebDAV permission?
  getProvisionDavPermission = () => this.attributes.provision_dav_permission

  // boolean # Auto-provisioned users get FTP permission?
  getProvisionFtpPermission = () => this.attributes.provision_ftp_permission

  // boolean # Auto-provisioned users get SFTP permission?
  getProvisionSftpPermission = () => this.attributes.provision_sftp_permission

  // string # Default time zone for auto provisioned users.
  getProvisionTimeZone = () => this.attributes.provision_time_zone

  // string # Default company for auto provisioned users.
  getProvisionCompany = () => this.attributes.provision_company

  // string # 2FA required setting for auto provisioned users. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed.
  getProvisionRequire2fa = () => this.attributes.provision_require_2fa

  // string # File System layout to use for auto provisioned users.
  getProvisionFilesystemLayout = () => this.attributes.provision_filesystem_layout

  // string # URL-friendly, unique identifier for Azure SAML configuration
  getProviderIdentifier = () => this.attributes.provider_identifier

  // string # Base DN for looking up users in LDAP server
  getLdapBaseDn = () => this.attributes.ldap_base_dn

  // string # Domain name that will be appended to LDAP usernames
  getLdapDomain = () => this.attributes.ldap_domain

  // boolean # Should this strategy be displayed on the login page?
  getDisplayOnLoginPage = () => this.attributes.display_on_login_page

  // string # Username domain that can publicly discover this SSO provider on this site. Set to null to turn off discovery.
  getPublicSsoDomain = () => this.attributes.public_sso_domain

  // string # LDAP host. Changing this to a new host clears the saved LDAP password unless ldap_password is provided with the change.
  getLdapHost = () => this.attributes.ldap_host

  // string # LDAP backup host. Changing this to a new host clears the saved LDAP password unless ldap_password is provided with the change.
  getLdapHost2 = () => this.attributes.ldap_host_2

  // string # LDAP backup host. Changing this to a new host clears the saved LDAP password unless ldap_password is provided with the change.
  getLdapHost3 = () => this.attributes.ldap_host_3

  // int64 # LDAP port. Changing this clears the saved LDAP password unless ldap_password is provided with the change.
  getLdapPort = () => this.attributes.ldap_port

  // boolean # Use LDAP server settings for scheduled provisioning while using this SSO provider for authentication?
  getLdapProvisioningEnabled = () => this.attributes.ldap_provisioning_enabled

  // boolean # Use secure LDAP?
  getLdapSecure = () => this.attributes.ldap_secure

  // string # How to validate the LDAP server certificate. `require_match` validates the certificate chain and hostname; `allow_any` disables certificate validation.
  getLdapServerCertificate = () => this.attributes.ldap_server_certificate

  // string # LDAP server type
  getLdapType = () => this.attributes.ldap_type

  // string # Username for signing in to LDAP server.
  getLdapUsername = () => this.attributes.ldap_username

  // string # LDAP username field
  getLdapUsernameField = () => this.attributes.ldap_username_field

  // Synchronize provisioning data with the SSO remote server
  sync = async (params = {}) => {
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

    await Api.sendRequest(`/sso_strategies/${encodeURIComponent(params.id)}/sync`, 'POST', params, this.options)
  }

  // Parameters:
  //   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
  //   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
  //   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are .
  static list = async (params = {}, options = {}) => {
    if (params.cursor !== undefined && params.cursor !== null && !isString(params.cursor)) {
      throw new errors.InvalidParameterError(`Bad parameter: cursor must be of type String, received ${getType(params.cursor)}`)
    }

    if (params.per_page !== undefined && params.per_page !== null && !isInt(params.per_page)) {
      throw new errors.InvalidParameterError(`Bad parameter: per_page must be of type Int, received ${getType(params.per_page)}`)
    }

    const response = await Api.sendRequest('/sso_strategies', 'GET', params, options)

    return response?.data?.map(obj => new SsoStrategy(obj, retainedOptions(options))) || []
  }

  static all = (params = {}, options = {}) =>
    SsoStrategy.list(params, options)

  // The items list() lists, one at a time: an async iterator that requests each page
  // through list() only once the items before it have been taken (see Api._iterate).
  static listIterator = (params = {}, options = {}) =>
    Api._iterate(params, options, (pageParams, pageOptions) =>
      SsoStrategy.list(pageParams, pageOptions))

  // Parameters:
  //   id (required) - int64 - Sso Strategy ID.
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

    const response = await Api.sendRequest(`/sso_strategies/${encodeURIComponent(params.id)}`, 'GET', params, options)

    return new SsoStrategy(response?.data, retainedOptions(options))
  }

  static get = (id, params = {}, options = {}) =>
    SsoStrategy.find(id, params, options)
}

export default SsoStrategy

module.exports = SsoStrategy
module.exports.default = SsoStrategy
