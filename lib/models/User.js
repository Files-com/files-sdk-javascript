"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutProperties"));
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime/helpers/slicedToArray"));
var _Api = _interopRequireDefault(require("../Api"));
var errors = _interopRequireWildcard(require("../Errors"));
var _utils = require("../utils");
var _User;
var _excluded = ["signal"];
/* eslint-disable no-unused-vars */
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2.default)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/* eslint-enable no-unused-vars */

// The model's attributes are its only state. Once an attribute is part of that state, whether given to the
// constructor, set or returned by the server, it can also be read, but not assigned, as a property of the model. The
// property always reads the current attributes, so it agrees with the getter after a set, an update or a save. A name
// the model already uses, for one of its members or a property assigned to it, keeps that use.
var exposeAttributes = function exposeAttributes(model, names) {
  names.forEach(function (name) {
    if (!(name in model)) {
      Object.defineProperty(model, name, {
        get: function get() {
          return model.attributes[name];
        }
      });
    }
  });
};

// Makes attributes, as given to the constructor or returned by the server, the model's whole state, with '?' dropped
// from their names. The state is replaced only once the new attributes are complete.
var adoptAttributes = function adoptAttributes(model) {
  var attributes = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var adopted = {};
  Object.entries(attributes).forEach(function (_ref) {
    var _ref2 = (0, _slicedToArray2.default)(_ref, 2),
      key = _ref2[0],
      value = _ref2[1];
    adopted[key.replace('?', '')] = value;
  });
  model.attributes = adopted;
  exposeAttributes(model, Object.keys(adopted));
};

// The options a model keeps when a static method returns it. A call made without a client leaves its options with the
// model, as it always has. A call made through a client leaves the copy of its options taken when it began, client and
// overrides included, so the model's own requests are made as the one that returned it was; only the call's signal is
// left out, since cancelling the call that produced a model does not cancel the model's own requests.
var retainedOptions = function retainedOptions(options) {
  if (!(options !== null && options !== void 0 && options.client)) {
    return options;
  }
  var signal = options.signal,
    context = (0, _objectWithoutProperties2.default)(options, _excluded);
  return context;
};

/**
 * Class User
 */
var User = /*#__PURE__*/(0, _createClass2.default)(function User() {
  var _this = this;
  var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  (0, _classCallCheck2.default)(this, User);
  (0, _defineProperty2.default)(this, "attributes", {});
  (0, _defineProperty2.default)(this, "options", {});
  (0, _defineProperty2.default)(this, "isLoaded", function () {
    return !!_this.attributes.id;
  });
  // int64 # User ID
  (0, _defineProperty2.default)(this, "getId", function () {
    return _this.attributes.id;
  });
  (0, _defineProperty2.default)(this, "setId", function (value) {
    _this.attributes.id = value;
    exposeAttributes(_this, ['id']);
  });
  // string # User's username
  (0, _defineProperty2.default)(this, "getUsername", function () {
    return _this.attributes.username;
  });
  (0, _defineProperty2.default)(this, "setUsername", function (value) {
    _this.attributes.username = value;
    exposeAttributes(_this, ['username']);
  });
  // array(int64) # List of group IDs of which this user is an administrator
  (0, _defineProperty2.default)(this, "getAdminGroupIds", function () {
    return _this.attributes.admin_group_ids;
  });
  (0, _defineProperty2.default)(this, "setAdminGroupIds", function (value) {
    _this.attributes.admin_group_ids = value;
    exposeAttributes(_this, ['admin_group_ids']);
  });
  // string # A list of allowed IPs if applicable.  Newline delimited
  (0, _defineProperty2.default)(this, "getAllowedIps", function () {
    return _this.attributes.allowed_ips;
  });
  (0, _defineProperty2.default)(this, "setAllowedIps", function (value) {
    _this.attributes.allowed_ips = value;
    exposeAttributes(_this, ['allowed_ips']);
  });
  // boolean # If `true`, the user can user create Bundles (aka Share Links). Use the bundle permission instead.
  (0, _defineProperty2.default)(this, "getAttachmentsPermission", function () {
    return _this.attributes.attachments_permission;
  });
  (0, _defineProperty2.default)(this, "setAttachmentsPermission", function (value) {
    _this.attributes.attachments_permission = value;
    exposeAttributes(_this, ['attachments_permission']);
  });
  // int64 # Number of API keys associated with this user
  (0, _defineProperty2.default)(this, "getApiKeysCount", function () {
    return _this.attributes.api_keys_count;
  });
  (0, _defineProperty2.default)(this, "setApiKeysCount", function (value) {
    _this.attributes.api_keys_count = value;
    exposeAttributes(_this, ['api_keys_count']);
  });
  // date-time # Scheduled Date/Time at which user will be deactivated
  (0, _defineProperty2.default)(this, "getAuthenticateUntil", function () {
    return _this.attributes.authenticate_until;
  });
  (0, _defineProperty2.default)(this, "setAuthenticateUntil", function (value) {
    _this.attributes.authenticate_until = value;
    exposeAttributes(_this, ['authenticate_until']);
  });
  // string # How is this user authenticated?
  (0, _defineProperty2.default)(this, "getAuthenticationMethod", function () {
    return _this.attributes.authentication_method;
  });
  (0, _defineProperty2.default)(this, "setAuthenticationMethod", function (value) {
    _this.attributes.authentication_method = value;
    exposeAttributes(_this, ['authentication_method']);
  });
  // string # URL holding the user's avatar
  (0, _defineProperty2.default)(this, "getAvatarUrl", function () {
    return _this.attributes.avatar_url;
  });
  (0, _defineProperty2.default)(this, "setAvatarUrl", function (value) {
    _this.attributes.avatar_url = value;
    exposeAttributes(_this, ['avatar_url']);
  });
  // boolean # Is this a billable user record?
  (0, _defineProperty2.default)(this, "getBillable", function () {
    return _this.attributes.billable;
  });
  (0, _defineProperty2.default)(this, "setBillable", function (value) {
    _this.attributes.billable = value;
    exposeAttributes(_this, ['billable']);
  });
  // boolean # Allow this user to perform operations on the account, payments, and invoices?
  (0, _defineProperty2.default)(this, "getBillingPermission", function () {
    return _this.attributes.billing_permission;
  });
  (0, _defineProperty2.default)(this, "setBillingPermission", function (value) {
    _this.attributes.billing_permission = value;
    exposeAttributes(_this, ['billing_permission']);
  });
  // boolean # Allow this user to skip site-wide IP blacklists?
  (0, _defineProperty2.default)(this, "getBypassSiteAllowedIps", function () {
    return _this.attributes.bypass_site_allowed_ips;
  });
  (0, _defineProperty2.default)(this, "setBypassSiteAllowedIps", function (value) {
    _this.attributes.bypass_site_allowed_ips = value;
    exposeAttributes(_this, ['bypass_site_allowed_ips']);
  });
  // boolean # Exempt this user from user lifecycle rules?
  (0, _defineProperty2.default)(this, "getBypassUserLifecycleRules", function () {
    return _this.attributes.bypass_user_lifecycle_rules;
  });
  (0, _defineProperty2.default)(this, "setBypassUserLifecycleRules", function (value) {
    _this.attributes.bypass_user_lifecycle_rules = value;
    exposeAttributes(_this, ['bypass_user_lifecycle_rules']);
  });
  // date-time # When this user was created
  (0, _defineProperty2.default)(this, "getCreatedAt", function () {
    return _this.attributes.created_at;
  });
  // boolean # Can the user connect with WebDAV?
  (0, _defineProperty2.default)(this, "getDavPermission", function () {
    return _this.attributes.dav_permission;
  });
  (0, _defineProperty2.default)(this, "setDavPermission", function (value) {
    _this.attributes.dav_permission = value;
    exposeAttributes(_this, ['dav_permission']);
  });
  // boolean # Is user disabled? Disabled users cannot log in, and do not count for billing purposes. Users can be automatically disabled after an inactivity period via a Site setting or schedule to be deactivated after specific date.
  (0, _defineProperty2.default)(this, "getDisabled", function () {
    return _this.attributes.disabled;
  });
  (0, _defineProperty2.default)(this, "setDisabled", function (value) {
    _this.attributes.disabled = value;
    exposeAttributes(_this, ['disabled']);
  });
  // boolean # Computed property that returns true if user disabled or expired or inactive.
  (0, _defineProperty2.default)(this, "getDisabledExpiredOrInactive", function () {
    return _this.attributes.disabled_expired_or_inactive;
  });
  (0, _defineProperty2.default)(this, "setDisabledExpiredOrInactive", function (value) {
    _this.attributes.disabled_expired_or_inactive = value;
    exposeAttributes(_this, ['disabled_expired_or_inactive']);
  });
  // int64 # AI Assistant Personality ID assigned directly to this user, if any.
  (0, _defineProperty2.default)(this, "getAiAssistantPersonalityId", function () {
    return _this.attributes.ai_assistant_personality_id;
  });
  (0, _defineProperty2.default)(this, "setAiAssistantPersonalityId", function (value) {
    _this.attributes.ai_assistant_personality_id = value;
    exposeAttributes(_this, ['ai_assistant_personality_id']);
  });
  // int64 # Desktop Configuration Profile ID assigned directly to this user, if any.
  (0, _defineProperty2.default)(this, "getDesktopConfigurationProfileId", function () {
    return _this.attributes.desktop_configuration_profile_id;
  });
  (0, _defineProperty2.default)(this, "setDesktopConfigurationProfileId", function (value) {
    _this.attributes.desktop_configuration_profile_id = value;
    exposeAttributes(_this, ['desktop_configuration_profile_id']);
  });
  // int64 # Integration Centric Profile ID assigned directly to this user, if any.
  (0, _defineProperty2.default)(this, "getIntegrationCentricProfileId", function () {
    return _this.attributes.integration_centric_profile_id;
  });
  (0, _defineProperty2.default)(this, "setIntegrationCentricProfileId", function (value) {
    _this.attributes.integration_centric_profile_id = value;
    exposeAttributes(_this, ['integration_centric_profile_id']);
  });
  // email # User email address
  (0, _defineProperty2.default)(this, "getEmail", function () {
    return _this.attributes.email;
  });
  (0, _defineProperty2.default)(this, "setEmail", function (value) {
    _this.attributes.email = value;
    exposeAttributes(_this, ['email']);
  });
  // string # File system layout
  (0, _defineProperty2.default)(this, "getFilesystemLayout", function () {
    return _this.attributes.filesystem_layout;
  });
  (0, _defineProperty2.default)(this, "setFilesystemLayout", function (value) {
    _this.attributes.filesystem_layout = value;
    exposeAttributes(_this, ['filesystem_layout']);
  });
  // date-time # User's first login time
  (0, _defineProperty2.default)(this, "getFirstLoginAt", function () {
    return _this.attributes.first_login_at;
  });
  (0, _defineProperty2.default)(this, "setFirstLoginAt", function (value) {
    _this.attributes.first_login_at = value;
    exposeAttributes(_this, ['first_login_at']);
  });
  // boolean # Can the user access with FTP/FTPS?
  (0, _defineProperty2.default)(this, "getFtpPermission", function () {
    return _this.attributes.ftp_permission;
  });
  (0, _defineProperty2.default)(this, "setFtpPermission", function (value) {
    _this.attributes.ftp_permission = value;
    exposeAttributes(_this, ['ftp_permission']);
  });
  // string # Comma-separated list of group IDs of which this user is a member
  (0, _defineProperty2.default)(this, "getGroupIds", function () {
    return _this.attributes.group_ids;
  });
  (0, _defineProperty2.default)(this, "setGroupIds", function (value) {
    _this.attributes.group_ids = value;
    exposeAttributes(_this, ['group_ids']);
  });
  // string # Text to display to the user in the header of the UI
  (0, _defineProperty2.default)(this, "getHeaderText", function () {
    return _this.attributes.header_text;
  });
  (0, _defineProperty2.default)(this, "setHeaderText", function (value) {
    _this.attributes.header_text = value;
    exposeAttributes(_this, ['header_text']);
  });
  // string # Preferred language
  (0, _defineProperty2.default)(this, "getLanguage", function () {
    return _this.attributes.language;
  });
  (0, _defineProperty2.default)(this, "setLanguage", function (value) {
    _this.attributes.language = value;
    exposeAttributes(_this, ['language']);
  });
  // date-time # User's most recent login time via any protocol
  (0, _defineProperty2.default)(this, "getLastLoginAt", function () {
    return _this.attributes.last_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastLoginAt", function (value) {
    _this.attributes.last_login_at = value;
    exposeAttributes(_this, ['last_login_at']);
  });
  // date-time # User's most recent login time via web
  (0, _defineProperty2.default)(this, "getLastWebLoginAt", function () {
    return _this.attributes.last_web_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastWebLoginAt", function (value) {
    _this.attributes.last_web_login_at = value;
    exposeAttributes(_this, ['last_web_login_at']);
  });
  // date-time # User's most recent login time via FTP
  (0, _defineProperty2.default)(this, "getLastFtpLoginAt", function () {
    return _this.attributes.last_ftp_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastFtpLoginAt", function (value) {
    _this.attributes.last_ftp_login_at = value;
    exposeAttributes(_this, ['last_ftp_login_at']);
  });
  // date-time # User's most recent login time via SFTP
  (0, _defineProperty2.default)(this, "getLastSftpLoginAt", function () {
    return _this.attributes.last_sftp_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastSftpLoginAt", function (value) {
    _this.attributes.last_sftp_login_at = value;
    exposeAttributes(_this, ['last_sftp_login_at']);
  });
  // date-time # User's most recent login time via WebDAV
  (0, _defineProperty2.default)(this, "getLastDavLoginAt", function () {
    return _this.attributes.last_dav_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastDavLoginAt", function (value) {
    _this.attributes.last_dav_login_at = value;
    exposeAttributes(_this, ['last_dav_login_at']);
  });
  // date-time # User's most recent login time via Desktop app
  (0, _defineProperty2.default)(this, "getLastDesktopLoginAt", function () {
    return _this.attributes.last_desktop_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastDesktopLoginAt", function (value) {
    _this.attributes.last_desktop_login_at = value;
    exposeAttributes(_this, ['last_desktop_login_at']);
  });
  // date-time # User's most recent login time via Rest API
  (0, _defineProperty2.default)(this, "getLastRestapiLoginAt", function () {
    return _this.attributes.last_restapi_login_at;
  });
  (0, _defineProperty2.default)(this, "setLastRestapiLoginAt", function (value) {
    _this.attributes.last_restapi_login_at = value;
    exposeAttributes(_this, ['last_restapi_login_at']);
  });
  // date-time # User's most recent API use time
  (0, _defineProperty2.default)(this, "getLastApiUseAt", function () {
    return _this.attributes.last_api_use_at;
  });
  (0, _defineProperty2.default)(this, "setLastApiUseAt", function (value) {
    _this.attributes.last_api_use_at = value;
    exposeAttributes(_this, ['last_api_use_at']);
  });
  // date-time # User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation
  (0, _defineProperty2.default)(this, "getLastActiveAt", function () {
    return _this.attributes.last_active_at;
  });
  (0, _defineProperty2.default)(this, "setLastActiveAt", function (value) {
    _this.attributes.last_active_at = value;
    exposeAttributes(_this, ['last_active_at']);
  });
  // string # The most recent protocol and cipher used
  (0, _defineProperty2.default)(this, "getLastProtocolCipher", function () {
    return _this.attributes.last_protocol_cipher;
  });
  (0, _defineProperty2.default)(this, "setLastProtocolCipher", function (value) {
    _this.attributes.last_protocol_cipher = value;
    exposeAttributes(_this, ['last_protocol_cipher']);
  });
  // date-time # Time in the future that the user will no longer be locked out if applicable
  (0, _defineProperty2.default)(this, "getLockoutExpires", function () {
    return _this.attributes.lockout_expires;
  });
  (0, _defineProperty2.default)(this, "setLockoutExpires", function (value) {
    _this.attributes.lockout_expires = value;
    exposeAttributes(_this, ['lockout_expires']);
  });
  // string # User's full name
  (0, _defineProperty2.default)(this, "getName", function () {
    return _this.attributes.name;
  });
  (0, _defineProperty2.default)(this, "setName", function (value) {
    _this.attributes.name = value;
    exposeAttributes(_this, ['name']);
  });
  // string # User's company
  (0, _defineProperty2.default)(this, "getCompany", function () {
    return _this.attributes.company;
  });
  (0, _defineProperty2.default)(this, "setCompany", function (value) {
    _this.attributes.company = value;
    exposeAttributes(_this, ['company']);
  });
  // string # Any internal notes on the user
  (0, _defineProperty2.default)(this, "getNotes", function () {
    return _this.attributes.notes;
  });
  (0, _defineProperty2.default)(this, "setNotes", function (value) {
    _this.attributes.notes = value;
    exposeAttributes(_this, ['notes']);
  });
  // int64 # Hour of the day at which daily notifications should be sent. Can be in range 0 to 23
  (0, _defineProperty2.default)(this, "getNotificationDailySendTime", function () {
    return _this.attributes.notification_daily_send_time;
  });
  (0, _defineProperty2.default)(this, "setNotificationDailySendTime", function (value) {
    _this.attributes.notification_daily_send_time = value;
    exposeAttributes(_this, ['notification_daily_send_time']);
  });
  // boolean # Enable integration with Office for the web?
  (0, _defineProperty2.default)(this, "getOfficeIntegrationEnabled", function () {
    return _this.attributes.office_integration_enabled;
  });
  (0, _defineProperty2.default)(this, "setOfficeIntegrationEnabled", function (value) {
    _this.attributes.office_integration_enabled = value;
    exposeAttributes(_this, ['office_integration_enabled']);
  });
  // boolean # Is this user a Partner administrator?
  (0, _defineProperty2.default)(this, "getPartnerAdmin", function () {
    return _this.attributes.partner_admin;
  });
  (0, _defineProperty2.default)(this, "setPartnerAdmin", function (value) {
    _this.attributes.partner_admin = value;
    exposeAttributes(_this, ['partner_admin']);
  });
  // int64 # Partner ID if this user belongs to a Partner
  (0, _defineProperty2.default)(this, "getPartnerId", function () {
    return _this.attributes.partner_id;
  });
  (0, _defineProperty2.default)(this, "setPartnerId", function (value) {
    _this.attributes.partner_id = value;
    exposeAttributes(_this, ['partner_id']);
  });
  // string # Name of the Partner if this user belongs to a Partner
  (0, _defineProperty2.default)(this, "getPartnerName", function () {
    return _this.attributes.partner_name;
  });
  (0, _defineProperty2.default)(this, "setPartnerName", function (value) {
    _this.attributes.partner_name = value;
    exposeAttributes(_this, ['partner_name']);
  });
  // date-time # Last time the user's password was set
  (0, _defineProperty2.default)(this, "getPasswordSetAt", function () {
    return _this.attributes.password_set_at;
  });
  (0, _defineProperty2.default)(this, "setPasswordSetAt", function (value) {
    _this.attributes.password_set_at = value;
    exposeAttributes(_this, ['password_set_at']);
  });
  // int64 # Number of days to allow user to use the same password
  (0, _defineProperty2.default)(this, "getPasswordValidityDays", function () {
    return _this.attributes.password_validity_days;
  });
  (0, _defineProperty2.default)(this, "setPasswordValidityDays", function (value) {
    _this.attributes.password_validity_days = value;
    exposeAttributes(_this, ['password_validity_days']);
  });
  // int64 # Primary group ID for Group Admin scoping
  (0, _defineProperty2.default)(this, "getPrimaryGroupId", function () {
    return _this.attributes.primary_group_id;
  });
  (0, _defineProperty2.default)(this, "setPrimaryGroupId", function (value) {
    _this.attributes.primary_group_id = value;
    exposeAttributes(_this, ['primary_group_id']);
  });
  // int64 # Number of public keys associated with this user
  (0, _defineProperty2.default)(this, "getPublicKeysCount", function () {
    return _this.attributes.public_keys_count;
  });
  (0, _defineProperty2.default)(this, "setPublicKeysCount", function (value) {
    _this.attributes.public_keys_count = value;
    exposeAttributes(_this, ['public_keys_count']);
  });
  // boolean # Deprecated. Use notify_on_all_site_warnings and granular failure notification preferences instead.
  (0, _defineProperty2.default)(this, "getReceiveAdminAlerts", function () {
    return _this.attributes.receive_admin_alerts;
  });
  (0, _defineProperty2.default)(this, "setReceiveAdminAlerts", function (value) {
    _this.attributes.receive_admin_alerts = value;
    exposeAttributes(_this, ['receive_admin_alerts']);
  });
  // boolean # Should the user receive site warnings via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllSiteWarnings", function () {
    return _this.attributes.notify_on_all_site_warnings;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllSiteWarnings", function (value) {
    _this.attributes.notify_on_all_site_warnings = value;
    exposeAttributes(_this, ['notify_on_all_site_warnings']);
  });
  // boolean # Should the user receive sso/scim/ldap configuration/sync failures via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllSsoFailures", function () {
    return _this.attributes.notify_on_all_sso_failures;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllSsoFailures", function (value) {
    _this.attributes.notify_on_all_sso_failures = value;
    exposeAttributes(_this, ['notify_on_all_sso_failures']);
  });
  // boolean # Should the user receive user security events via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllUserSecurityEvents", function () {
    return _this.attributes.notify_on_all_user_security_events;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllUserSecurityEvents", function (value) {
    _this.attributes.notify_on_all_user_security_events = value;
    exposeAttributes(_this, ['notify_on_all_user_security_events']);
  });
  // boolean # Should the user receive pending work failures via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllPendingWorkFailures", function () {
    return _this.attributes.notify_on_all_pending_work_failures;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllPendingWorkFailures", function (value) {
    _this.attributes.notify_on_all_pending_work_failures = value;
    exposeAttributes(_this, ['notify_on_all_pending_work_failures']);
  });
  // boolean # Should the user receive siem failures via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllSiemHttpDestinationFailures", function () {
    return _this.attributes.notify_on_all_siem_http_destination_failures;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllSiemHttpDestinationFailures", function (value) {
    _this.attributes.notify_on_all_siem_http_destination_failures = value;
    exposeAttributes(_this, ['notify_on_all_siem_http_destination_failures']);
  });
  // boolean # Should the user receive sync failures via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllSyncFailures", function () {
    return _this.attributes.notify_on_all_sync_failures;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllSyncFailures", function (value) {
    _this.attributes.notify_on_all_sync_failures = value;
    exposeAttributes(_this, ['notify_on_all_sync_failures']);
  });
  // boolean # Should the user receive automation failures via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllAutomationFailures", function () {
    return _this.attributes.notify_on_all_automation_failures;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllAutomationFailures", function (value) {
    _this.attributes.notify_on_all_automation_failures = value;
    exposeAttributes(_this, ['notify_on_all_automation_failures']);
  });
  // boolean # Should the user receive expectation failures and misses via email?
  (0, _defineProperty2.default)(this, "getNotifyOnAllExpectationFailures", function () {
    return _this.attributes.notify_on_all_expectation_failures;
  });
  (0, _defineProperty2.default)(this, "setNotifyOnAllExpectationFailures", function (value) {
    _this.attributes.notify_on_all_expectation_failures = value;
    exposeAttributes(_this, ['notify_on_all_expectation_failures']);
  });
  // string # 2FA required setting. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed.
  (0, _defineProperty2.default)(this, "getRequire2fa", function () {
    return _this.attributes.require_2fa;
  });
  (0, _defineProperty2.default)(this, "setRequire2fa", function (value) {
    _this.attributes.require_2fa = value;
    exposeAttributes(_this, ['require_2fa']);
  });
  // date-time # Require user to login by specified date otherwise it will be disabled.
  (0, _defineProperty2.default)(this, "getRequireLoginBy", function () {
    return _this.attributes.require_login_by;
  });
  (0, _defineProperty2.default)(this, "setRequireLoginBy", function (value) {
    _this.attributes.require_login_by = value;
    exposeAttributes(_this, ['require_login_by']);
  });
  // boolean # Is 2fa active for the user?
  (0, _defineProperty2.default)(this, "getActive2fa", function () {
    return _this.attributes.active_2fa;
  });
  (0, _defineProperty2.default)(this, "setActive2fa", function (value) {
    _this.attributes.active_2fa = value;
    exposeAttributes(_this, ['active_2fa']);
  });
  // boolean # Is a password change required upon next user login?
  (0, _defineProperty2.default)(this, "getRequirePasswordChange", function () {
    return _this.attributes.require_password_change;
  });
  (0, _defineProperty2.default)(this, "setRequirePasswordChange", function (value) {
    _this.attributes.require_password_change = value;
    exposeAttributes(_this, ['require_password_change']);
  });
  // boolean # Is user's password expired?
  (0, _defineProperty2.default)(this, "getPasswordExpired", function () {
    return _this.attributes.password_expired;
  });
  (0, _defineProperty2.default)(this, "setPasswordExpired", function (value) {
    _this.attributes.password_expired = value;
    exposeAttributes(_this, ['password_expired']);
  });
  // int64 # ID of the internal Group responsible for this Partner User, overriding the Partner default.
  (0, _defineProperty2.default)(this, "getResponsibleGroupId", function () {
    return _this.attributes.responsible_group_id;
  });
  (0, _defineProperty2.default)(this, "setResponsibleGroupId", function (value) {
    _this.attributes.responsible_group_id = value;
    exposeAttributes(_this, ['responsible_group_id']);
  });
  // int64 # ID of the internal User responsible for this Partner User, overriding the Partner default.
  (0, _defineProperty2.default)(this, "getResponsibleUserId", function () {
    return _this.attributes.responsible_user_id;
  });
  (0, _defineProperty2.default)(this, "setResponsibleUserId", function (value) {
    _this.attributes.responsible_user_id = value;
    exposeAttributes(_this, ['responsible_user_id']);
  });
  // boolean # Is the user an allowed to view all (non-billing) site configuration for this site?
  (0, _defineProperty2.default)(this, "getReadonlySiteAdmin", function () {
    return _this.attributes.readonly_site_admin;
  });
  (0, _defineProperty2.default)(this, "setReadonlySiteAdmin", function (value) {
    _this.attributes.readonly_site_admin = value;
    exposeAttributes(_this, ['readonly_site_admin']);
  });
  // boolean # Can this user access the Web app, Desktop app, SDKs, or REST API?  (All of these tools use the API internally, so this is one unified permission set.)
  (0, _defineProperty2.default)(this, "getRestapiPermission", function () {
    return _this.attributes.restapi_permission;
  });
  (0, _defineProperty2.default)(this, "setRestapiPermission", function (value) {
    _this.attributes.restapi_permission = value;
    exposeAttributes(_this, ['restapi_permission']);
  });
  // boolean # Can the user access the S3-compatible endpoint? Defaults to true.
  (0, _defineProperty2.default)(this, "getS3CompatibleEndpointPermission", function () {
    return _this.attributes.s3_compatible_endpoint_permission;
  });
  (0, _defineProperty2.default)(this, "setS3CompatibleEndpointPermission", function (value) {
    _this.attributes.s3_compatible_endpoint_permission = value;
    exposeAttributes(_this, ['s3_compatible_endpoint_permission']);
  });
  // boolean # Does this user manage it's own credentials or is it a shared/bot user?
  (0, _defineProperty2.default)(this, "getSelfManaged", function () {
    return _this.attributes.self_managed;
  });
  (0, _defineProperty2.default)(this, "setSelfManaged", function (value) {
    _this.attributes.self_managed = value;
    exposeAttributes(_this, ['self_managed']);
  });
  // boolean # Can the user access with SFTP?
  (0, _defineProperty2.default)(this, "getSftpPermission", function () {
    return _this.attributes.sftp_permission;
  });
  (0, _defineProperty2.default)(this, "setSftpPermission", function (value) {
    _this.attributes.sftp_permission = value;
    exposeAttributes(_this, ['sftp_permission']);
  });
  // boolean # Is the user an administrator for this site?
  (0, _defineProperty2.default)(this, "getSiteAdmin", function () {
    return _this.attributes.site_admin;
  });
  (0, _defineProperty2.default)(this, "setSiteAdmin", function (value) {
    _this.attributes.site_admin = value;
    exposeAttributes(_this, ['site_admin']);
  });
  // boolean # Whether the user is an administrator of their own Custom Workspace. Does not reflect administration granted through Permissions.
  (0, _defineProperty2.default)(this, "getWorkspaceAdmin", function () {
    return _this.attributes.workspace_admin;
  });
  (0, _defineProperty2.default)(this, "setWorkspaceAdmin", function (value) {
    _this.attributes.workspace_admin = value;
    exposeAttributes(_this, ['workspace_admin']);
  });
  // int64 # Site ID
  (0, _defineProperty2.default)(this, "getSiteId", function () {
    return _this.attributes.site_id;
  });
  (0, _defineProperty2.default)(this, "setSiteId", function (value) {
    _this.attributes.site_id = value;
    exposeAttributes(_this, ['site_id']);
  });
  // int64 # ID of the Workspace the user belongs to. 0 is the Default Workspace.
  (0, _defineProperty2.default)(this, "getWorkspaceId", function () {
    return _this.attributes.workspace_id;
  });
  (0, _defineProperty2.default)(this, "setWorkspaceId", function (value) {
    _this.attributes.workspace_id = value;
    exposeAttributes(_this, ['workspace_id']);
  });
  // int64 # Workspace ID the user should land in by default when more than one Workspace is available.
  (0, _defineProperty2.default)(this, "getPreferredWorkspaceId", function () {
    return _this.attributes.preferred_workspace_id;
  });
  (0, _defineProperty2.default)(this, "setPreferredWorkspaceId", function (value) {
    _this.attributes.preferred_workspace_id = value;
    exposeAttributes(_this, ['preferred_workspace_id']);
  });
  // boolean # Skip Welcome page in the UI?
  (0, _defineProperty2.default)(this, "getSkipWelcomeScreen", function () {
    return _this.attributes.skip_welcome_screen;
  });
  (0, _defineProperty2.default)(this, "setSkipWelcomeScreen", function (value) {
    _this.attributes.skip_welcome_screen = value;
    exposeAttributes(_this, ['skip_welcome_screen']);
  });
  // string # FTP TLS session reuse requirement: use_system_setting, always_require, or never_require
  (0, _defineProperty2.default)(this, "getFtpTlsSessionReuseRequired", function () {
    return _this.attributes.ftp_tls_session_reuse_required;
  });
  (0, _defineProperty2.default)(this, "setFtpTlsSessionReuseRequired", function (value) {
    _this.attributes.ftp_tls_session_reuse_required = value;
    exposeAttributes(_this, ['ftp_tls_session_reuse_required']);
  });
  // string # SSL required setting
  (0, _defineProperty2.default)(this, "getSslRequired", function () {
    return _this.attributes.ssl_required;
  });
  (0, _defineProperty2.default)(this, "setSslRequired", function (value) {
    _this.attributes.ssl_required = value;
    exposeAttributes(_this, ['ssl_required']);
  });
  // int64 # SSO (Single Sign On) strategy ID for the user, if applicable.
  (0, _defineProperty2.default)(this, "getSsoStrategyId", function () {
    return _this.attributes.sso_strategy_id;
  });
  (0, _defineProperty2.default)(this, "setSsoStrategyId", function (value) {
    _this.attributes.sso_strategy_id = value;
    exposeAttributes(_this, ['sso_strategy_id']);
  });
  // boolean # Is this user managed by a SsoStrategy?
  (0, _defineProperty2.default)(this, "getExternallyManaged", function () {
    return _this.attributes.externally_managed;
  });
  (0, _defineProperty2.default)(this, "setExternallyManaged", function (value) {
    _this.attributes.externally_managed = value;
    exposeAttributes(_this, ['externally_managed']);
  });
  // string # Comma-separated list of Tags for this user. Tags are used for other features, such as UserLifecycleRules, which can target specific tags.  Tags must only contain lowercase letters, numbers, and hyphens.
  (0, _defineProperty2.default)(this, "getTags", function () {
    return _this.attributes.tags;
  });
  (0, _defineProperty2.default)(this, "setTags", function (value) {
    _this.attributes.tags = value;
    exposeAttributes(_this, ['tags']);
  });
  // string # User time zone
  (0, _defineProperty2.default)(this, "getTimeZone", function () {
    return _this.attributes.time_zone;
  });
  (0, _defineProperty2.default)(this, "setTimeZone", function (value) {
    _this.attributes.time_zone = value;
    exposeAttributes(_this, ['time_zone']);
  });
  // string # Type(s) of 2FA methods in use, for programmatic use.  Will be either `sms`, `totp`, `webauthn`, `yubi`, `email`, or multiple values sorted alphabetically and joined by an underscore.  Does not specify whether user has more than one of a given method.
  (0, _defineProperty2.default)(this, "getTypeOf2fa", function () {
    return _this.attributes.type_of_2fa;
  });
  (0, _defineProperty2.default)(this, "setTypeOf2fa", function (value) {
    _this.attributes.type_of_2fa = value;
    exposeAttributes(_this, ['type_of_2fa']);
  });
  // string # Type(s) of 2FA methods in use, formatted for displaying in the UI.  Unlike `type_of_2fa`, this value will make clear when a user has more than 1 of the same type of method.
  (0, _defineProperty2.default)(this, "getTypeOf2faForDisplay", function () {
    return _this.attributes.type_of_2fa_for_display;
  });
  (0, _defineProperty2.default)(this, "setTypeOf2faForDisplay", function (value) {
    _this.attributes.type_of_2fa_for_display = value;
    exposeAttributes(_this, ['type_of_2fa_for_display']);
  });
  // string # If filesystem layout is user_root, this path is the root path the user is fixed to for all interfaces. If the filesystem layout is site_root or partner_root, this acts as a root folder only for FTP and SFTP (SFTP applicability also requires a site-wide setting to be set). For partner_root layout, this path is relative to the Partner root folder for all callers and blank opts out of an additional protocol root. In this situation, this path is not applied to the API, Desktop, or Web interface.
  (0, _defineProperty2.default)(this, "getUserRoot", function () {
    return _this.attributes.user_root;
  });
  (0, _defineProperty2.default)(this, "setUserRoot", function (value) {
    _this.attributes.user_root = value;
    exposeAttributes(_this, ['user_root']);
  });
  // string # Home folder for FTP/SFTP. For users with the partner_root filesystem layout, this path is relative to the Partner root folder. In all other cases, it is an absolute path. Only applies to FTP and SFTP, and not any other interface.
  (0, _defineProperty2.default)(this, "getUserHome", function () {
    return _this.attributes.user_home;
  });
  (0, _defineProperty2.default)(this, "setUserHome", function (value) {
    _this.attributes.user_home = value;
    exposeAttributes(_this, ['user_home']);
  });
  // int64 # Number of days remaining until password expires
  (0, _defineProperty2.default)(this, "getDaysRemainingUntilPasswordExpire", function () {
    return _this.attributes.days_remaining_until_password_expire;
  });
  (0, _defineProperty2.default)(this, "setDaysRemainingUntilPasswordExpire", function (value) {
    _this.attributes.days_remaining_until_password_expire = value;
    exposeAttributes(_this, ['days_remaining_until_password_expire']);
  });
  // date-time # Password expiration datetime
  (0, _defineProperty2.default)(this, "getPasswordExpireAt", function () {
    return _this.attributes.password_expire_at;
  });
  (0, _defineProperty2.default)(this, "setPasswordExpireAt", function (value) {
    _this.attributes.password_expire_at = value;
    exposeAttributes(_this, ['password_expire_at']);
  });
  // file # An image file for your user avatar.
  (0, _defineProperty2.default)(this, "getAvatarFile", function () {
    return _this.attributes.avatar_file;
  });
  (0, _defineProperty2.default)(this, "setAvatarFile", function (value) {
    _this.attributes.avatar_file = value;
    exposeAttributes(_this, ['avatar_file']);
  });
  // boolean # If true, the avatar will be deleted.
  (0, _defineProperty2.default)(this, "getAvatarDelete", function () {
    return _this.attributes.avatar_delete;
  });
  (0, _defineProperty2.default)(this, "setAvatarDelete", function (value) {
    _this.attributes.avatar_delete = value;
    exposeAttributes(_this, ['avatar_delete']);
  });
  // string # Used for changing a password on an existing user.
  (0, _defineProperty2.default)(this, "getChangePassword", function () {
    return _this.attributes.change_password;
  });
  (0, _defineProperty2.default)(this, "setChangePassword", function (value) {
    _this.attributes.change_password = value;
    exposeAttributes(_this, ['change_password']);
  });
  // string # Optional, but if provided, we will ensure that it matches the value sent in `change_password`.
  (0, _defineProperty2.default)(this, "getChangePasswordConfirmation", function () {
    return _this.attributes.change_password_confirmation;
  });
  (0, _defineProperty2.default)(this, "setChangePasswordConfirmation", function (value) {
    _this.attributes.change_password_confirmation = value;
    exposeAttributes(_this, ['change_password_confirmation']);
  });
  // string # Permission to grant on the User Root upon creation, or on the Workspace root when the User Root is blank. For the Default Workspace, a blank User Root uses the site root. `admin` on a Custom Workspace's root grants Workspace Administrator access; on a subfolder it grants Folder Admin access. Can be blank or `admin`, `full`, `read`, `write`, `list`, `read+write`, `list+write`, or `history`.
  (0, _defineProperty2.default)(this, "getGrantPermission", function () {
    return _this.attributes.grant_permission;
  });
  (0, _defineProperty2.default)(this, "setGrantPermission", function (value) {
    _this.attributes.grant_permission = value;
    exposeAttributes(_this, ['grant_permission']);
  });
  // int64 # Group ID to associate this user with.
  (0, _defineProperty2.default)(this, "getGroupId", function () {
    return _this.attributes.group_id;
  });
  (0, _defineProperty2.default)(this, "setGroupId", function (value) {
    _this.attributes.group_id = value;
    exposeAttributes(_this, ['group_id']);
  });
  // string # Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash methods are MD5, SHA1, and SHA256.
  (0, _defineProperty2.default)(this, "getImportedPasswordHash", function () {
    return _this.attributes.imported_password_hash;
  });
  (0, _defineProperty2.default)(this, "setImportedPasswordHash", function (value) {
    _this.attributes.imported_password_hash = value;
    exposeAttributes(_this, ['imported_password_hash']);
  });
  // string # User password.
  (0, _defineProperty2.default)(this, "getPassword", function () {
    return _this.attributes.password;
  });
  (0, _defineProperty2.default)(this, "setPassword", function (value) {
    _this.attributes.password = value;
    exposeAttributes(_this, ['password']);
  });
  // string # Optional, but if provided, we will ensure that it matches the value sent in `password`.
  (0, _defineProperty2.default)(this, "getPasswordConfirmation", function () {
    return _this.attributes.password_confirmation;
  });
  (0, _defineProperty2.default)(this, "setPasswordConfirmation", function (value) {
    _this.attributes.password_confirmation = value;
    exposeAttributes(_this, ['password_confirmation']);
  });
  // boolean # Signifies that the user has read all the announcements in the UI.
  (0, _defineProperty2.default)(this, "getAnnouncementsRead", function () {
    return _this.attributes.announcements_read;
  });
  (0, _defineProperty2.default)(this, "setAnnouncementsRead", function (value) {
    _this.attributes.announcements_read = value;
    exposeAttributes(_this, ['announcements_read']);
  });
  // boolean # If true when changing authentication_method from `password` to `sso`, remove all two-factor methods; ignored in all other cases. Whenever this is true and the user has a two-factor method whose setup is complete, the request requires re-authentication.
  (0, _defineProperty2.default)(this, "getClear2fa", function () {
    return _this.attributes.clear_2fa;
  });
  (0, _defineProperty2.default)(this, "setClear2fa", function (value) {
    _this.attributes.clear_2fa = value;
    exposeAttributes(_this, ['clear_2fa']);
  });
  // boolean # Required when assigning a Partner to an existing non-Partner user. If true, convert the user by assigning the partner_id provided.
  (0, _defineProperty2.default)(this, "getConvertToPartnerUser", function () {
    return _this.attributes.convert_to_partner_user;
  });
  (0, _defineProperty2.default)(this, "setConvertToPartnerUser", function (value) {
    _this.attributes.convert_to_partner_user = value;
    exposeAttributes(_this, ['convert_to_partner_user']);
  });
  // Trigger 2FA Reset process for user who has lost access to their existing 2FA methods
  (0, _defineProperty2.default)(this, "user2faReset", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee() {
    var params,
      _args = arguments;
    return _regenerator.default.wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          params = _args.length > 0 && _args[0] !== undefined ? _args[0] : {};
          if (_this.attributes.id) {
            _context.next = 1;
            break;
          }
          throw new errors.EmptyPropertyError('Current object has no id');
        case 1:
          if ((0, _utils.isObject)(params)) {
            _context.next = 2;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 2:
          // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
          params = _objectSpread({}, params);
          params.id = _this.attributes.id;
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          if (params.id) {
            _context.next = 5;
            break;
          }
          if (!_this.attributes.id) {
            _context.next = 4;
            break;
          }
          params.id = _this.id;
          _context.next = 5;
          break;
        case 4:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 5:
          _context.next = 6;
          return _Api.default.sendRequest("/users/".concat(encodeURIComponent(params.id), "/2fa/reset"), 'POST', params, _this.options);
        case 6:
        case "end":
          return _context.stop();
      }
    }, _callee);
  })));
  // Resend user welcome email
  (0, _defineProperty2.default)(this, "resendWelcomeEmail", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee2() {
    var params,
      _args2 = arguments;
    return _regenerator.default.wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          params = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : {};
          if (_this.attributes.id) {
            _context2.next = 1;
            break;
          }
          throw new errors.EmptyPropertyError('Current object has no id');
        case 1:
          if ((0, _utils.isObject)(params)) {
            _context2.next = 2;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 2:
          // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
          params = _objectSpread({}, params);
          params.id = _this.attributes.id;
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context2.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          if (params.id) {
            _context2.next = 5;
            break;
          }
          if (!_this.attributes.id) {
            _context2.next = 4;
            break;
          }
          params.id = _this.id;
          _context2.next = 5;
          break;
        case 4:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 5:
          _context2.next = 6;
          return _Api.default.sendRequest("/users/".concat(encodeURIComponent(params.id), "/resend_welcome_email"), 'POST', params, _this.options);
        case 6:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  })));
  // Unlock user who has been locked out due to failed logins
  (0, _defineProperty2.default)(this, "unlock", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee3() {
    var params,
      _args3 = arguments;
    return _regenerator.default.wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          params = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : {};
          if (_this.attributes.id) {
            _context3.next = 1;
            break;
          }
          throw new errors.EmptyPropertyError('Current object has no id');
        case 1:
          if ((0, _utils.isObject)(params)) {
            _context3.next = 2;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 2:
          // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
          params = _objectSpread({}, params);
          params.id = _this.attributes.id;
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context3.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          if (params.id) {
            _context3.next = 5;
            break;
          }
          if (!_this.attributes.id) {
            _context3.next = 4;
            break;
          }
          params.id = _this.id;
          _context3.next = 5;
          break;
        case 4:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 5:
          _context3.next = 6;
          return _Api.default.sendRequest("/users/".concat(encodeURIComponent(params.id), "/unlock"), 'POST', params, _this.options);
        case 6:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  })));
  // Parameters:
  //   avatar_file - file - An image file for your user avatar.
  //   avatar_delete - boolean - If true, the avatar will be deleted.
  //   change_password - string - Used for changing a password on an existing user.
  //   change_password_confirmation - string - Optional, but if provided, we will ensure that it matches the value sent in `change_password`.
  //   email - string - User's email.
  //   grant_permission - string - Permission to grant on the User Root upon creation, or on the Workspace root when the User Root is blank. For the Default Workspace, a blank User Root uses the site root. `admin` on a Custom Workspace's root grants Workspace Administrator access; on a subfolder it grants Folder Admin access. Can be blank or `admin`, `full`, `read`, `write`, `list`, `read+write`, `list+write`, or `history`.
  //   group_id - int64 - Group ID to associate this user with.
  //   group_ids - string - A list of group ids to associate this user with.  Comma delimited.
  //   imported_password_hash - string - Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash methods are MD5, SHA1, and SHA256.
  //   password - string - User password.
  //   password_confirmation - string - Optional, but if provided, we will ensure that it matches the value sent in `password`.
  //   announcements_read - boolean - Signifies that the user has read all the announcements in the UI.
  //   ai_assistant_personality_id - int64 - AI Assistant Personality ID assigned directly to this user, if any.
  //   allowed_ips - string - A list of allowed IPs if applicable.  Newline delimited
  //   attachments_permission - boolean - DEPRECATED: If `true`, the user can user create Bundles (aka Share Links). Use the bundle permission instead.
  //   authenticate_until - string - Scheduled Date/Time at which user will be deactivated
  //   authentication_method - string - How is this user authenticated?
  //   billing_permission - boolean - Allow this user to perform operations on the account, payments, and invoices?
  //   bypass_user_lifecycle_rules - boolean - Exempt this user from user lifecycle rules?
  //   bypass_site_allowed_ips - boolean - Allow this user to skip site-wide IP blacklists?
  //   dav_permission - boolean - Can the user connect with WebDAV?
  //   desktop_configuration_profile_id - int64 - Desktop Configuration Profile ID assigned directly to this user, if any.
  //   preferred_workspace_id - int64 - Workspace ID the user should land in by default when more than one Workspace is available.
  //   disabled - boolean - Is user disabled? Disabled users cannot log in, and do not count for billing purposes. Users can be automatically disabled after an inactivity period via a Site setting or schedule to be deactivated after specific date.
  //   filesystem_layout - string - File system layout
  //   ftp_permission - boolean - Can the user access with FTP/FTPS?
  //   header_text - string - Text to display to the user in the header of the UI
  //   integration_centric_profile_id - int64 - Integration Centric Profile ID assigned directly to this user, if any.
  //   language - string - Preferred language
  //   notification_daily_send_time - int64 - Hour of the day at which daily notifications should be sent. Can be in range 0 to 23
  //   name - string - User's full name
  //   company - string - User's company
  //   notes - string - Any internal notes on the user
  //   office_integration_enabled - boolean - Enable integration with Office for the web?
  //   partner_admin - boolean - Is this user a Partner administrator?
  //   partner_id - int64 - Partner ID if this user belongs to a Partner
  //   password_validity_days - int64 - Number of days to allow user to use the same password
  //   primary_group_id - int64 - Primary group ID for Group Admin scoping
  //   readonly_site_admin - boolean - Is the user an allowed to view all (non-billing) site configuration for this site?
  //   receive_admin_alerts - boolean - Deprecated. Use notify_on_all_site_warnings and granular failure notification preferences instead.
  //   notify_on_all_site_warnings - boolean - Should the user receive site warnings via email?
  //   notify_on_all_sso_failures - boolean - Should the user receive sso/scim/ldap configuration/sync failures via email?
  //   notify_on_all_user_security_events - boolean - Should the user receive user security events via email?
  //   notify_on_all_pending_work_failures - boolean - Should the user receive pending work failures via email?
  //   notify_on_all_siem_http_destination_failures - boolean - Should the user receive siem failures via email?
  //   notify_on_all_sync_failures - boolean - Should the user receive sync failures via email?
  //   notify_on_all_automation_failures - boolean - Should the user receive automation failures via email?
  //   notify_on_all_expectation_failures - boolean - Should the user receive expectation failures and misses via email?
  //   require_login_by - string - Require user to login by specified date otherwise it will be disabled.
  //   require_password_change - boolean - Is a password change required upon next user login?
  //   responsible_group_id - int64 - ID of the internal Group responsible for this Partner User, overriding the Partner default.
  //   responsible_user_id - int64 - ID of the internal User responsible for this Partner User, overriding the Partner default.
  //   restapi_permission - boolean - Can this user access the Web app, Desktop app, SDKs, or REST API?  (All of these tools use the API internally, so this is one unified permission set.)
  //   s3_compatible_endpoint_permission - boolean - Can the user access the S3-compatible endpoint? Defaults to true.
  //   self_managed - boolean - Does this user manage it's own credentials or is it a shared/bot user?
  //   sftp_permission - boolean - Can the user access with SFTP?
  //   site_admin - boolean - Is the user an administrator for this site?
  //   skip_welcome_screen - boolean - Skip Welcome page in the UI?
  //   ssl_required - string - SSL required setting
  //   ftp_tls_session_reuse_required - string - FTP TLS session reuse requirement: use_system_setting, always_require, or never_require
  //   sso_strategy_id - int64 - SSO (Single Sign On) strategy ID for the user, if applicable.
  //   require_2fa - string - 2FA required setting. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed.
  //   tags - string - Comma-separated list of Tags for this user. Tags are used for other features, such as UserLifecycleRules, which can target specific tags.  Tags must only contain lowercase letters, numbers, and hyphens.
  //   time_zone - string - User time zone
  //   user_root - string - If filesystem layout is user_root, this path is the root path the user is fixed to for all interfaces. If the filesystem layout is site_root or partner_root, this acts as a root folder only for FTP and SFTP (SFTP applicability also requires a site-wide setting to be set). For partner_root layout, this path is relative to the Partner root folder for all callers and blank opts out of an additional protocol root. In this situation, this path is not applied to the API, Desktop, or Web interface.
  //   user_home - string - Home folder for FTP/SFTP. For users with the partner_root filesystem layout, this path is relative to the Partner root folder. In all other cases, it is an absolute path. Only applies to FTP and SFTP, and not any other interface.
  //   workspace_admin - boolean - Whether the user is an administrator of their own Custom Workspace. Does not reflect administration granted through Permissions.
  //   username - string - User's username
  //   workspace_id - int64 - Workspace ID. Only Site Administrators can change this field. Values supplied by Workspace Administrators, Group Administrators, or other non-Site Administrators using `/user` are ignored.
  //   clear_2fa - boolean - If true when changing authentication_method from `password` to `sso`, remove all two-factor methods; ignored in all other cases. Whenever this is true and the user has a two-factor method whose setup is complete, the request requires re-authentication.
  //   convert_to_partner_user - boolean - Required when assigning a Partner to an existing non-Partner user. If true, convert the user by assigning the partner_id provided.
  (0, _defineProperty2.default)(this, "update", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee4() {
    var params,
      response,
      _args4 = arguments;
    return _regenerator.default.wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          params = _args4.length > 0 && _args4[0] !== undefined ? _args4[0] : {};
          if (_this.attributes.id) {
            _context4.next = 1;
            break;
          }
          throw new errors.EmptyPropertyError('Current object has no id');
        case 1:
          if ((0, _utils.isObject)(params)) {
            _context4.next = 2;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 2:
          // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
          params = _objectSpread({}, params);
          params.id = _this.attributes.id;
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context4.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          if (!((0, _utils.isArray)(params.avatar_delete) || (0, _utils.isObject)(params.avatar_delete))) {
            _context4.next = 4;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: avatar_delete must be of type Boolean, received ".concat((0, _utils.getType)(params.avatar_delete)));
        case 4:
          if (!(params.change_password !== undefined && params.change_password !== null && !(0, _utils.isString)(params.change_password))) {
            _context4.next = 5;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: change_password must be of type String, received ".concat((0, _utils.getType)(params.change_password)));
        case 5:
          if (!(params.change_password_confirmation !== undefined && params.change_password_confirmation !== null && !(0, _utils.isString)(params.change_password_confirmation))) {
            _context4.next = 6;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: change_password_confirmation must be of type String, received ".concat((0, _utils.getType)(params.change_password_confirmation)));
        case 6:
          if (!(params.email !== undefined && params.email !== null && !(0, _utils.isString)(params.email))) {
            _context4.next = 7;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: email must be of type String, received ".concat((0, _utils.getType)(params.email)));
        case 7:
          if (!(params.grant_permission !== undefined && params.grant_permission !== null && !(0, _utils.isString)(params.grant_permission))) {
            _context4.next = 8;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: grant_permission must be of type String, received ".concat((0, _utils.getType)(params.grant_permission)));
        case 8:
          if (!(params.group_id !== undefined && params.group_id !== null && !(0, _utils.isInt)(params.group_id))) {
            _context4.next = 9;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: group_id must be of type Int, received ".concat((0, _utils.getType)(params.group_id)));
        case 9:
          if (!(params.group_ids !== undefined && params.group_ids !== null && !(0, _utils.isString)(params.group_ids))) {
            _context4.next = 10;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: group_ids must be of type String, received ".concat((0, _utils.getType)(params.group_ids)));
        case 10:
          if (!(params.imported_password_hash !== undefined && params.imported_password_hash !== null && !(0, _utils.isString)(params.imported_password_hash))) {
            _context4.next = 11;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: imported_password_hash must be of type String, received ".concat((0, _utils.getType)(params.imported_password_hash)));
        case 11:
          if (!(params.password !== undefined && params.password !== null && !(0, _utils.isString)(params.password))) {
            _context4.next = 12;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: password must be of type String, received ".concat((0, _utils.getType)(params.password)));
        case 12:
          if (!(params.password_confirmation !== undefined && params.password_confirmation !== null && !(0, _utils.isString)(params.password_confirmation))) {
            _context4.next = 13;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: password_confirmation must be of type String, received ".concat((0, _utils.getType)(params.password_confirmation)));
        case 13:
          if (!((0, _utils.isArray)(params.announcements_read) || (0, _utils.isObject)(params.announcements_read))) {
            _context4.next = 14;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: announcements_read must be of type Boolean, received ".concat((0, _utils.getType)(params.announcements_read)));
        case 14:
          if (!(params.ai_assistant_personality_id !== undefined && params.ai_assistant_personality_id !== null && !(0, _utils.isInt)(params.ai_assistant_personality_id))) {
            _context4.next = 15;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: ai_assistant_personality_id must be of type Int, received ".concat((0, _utils.getType)(params.ai_assistant_personality_id)));
        case 15:
          if (!(params.allowed_ips !== undefined && params.allowed_ips !== null && !(0, _utils.isString)(params.allowed_ips))) {
            _context4.next = 16;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: allowed_ips must be of type String, received ".concat((0, _utils.getType)(params.allowed_ips)));
        case 16:
          if (!((0, _utils.isArray)(params.attachments_permission) || (0, _utils.isObject)(params.attachments_permission))) {
            _context4.next = 17;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: attachments_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.attachments_permission)));
        case 17:
          if (!(params.authenticate_until !== undefined && params.authenticate_until !== null && !(0, _utils.isString)(params.authenticate_until))) {
            _context4.next = 18;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: authenticate_until must be of type String, received ".concat((0, _utils.getType)(params.authenticate_until)));
        case 18:
          if (!(params.authentication_method !== undefined && params.authentication_method !== null && !(0, _utils.isString)(params.authentication_method))) {
            _context4.next = 19;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: authentication_method must be of type String, received ".concat((0, _utils.getType)(params.authentication_method)));
        case 19:
          if (!((0, _utils.isArray)(params.billing_permission) || (0, _utils.isObject)(params.billing_permission))) {
            _context4.next = 20;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: billing_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.billing_permission)));
        case 20:
          if (!((0, _utils.isArray)(params.bypass_user_lifecycle_rules) || (0, _utils.isObject)(params.bypass_user_lifecycle_rules))) {
            _context4.next = 21;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: bypass_user_lifecycle_rules must be of type Boolean, received ".concat((0, _utils.getType)(params.bypass_user_lifecycle_rules)));
        case 21:
          if (!((0, _utils.isArray)(params.bypass_site_allowed_ips) || (0, _utils.isObject)(params.bypass_site_allowed_ips))) {
            _context4.next = 22;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: bypass_site_allowed_ips must be of type Boolean, received ".concat((0, _utils.getType)(params.bypass_site_allowed_ips)));
        case 22:
          if (!((0, _utils.isArray)(params.dav_permission) || (0, _utils.isObject)(params.dav_permission))) {
            _context4.next = 23;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: dav_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.dav_permission)));
        case 23:
          if (!(params.desktop_configuration_profile_id !== undefined && params.desktop_configuration_profile_id !== null && !(0, _utils.isInt)(params.desktop_configuration_profile_id))) {
            _context4.next = 24;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: desktop_configuration_profile_id must be of type Int, received ".concat((0, _utils.getType)(params.desktop_configuration_profile_id)));
        case 24:
          if (!(params.preferred_workspace_id !== undefined && params.preferred_workspace_id !== null && !(0, _utils.isInt)(params.preferred_workspace_id))) {
            _context4.next = 25;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: preferred_workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.preferred_workspace_id)));
        case 25:
          if (!((0, _utils.isArray)(params.disabled) || (0, _utils.isObject)(params.disabled))) {
            _context4.next = 26;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: disabled must be of type Boolean, received ".concat((0, _utils.getType)(params.disabled)));
        case 26:
          if (!(params.filesystem_layout !== undefined && params.filesystem_layout !== null && !(0, _utils.isString)(params.filesystem_layout))) {
            _context4.next = 27;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: filesystem_layout must be of type String, received ".concat((0, _utils.getType)(params.filesystem_layout)));
        case 27:
          if (!((0, _utils.isArray)(params.ftp_permission) || (0, _utils.isObject)(params.ftp_permission))) {
            _context4.next = 28;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: ftp_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.ftp_permission)));
        case 28:
          if (!(params.header_text !== undefined && params.header_text !== null && !(0, _utils.isString)(params.header_text))) {
            _context4.next = 29;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: header_text must be of type String, received ".concat((0, _utils.getType)(params.header_text)));
        case 29:
          if (!(params.integration_centric_profile_id !== undefined && params.integration_centric_profile_id !== null && !(0, _utils.isInt)(params.integration_centric_profile_id))) {
            _context4.next = 30;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: integration_centric_profile_id must be of type Int, received ".concat((0, _utils.getType)(params.integration_centric_profile_id)));
        case 30:
          if (!(params.language !== undefined && params.language !== null && !(0, _utils.isString)(params.language))) {
            _context4.next = 31;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: language must be of type String, received ".concat((0, _utils.getType)(params.language)));
        case 31:
          if (!(params.notification_daily_send_time !== undefined && params.notification_daily_send_time !== null && !(0, _utils.isInt)(params.notification_daily_send_time))) {
            _context4.next = 32;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notification_daily_send_time must be of type Int, received ".concat((0, _utils.getType)(params.notification_daily_send_time)));
        case 32:
          if (!(params.name !== undefined && params.name !== null && !(0, _utils.isString)(params.name))) {
            _context4.next = 33;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: name must be of type String, received ".concat((0, _utils.getType)(params.name)));
        case 33:
          if (!(params.company !== undefined && params.company !== null && !(0, _utils.isString)(params.company))) {
            _context4.next = 34;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: company must be of type String, received ".concat((0, _utils.getType)(params.company)));
        case 34:
          if (!(params.notes !== undefined && params.notes !== null && !(0, _utils.isString)(params.notes))) {
            _context4.next = 35;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notes must be of type String, received ".concat((0, _utils.getType)(params.notes)));
        case 35:
          if (!((0, _utils.isArray)(params.office_integration_enabled) || (0, _utils.isObject)(params.office_integration_enabled))) {
            _context4.next = 36;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: office_integration_enabled must be of type Boolean, received ".concat((0, _utils.getType)(params.office_integration_enabled)));
        case 36:
          if (!((0, _utils.isArray)(params.partner_admin) || (0, _utils.isObject)(params.partner_admin))) {
            _context4.next = 37;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: partner_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.partner_admin)));
        case 37:
          if (!(params.partner_id !== undefined && params.partner_id !== null && !(0, _utils.isInt)(params.partner_id))) {
            _context4.next = 38;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: partner_id must be of type Int, received ".concat((0, _utils.getType)(params.partner_id)));
        case 38:
          if (!(params.password_validity_days !== undefined && params.password_validity_days !== null && !(0, _utils.isInt)(params.password_validity_days))) {
            _context4.next = 39;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: password_validity_days must be of type Int, received ".concat((0, _utils.getType)(params.password_validity_days)));
        case 39:
          if (!(params.primary_group_id !== undefined && params.primary_group_id !== null && !(0, _utils.isInt)(params.primary_group_id))) {
            _context4.next = 40;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: primary_group_id must be of type Int, received ".concat((0, _utils.getType)(params.primary_group_id)));
        case 40:
          if (!((0, _utils.isArray)(params.readonly_site_admin) || (0, _utils.isObject)(params.readonly_site_admin))) {
            _context4.next = 41;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: readonly_site_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.readonly_site_admin)));
        case 41:
          if (!((0, _utils.isArray)(params.receive_admin_alerts) || (0, _utils.isObject)(params.receive_admin_alerts))) {
            _context4.next = 42;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: receive_admin_alerts must be of type Boolean, received ".concat((0, _utils.getType)(params.receive_admin_alerts)));
        case 42:
          if (!((0, _utils.isArray)(params.notify_on_all_site_warnings) || (0, _utils.isObject)(params.notify_on_all_site_warnings))) {
            _context4.next = 43;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_site_warnings must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_site_warnings)));
        case 43:
          if (!((0, _utils.isArray)(params.notify_on_all_sso_failures) || (0, _utils.isObject)(params.notify_on_all_sso_failures))) {
            _context4.next = 44;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_sso_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_sso_failures)));
        case 44:
          if (!((0, _utils.isArray)(params.notify_on_all_user_security_events) || (0, _utils.isObject)(params.notify_on_all_user_security_events))) {
            _context4.next = 45;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_user_security_events must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_user_security_events)));
        case 45:
          if (!((0, _utils.isArray)(params.notify_on_all_pending_work_failures) || (0, _utils.isObject)(params.notify_on_all_pending_work_failures))) {
            _context4.next = 46;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_pending_work_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_pending_work_failures)));
        case 46:
          if (!((0, _utils.isArray)(params.notify_on_all_siem_http_destination_failures) || (0, _utils.isObject)(params.notify_on_all_siem_http_destination_failures))) {
            _context4.next = 47;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_siem_http_destination_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_siem_http_destination_failures)));
        case 47:
          if (!((0, _utils.isArray)(params.notify_on_all_sync_failures) || (0, _utils.isObject)(params.notify_on_all_sync_failures))) {
            _context4.next = 48;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_sync_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_sync_failures)));
        case 48:
          if (!((0, _utils.isArray)(params.notify_on_all_automation_failures) || (0, _utils.isObject)(params.notify_on_all_automation_failures))) {
            _context4.next = 49;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_automation_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_automation_failures)));
        case 49:
          if (!((0, _utils.isArray)(params.notify_on_all_expectation_failures) || (0, _utils.isObject)(params.notify_on_all_expectation_failures))) {
            _context4.next = 50;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notify_on_all_expectation_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_expectation_failures)));
        case 50:
          if (!(params.require_login_by !== undefined && params.require_login_by !== null && !(0, _utils.isString)(params.require_login_by))) {
            _context4.next = 51;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: require_login_by must be of type String, received ".concat((0, _utils.getType)(params.require_login_by)));
        case 51:
          if (!((0, _utils.isArray)(params.require_password_change) || (0, _utils.isObject)(params.require_password_change))) {
            _context4.next = 52;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: require_password_change must be of type Boolean, received ".concat((0, _utils.getType)(params.require_password_change)));
        case 52:
          if (!(params.responsible_group_id !== undefined && params.responsible_group_id !== null && !(0, _utils.isInt)(params.responsible_group_id))) {
            _context4.next = 53;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: responsible_group_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_group_id)));
        case 53:
          if (!(params.responsible_user_id !== undefined && params.responsible_user_id !== null && !(0, _utils.isInt)(params.responsible_user_id))) {
            _context4.next = 54;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: responsible_user_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_user_id)));
        case 54:
          if (!((0, _utils.isArray)(params.restapi_permission) || (0, _utils.isObject)(params.restapi_permission))) {
            _context4.next = 55;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: restapi_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.restapi_permission)));
        case 55:
          if (!((0, _utils.isArray)(params.s3_compatible_endpoint_permission) || (0, _utils.isObject)(params.s3_compatible_endpoint_permission))) {
            _context4.next = 56;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: s3_compatible_endpoint_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.s3_compatible_endpoint_permission)));
        case 56:
          if (!((0, _utils.isArray)(params.self_managed) || (0, _utils.isObject)(params.self_managed))) {
            _context4.next = 57;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: self_managed must be of type Boolean, received ".concat((0, _utils.getType)(params.self_managed)));
        case 57:
          if (!((0, _utils.isArray)(params.sftp_permission) || (0, _utils.isObject)(params.sftp_permission))) {
            _context4.next = 58;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: sftp_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.sftp_permission)));
        case 58:
          if (!((0, _utils.isArray)(params.site_admin) || (0, _utils.isObject)(params.site_admin))) {
            _context4.next = 59;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: site_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.site_admin)));
        case 59:
          if (!((0, _utils.isArray)(params.skip_welcome_screen) || (0, _utils.isObject)(params.skip_welcome_screen))) {
            _context4.next = 60;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: skip_welcome_screen must be of type Boolean, received ".concat((0, _utils.getType)(params.skip_welcome_screen)));
        case 60:
          if (!(params.ssl_required !== undefined && params.ssl_required !== null && !(0, _utils.isString)(params.ssl_required))) {
            _context4.next = 61;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: ssl_required must be of type String, received ".concat((0, _utils.getType)(params.ssl_required)));
        case 61:
          if (!(params.ftp_tls_session_reuse_required !== undefined && params.ftp_tls_session_reuse_required !== null && !(0, _utils.isString)(params.ftp_tls_session_reuse_required))) {
            _context4.next = 62;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: ftp_tls_session_reuse_required must be of type String, received ".concat((0, _utils.getType)(params.ftp_tls_session_reuse_required)));
        case 62:
          if (!(params.sso_strategy_id !== undefined && params.sso_strategy_id !== null && !(0, _utils.isInt)(params.sso_strategy_id))) {
            _context4.next = 63;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: sso_strategy_id must be of type Int, received ".concat((0, _utils.getType)(params.sso_strategy_id)));
        case 63:
          if (!(params.require_2fa !== undefined && params.require_2fa !== null && !(0, _utils.isString)(params.require_2fa))) {
            _context4.next = 64;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: require_2fa must be of type String, received ".concat((0, _utils.getType)(params.require_2fa)));
        case 64:
          if (!(params.tags !== undefined && params.tags !== null && !(0, _utils.isString)(params.tags))) {
            _context4.next = 65;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: tags must be of type String, received ".concat((0, _utils.getType)(params.tags)));
        case 65:
          if (!(params.time_zone !== undefined && params.time_zone !== null && !(0, _utils.isString)(params.time_zone))) {
            _context4.next = 66;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: time_zone must be of type String, received ".concat((0, _utils.getType)(params.time_zone)));
        case 66:
          if (!(params.user_root !== undefined && params.user_root !== null && !(0, _utils.isString)(params.user_root))) {
            _context4.next = 67;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: user_root must be of type String, received ".concat((0, _utils.getType)(params.user_root)));
        case 67:
          if (!(params.user_home !== undefined && params.user_home !== null && !(0, _utils.isString)(params.user_home))) {
            _context4.next = 68;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: user_home must be of type String, received ".concat((0, _utils.getType)(params.user_home)));
        case 68:
          if (!((0, _utils.isArray)(params.workspace_admin) || (0, _utils.isObject)(params.workspace_admin))) {
            _context4.next = 69;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: workspace_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.workspace_admin)));
        case 69:
          if (!(params.username !== undefined && params.username !== null && !(0, _utils.isString)(params.username))) {
            _context4.next = 70;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: username must be of type String, received ".concat((0, _utils.getType)(params.username)));
        case 70:
          if (!(params.workspace_id !== undefined && params.workspace_id !== null && !(0, _utils.isInt)(params.workspace_id))) {
            _context4.next = 71;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.workspace_id)));
        case 71:
          if (!((0, _utils.isArray)(params.clear_2fa) || (0, _utils.isObject)(params.clear_2fa))) {
            _context4.next = 72;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: clear_2fa must be of type Boolean, received ".concat((0, _utils.getType)(params.clear_2fa)));
        case 72:
          if (!((0, _utils.isArray)(params.convert_to_partner_user) || (0, _utils.isObject)(params.convert_to_partner_user))) {
            _context4.next = 73;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: convert_to_partner_user must be of type Boolean, received ".concat((0, _utils.getType)(params.convert_to_partner_user)));
        case 73:
          if (params.id) {
            _context4.next = 75;
            break;
          }
          if (!_this.attributes.id) {
            _context4.next = 74;
            break;
          }
          params.id = _this.id;
          _context4.next = 75;
          break;
        case 74:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 75:
          _context4.next = 76;
          return _Api.default.sendRequest("/users/".concat(encodeURIComponent(params.id)), 'PATCH', params, _this.options);
        case 76:
          response = _context4.sent;
          adoptAttributes(_this, response === null || response === void 0 ? void 0 : response.data);
          return _context4.abrupt("return", _this);
        case 77:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  })));
  // Parameters:
  //   new_owner_id - int64 - Provide a User ID here to transfer ownership of certain resources such as Automations and Share Links (Bundles) to that new user.
  //   revoke_bundles - boolean - If true, revokes all Share Links owned by the deleted user in every Workspace and Child Site, in the background. Cannot be used with `new_owner_id`.
  (0, _defineProperty2.default)(this, "delete", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee5() {
    var params,
      _args5 = arguments;
    return _regenerator.default.wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          params = _args5.length > 0 && _args5[0] !== undefined ? _args5[0] : {};
          if (_this.attributes.id) {
            _context5.next = 1;
            break;
          }
          throw new errors.EmptyPropertyError('Current object has no id');
        case 1:
          if ((0, _utils.isObject)(params)) {
            _context5.next = 2;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 2:
          // The request is prepared on a shallow copy, so the caller's params and the model's attributes stay as they were.
          params = _objectSpread({}, params);
          params.id = _this.attributes.id;
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context5.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          if (!(params.new_owner_id !== undefined && params.new_owner_id !== null && !(0, _utils.isInt)(params.new_owner_id))) {
            _context5.next = 4;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: new_owner_id must be of type Int, received ".concat((0, _utils.getType)(params.new_owner_id)));
        case 4:
          if (!((0, _utils.isArray)(params.revoke_bundles) || (0, _utils.isObject)(params.revoke_bundles))) {
            _context5.next = 5;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: revoke_bundles must be of type Boolean, received ".concat((0, _utils.getType)(params.revoke_bundles)));
        case 5:
          if (params.id) {
            _context5.next = 7;
            break;
          }
          if (!_this.attributes.id) {
            _context5.next = 6;
            break;
          }
          params.id = _this.id;
          _context5.next = 7;
          break;
        case 6:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 7:
          _context5.next = 8;
          return _Api.default.sendRequest("/users/".concat(encodeURIComponent(params.id)), 'DELETE', params, _this.options);
        case 8:
        case "end":
          return _context5.stop();
      }
    }, _callee5);
  })));
  (0, _defineProperty2.default)(this, "destroy", function () {
    var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    return _this.delete(params);
  });
  (0, _defineProperty2.default)(this, "save", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee6() {
    var newObject;
    return _regenerator.default.wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          if (!_this.attributes.id) {
            _context6.next = 2;
            break;
          }
          _context6.next = 1;
          return _this.update(_this.attributes);
        case 1:
          return _context6.abrupt("return", true);
        case 2:
          _context6.next = 3;
          return User.create(_this.attributes, _this.options);
        case 3:
          newObject = _context6.sent;
          adoptAttributes(_this, newObject.attributes);
          return _context6.abrupt("return", true);
        case 4:
        case "end":
          return _context6.stop();
      }
    }, _callee6);
  })));
  adoptAttributes(this, attributes);
  this.options = _objectSpread({}, options);
});
_User = User;
// Parameters:
//   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
//   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
//   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id`, `company`, `name`, `email`, `username`, `workspace_id`, `last_desktop_login_at`, `authenticate_until`, `last_login_at`, `site_admin`, `disabled`, `password_validity_days`, `ssl_required` or `ftp_tls_session_reuse_required`.
//   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `username`, `name`, `email`, `company`, `site_admin`, `password_validity_days`, `ssl_required`, `ftp_tls_session_reuse_required`, `last_login_at`, `authenticate_until`, `not_site_admin`, `disabled`, `partner_id`, `primary_group_id` or `workspace_id`. Valid field combinations are `[ site_admin, username ]`, `[ not_site_admin, username ]`, `[ workspace_id, username ]`, `[ company, name ]`, `[ workspace_id, name ]`, `[ workspace_id, email ]`, `[ workspace_id, company ]`, `[ workspace_id, site_admin ]`, `[ workspace_id, not_site_admin ]`, `[ workspace_id, disabled ]`, `[ workspace_id, partner_id ]`, `[ workspace_id, site_admin, username ]`, `[ workspace_id, not_site_admin, username ]`, `[ workspace_id, disabled, username ]`, `[ workspace_id, partner_id, username ]` or `[ workspace_id, company, name ]`.
//   filter_gt - object - If set, return records where the specified field is greater than the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`.
//   filter_gteq - object - If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`.
//   filter_prefix - object - If set, return records where the specified field is prefixed by the supplied value. Valid fields are `username`, `name`, `email` or `company`. Valid field combinations are `[ company, name ]`.
//   filter_lt - object - If set, return records where the specified field is less than the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`.
//   filter_lteq - object - If set, return records where the specified field is less than or equal the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`.
//   ids - string - comma-separated list of User IDs
//   include_parent_site_users - boolean - Include users from the parent site.
//   include_default_workspace_users - boolean - When scoped to a Custom Workspace, include Default Workspace users who have permissions in that Workspace. Available to Site Administrators, and to Workspace Administrators and Folder Admins in that Workspace when the site shares its Default Workspace directory with Workspaces.
//   search - string - Searches for partial matches of name, username, or email.
(0, _defineProperty2.default)(User, "list", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee7() {
  var _response$data;
  var params,
    options,
    response,
    _args7 = arguments;
  return _regenerator.default.wrap(function (_context7) {
    while (1) switch (_context7.prev = _context7.next) {
      case 0:
        params = _args7.length > 0 && _args7[0] !== undefined ? _args7[0] : {};
        options = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : {};
        if (!(params.cursor !== undefined && params.cursor !== null && !(0, _utils.isString)(params.cursor))) {
          _context7.next = 1;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: cursor must be of type String, received ".concat((0, _utils.getType)(params.cursor)));
      case 1:
        if (!(params.per_page !== undefined && params.per_page !== null && !(0, _utils.isInt)(params.per_page))) {
          _context7.next = 2;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: per_page must be of type Int, received ".concat((0, _utils.getType)(params.per_page)));
      case 2:
        if (!(params.ids !== undefined && params.ids !== null && !(0, _utils.isString)(params.ids))) {
          _context7.next = 3;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ids must be of type String, received ".concat((0, _utils.getType)(params.ids)));
      case 3:
        if (!((0, _utils.isArray)(params.include_parent_site_users) || (0, _utils.isObject)(params.include_parent_site_users))) {
          _context7.next = 4;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: include_parent_site_users must be of type Boolean, received ".concat((0, _utils.getType)(params.include_parent_site_users)));
      case 4:
        if (!((0, _utils.isArray)(params.include_default_workspace_users) || (0, _utils.isObject)(params.include_default_workspace_users))) {
          _context7.next = 5;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: include_default_workspace_users must be of type Boolean, received ".concat((0, _utils.getType)(params.include_default_workspace_users)));
      case 5:
        if (!(params.search !== undefined && params.search !== null && !(0, _utils.isString)(params.search))) {
          _context7.next = 6;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: search must be of type String, received ".concat((0, _utils.getType)(params.search)));
      case 6:
        _context7.next = 7;
        return _Api.default.sendRequest('/users', 'GET', params, options);
      case 7:
        response = _context7.sent;
        return _context7.abrupt("return", (response === null || response === void 0 || (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.map(function (obj) {
          return new _User(obj, retainedOptions(options));
        })) || []);
      case 8:
      case "end":
        return _context7.stop();
    }
  }, _callee7);
})));
(0, _defineProperty2.default)(User, "all", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _User.list(params, options);
});
// The items list() lists, one at a time: an async iterator that requests each page
// through list() only once the items before it have been taken (see Api._iterate).
(0, _defineProperty2.default)(User, "listIterator", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _Api.default._iterate(params, options, function (pageParams, pageOptions) {
    return _User.list(pageParams, pageOptions);
  });
});
// Parameters:
//   id (required) - int64 - User ID.
(0, _defineProperty2.default)(User, "find", /*#__PURE__*/function () {
  var _ref0 = (0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee8(id) {
    var params,
      options,
      response,
      _args8 = arguments;
    return _regenerator.default.wrap(function (_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          params = _args8.length > 1 && _args8[1] !== undefined ? _args8[1] : {};
          options = _args8.length > 2 && _args8[2] !== undefined ? _args8[2] : {};
          if ((0, _utils.isObject)(params)) {
            _context8.next = 1;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 1:
          // The request is prepared on a shallow copy, so the caller's params stay as they were.
          params = _objectSpread({}, params);
          params.id = id;
          if (params.id) {
            _context8.next = 2;
            break;
          }
          throw new errors.MissingParameterError('Parameter missing: id');
        case 2:
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context8.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          _context8.next = 4;
          return _Api.default.sendRequest("/users/".concat(encodeURIComponent(params.id)), 'GET', params, options);
        case 4:
          response = _context8.sent;
          return _context8.abrupt("return", new _User(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
        case 5:
        case "end":
          return _context8.stop();
      }
    }, _callee8);
  }));
  return function (_x) {
    return _ref0.apply(this, arguments);
  };
}());
(0, _defineProperty2.default)(User, "get", function (id) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _User.find(id, params, options);
});
// Parameters:
//   avatar_file - file - An image file for your user avatar.
//   avatar_delete - boolean - If true, the avatar will be deleted.
//   change_password - string - Used for changing a password on an existing user.
//   change_password_confirmation - string - Optional, but if provided, we will ensure that it matches the value sent in `change_password`.
//   email - string - User's email.
//   grant_permission - string - Permission to grant on the User Root upon creation, or on the Workspace root when the User Root is blank. For the Default Workspace, a blank User Root uses the site root. `admin` on a Custom Workspace's root grants Workspace Administrator access; on a subfolder it grants Folder Admin access. Can be blank or `admin`, `full`, `read`, `write`, `list`, `read+write`, `list+write`, or `history`.
//   group_id - int64 - Group ID to associate this user with.
//   group_ids - string - A list of group ids to associate this user with.  Comma delimited.
//   imported_password_hash - string - Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash methods are MD5, SHA1, and SHA256.
//   password - string - User password.
//   password_confirmation - string - Optional, but if provided, we will ensure that it matches the value sent in `password`.
//   announcements_read - boolean - Signifies that the user has read all the announcements in the UI.
//   ai_assistant_personality_id - int64 - AI Assistant Personality ID assigned directly to this user, if any.
//   allowed_ips - string - A list of allowed IPs if applicable.  Newline delimited
//   attachments_permission - boolean - DEPRECATED: If `true`, the user can user create Bundles (aka Share Links). Use the bundle permission instead.
//   authenticate_until - string - Scheduled Date/Time at which user will be deactivated
//   authentication_method - string - How is this user authenticated?
//   billing_permission - boolean - Allow this user to perform operations on the account, payments, and invoices?
//   bypass_user_lifecycle_rules - boolean - Exempt this user from user lifecycle rules?
//   bypass_site_allowed_ips - boolean - Allow this user to skip site-wide IP blacklists?
//   dav_permission - boolean - Can the user connect with WebDAV?
//   desktop_configuration_profile_id - int64 - Desktop Configuration Profile ID assigned directly to this user, if any.
//   preferred_workspace_id - int64 - Workspace ID the user should land in by default when more than one Workspace is available.
//   disabled - boolean - Is user disabled? Disabled users cannot log in, and do not count for billing purposes. Users can be automatically disabled after an inactivity period via a Site setting or schedule to be deactivated after specific date.
//   filesystem_layout - string - File system layout
//   ftp_permission - boolean - Can the user access with FTP/FTPS?
//   header_text - string - Text to display to the user in the header of the UI
//   integration_centric_profile_id - int64 - Integration Centric Profile ID assigned directly to this user, if any.
//   language - string - Preferred language
//   notification_daily_send_time - int64 - Hour of the day at which daily notifications should be sent. Can be in range 0 to 23
//   name - string - User's full name
//   company - string - User's company
//   notes - string - Any internal notes on the user
//   office_integration_enabled - boolean - Enable integration with Office for the web?
//   partner_admin - boolean - Is this user a Partner administrator?
//   partner_id - int64 - Partner ID if this user belongs to a Partner
//   password_validity_days - int64 - Number of days to allow user to use the same password
//   primary_group_id - int64 - Primary group ID for Group Admin scoping
//   readonly_site_admin - boolean - Is the user an allowed to view all (non-billing) site configuration for this site?
//   receive_admin_alerts - boolean - Deprecated. Use notify_on_all_site_warnings and granular failure notification preferences instead.
//   notify_on_all_site_warnings - boolean - Should the user receive site warnings via email?
//   notify_on_all_sso_failures - boolean - Should the user receive sso/scim/ldap configuration/sync failures via email?
//   notify_on_all_user_security_events - boolean - Should the user receive user security events via email?
//   notify_on_all_pending_work_failures - boolean - Should the user receive pending work failures via email?
//   notify_on_all_siem_http_destination_failures - boolean - Should the user receive siem failures via email?
//   notify_on_all_sync_failures - boolean - Should the user receive sync failures via email?
//   notify_on_all_automation_failures - boolean - Should the user receive automation failures via email?
//   notify_on_all_expectation_failures - boolean - Should the user receive expectation failures and misses via email?
//   require_login_by - string - Require user to login by specified date otherwise it will be disabled.
//   require_password_change - boolean - Is a password change required upon next user login?
//   responsible_group_id - int64 - ID of the internal Group responsible for this Partner User, overriding the Partner default.
//   responsible_user_id - int64 - ID of the internal User responsible for this Partner User, overriding the Partner default.
//   restapi_permission - boolean - Can this user access the Web app, Desktop app, SDKs, or REST API?  (All of these tools use the API internally, so this is one unified permission set.)
//   s3_compatible_endpoint_permission - boolean - Can the user access the S3-compatible endpoint? Defaults to true.
//   self_managed - boolean - Does this user manage it's own credentials or is it a shared/bot user?
//   sftp_permission - boolean - Can the user access with SFTP?
//   site_admin - boolean - Is the user an administrator for this site?
//   skip_welcome_screen - boolean - Skip Welcome page in the UI?
//   ssl_required - string - SSL required setting
//   ftp_tls_session_reuse_required - string - FTP TLS session reuse requirement: use_system_setting, always_require, or never_require
//   sso_strategy_id - int64 - SSO (Single Sign On) strategy ID for the user, if applicable.
//   require_2fa - string - 2FA required setting. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed.
//   tags - string - Comma-separated list of Tags for this user. Tags are used for other features, such as UserLifecycleRules, which can target specific tags.  Tags must only contain lowercase letters, numbers, and hyphens.
//   time_zone - string - User time zone
//   user_root - string - If filesystem layout is user_root, this path is the root path the user is fixed to for all interfaces. If the filesystem layout is site_root or partner_root, this acts as a root folder only for FTP and SFTP (SFTP applicability also requires a site-wide setting to be set). For partner_root layout, this path is relative to the Partner root folder for all callers and blank opts out of an additional protocol root. In this situation, this path is not applied to the API, Desktop, or Web interface.
//   user_home - string - Home folder for FTP/SFTP. For users with the partner_root filesystem layout, this path is relative to the Partner root folder. In all other cases, it is an absolute path. Only applies to FTP and SFTP, and not any other interface.
//   workspace_admin - boolean - Whether the user is an administrator of their own Custom Workspace. Does not reflect administration granted through Permissions.
//   username (required) - string - User's username
//   workspace_id - int64 - ID of the Workspace the user belongs to. 0 is the Default Workspace.
(0, _defineProperty2.default)(User, "create", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee9() {
  var params,
    options,
    response,
    _args9 = arguments;
  return _regenerator.default.wrap(function (_context9) {
    while (1) switch (_context9.prev = _context9.next) {
      case 0:
        params = _args9.length > 0 && _args9[0] !== undefined ? _args9[0] : {};
        options = _args9.length > 1 && _args9[1] !== undefined ? _args9[1] : {};
        if (params.username) {
          _context9.next = 1;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: username');
      case 1:
        if (!((0, _utils.isArray)(params.avatar_delete) || (0, _utils.isObject)(params.avatar_delete))) {
          _context9.next = 2;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: avatar_delete must be of type Boolean, received ".concat((0, _utils.getType)(params.avatar_delete)));
      case 2:
        if (!(params.change_password !== undefined && params.change_password !== null && !(0, _utils.isString)(params.change_password))) {
          _context9.next = 3;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: change_password must be of type String, received ".concat((0, _utils.getType)(params.change_password)));
      case 3:
        if (!(params.change_password_confirmation !== undefined && params.change_password_confirmation !== null && !(0, _utils.isString)(params.change_password_confirmation))) {
          _context9.next = 4;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: change_password_confirmation must be of type String, received ".concat((0, _utils.getType)(params.change_password_confirmation)));
      case 4:
        if (!(params.email !== undefined && params.email !== null && !(0, _utils.isString)(params.email))) {
          _context9.next = 5;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: email must be of type String, received ".concat((0, _utils.getType)(params.email)));
      case 5:
        if (!(params.grant_permission !== undefined && params.grant_permission !== null && !(0, _utils.isString)(params.grant_permission))) {
          _context9.next = 6;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: grant_permission must be of type String, received ".concat((0, _utils.getType)(params.grant_permission)));
      case 6:
        if (!(params.group_id !== undefined && params.group_id !== null && !(0, _utils.isInt)(params.group_id))) {
          _context9.next = 7;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: group_id must be of type Int, received ".concat((0, _utils.getType)(params.group_id)));
      case 7:
        if (!(params.group_ids !== undefined && params.group_ids !== null && !(0, _utils.isString)(params.group_ids))) {
          _context9.next = 8;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: group_ids must be of type String, received ".concat((0, _utils.getType)(params.group_ids)));
      case 8:
        if (!(params.imported_password_hash !== undefined && params.imported_password_hash !== null && !(0, _utils.isString)(params.imported_password_hash))) {
          _context9.next = 9;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: imported_password_hash must be of type String, received ".concat((0, _utils.getType)(params.imported_password_hash)));
      case 9:
        if (!(params.password !== undefined && params.password !== null && !(0, _utils.isString)(params.password))) {
          _context9.next = 10;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: password must be of type String, received ".concat((0, _utils.getType)(params.password)));
      case 10:
        if (!(params.password_confirmation !== undefined && params.password_confirmation !== null && !(0, _utils.isString)(params.password_confirmation))) {
          _context9.next = 11;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: password_confirmation must be of type String, received ".concat((0, _utils.getType)(params.password_confirmation)));
      case 11:
        if (!((0, _utils.isArray)(params.announcements_read) || (0, _utils.isObject)(params.announcements_read))) {
          _context9.next = 12;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: announcements_read must be of type Boolean, received ".concat((0, _utils.getType)(params.announcements_read)));
      case 12:
        if (!(params.ai_assistant_personality_id !== undefined && params.ai_assistant_personality_id !== null && !(0, _utils.isInt)(params.ai_assistant_personality_id))) {
          _context9.next = 13;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ai_assistant_personality_id must be of type Int, received ".concat((0, _utils.getType)(params.ai_assistant_personality_id)));
      case 13:
        if (!(params.allowed_ips !== undefined && params.allowed_ips !== null && !(0, _utils.isString)(params.allowed_ips))) {
          _context9.next = 14;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: allowed_ips must be of type String, received ".concat((0, _utils.getType)(params.allowed_ips)));
      case 14:
        if (!((0, _utils.isArray)(params.attachments_permission) || (0, _utils.isObject)(params.attachments_permission))) {
          _context9.next = 15;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: attachments_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.attachments_permission)));
      case 15:
        if (!(params.authenticate_until !== undefined && params.authenticate_until !== null && !(0, _utils.isString)(params.authenticate_until))) {
          _context9.next = 16;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: authenticate_until must be of type String, received ".concat((0, _utils.getType)(params.authenticate_until)));
      case 16:
        if (!(params.authentication_method !== undefined && params.authentication_method !== null && !(0, _utils.isString)(params.authentication_method))) {
          _context9.next = 17;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: authentication_method must be of type String, received ".concat((0, _utils.getType)(params.authentication_method)));
      case 17:
        if (!((0, _utils.isArray)(params.billing_permission) || (0, _utils.isObject)(params.billing_permission))) {
          _context9.next = 18;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: billing_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.billing_permission)));
      case 18:
        if (!((0, _utils.isArray)(params.bypass_user_lifecycle_rules) || (0, _utils.isObject)(params.bypass_user_lifecycle_rules))) {
          _context9.next = 19;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: bypass_user_lifecycle_rules must be of type Boolean, received ".concat((0, _utils.getType)(params.bypass_user_lifecycle_rules)));
      case 19:
        if (!((0, _utils.isArray)(params.bypass_site_allowed_ips) || (0, _utils.isObject)(params.bypass_site_allowed_ips))) {
          _context9.next = 20;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: bypass_site_allowed_ips must be of type Boolean, received ".concat((0, _utils.getType)(params.bypass_site_allowed_ips)));
      case 20:
        if (!((0, _utils.isArray)(params.dav_permission) || (0, _utils.isObject)(params.dav_permission))) {
          _context9.next = 21;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: dav_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.dav_permission)));
      case 21:
        if (!(params.desktop_configuration_profile_id !== undefined && params.desktop_configuration_profile_id !== null && !(0, _utils.isInt)(params.desktop_configuration_profile_id))) {
          _context9.next = 22;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: desktop_configuration_profile_id must be of type Int, received ".concat((0, _utils.getType)(params.desktop_configuration_profile_id)));
      case 22:
        if (!(params.preferred_workspace_id !== undefined && params.preferred_workspace_id !== null && !(0, _utils.isInt)(params.preferred_workspace_id))) {
          _context9.next = 23;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: preferred_workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.preferred_workspace_id)));
      case 23:
        if (!((0, _utils.isArray)(params.disabled) || (0, _utils.isObject)(params.disabled))) {
          _context9.next = 24;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: disabled must be of type Boolean, received ".concat((0, _utils.getType)(params.disabled)));
      case 24:
        if (!(params.filesystem_layout !== undefined && params.filesystem_layout !== null && !(0, _utils.isString)(params.filesystem_layout))) {
          _context9.next = 25;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: filesystem_layout must be of type String, received ".concat((0, _utils.getType)(params.filesystem_layout)));
      case 25:
        if (!((0, _utils.isArray)(params.ftp_permission) || (0, _utils.isObject)(params.ftp_permission))) {
          _context9.next = 26;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ftp_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.ftp_permission)));
      case 26:
        if (!(params.header_text !== undefined && params.header_text !== null && !(0, _utils.isString)(params.header_text))) {
          _context9.next = 27;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: header_text must be of type String, received ".concat((0, _utils.getType)(params.header_text)));
      case 27:
        if (!(params.integration_centric_profile_id !== undefined && params.integration_centric_profile_id !== null && !(0, _utils.isInt)(params.integration_centric_profile_id))) {
          _context9.next = 28;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: integration_centric_profile_id must be of type Int, received ".concat((0, _utils.getType)(params.integration_centric_profile_id)));
      case 28:
        if (!(params.language !== undefined && params.language !== null && !(0, _utils.isString)(params.language))) {
          _context9.next = 29;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: language must be of type String, received ".concat((0, _utils.getType)(params.language)));
      case 29:
        if (!(params.notification_daily_send_time !== undefined && params.notification_daily_send_time !== null && !(0, _utils.isInt)(params.notification_daily_send_time))) {
          _context9.next = 30;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notification_daily_send_time must be of type Int, received ".concat((0, _utils.getType)(params.notification_daily_send_time)));
      case 30:
        if (!(params.name !== undefined && params.name !== null && !(0, _utils.isString)(params.name))) {
          _context9.next = 31;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: name must be of type String, received ".concat((0, _utils.getType)(params.name)));
      case 31:
        if (!(params.company !== undefined && params.company !== null && !(0, _utils.isString)(params.company))) {
          _context9.next = 32;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: company must be of type String, received ".concat((0, _utils.getType)(params.company)));
      case 32:
        if (!(params.notes !== undefined && params.notes !== null && !(0, _utils.isString)(params.notes))) {
          _context9.next = 33;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notes must be of type String, received ".concat((0, _utils.getType)(params.notes)));
      case 33:
        if (!((0, _utils.isArray)(params.office_integration_enabled) || (0, _utils.isObject)(params.office_integration_enabled))) {
          _context9.next = 34;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: office_integration_enabled must be of type Boolean, received ".concat((0, _utils.getType)(params.office_integration_enabled)));
      case 34:
        if (!((0, _utils.isArray)(params.partner_admin) || (0, _utils.isObject)(params.partner_admin))) {
          _context9.next = 35;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: partner_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.partner_admin)));
      case 35:
        if (!(params.partner_id !== undefined && params.partner_id !== null && !(0, _utils.isInt)(params.partner_id))) {
          _context9.next = 36;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: partner_id must be of type Int, received ".concat((0, _utils.getType)(params.partner_id)));
      case 36:
        if (!(params.password_validity_days !== undefined && params.password_validity_days !== null && !(0, _utils.isInt)(params.password_validity_days))) {
          _context9.next = 37;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: password_validity_days must be of type Int, received ".concat((0, _utils.getType)(params.password_validity_days)));
      case 37:
        if (!(params.primary_group_id !== undefined && params.primary_group_id !== null && !(0, _utils.isInt)(params.primary_group_id))) {
          _context9.next = 38;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: primary_group_id must be of type Int, received ".concat((0, _utils.getType)(params.primary_group_id)));
      case 38:
        if (!((0, _utils.isArray)(params.readonly_site_admin) || (0, _utils.isObject)(params.readonly_site_admin))) {
          _context9.next = 39;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: readonly_site_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.readonly_site_admin)));
      case 39:
        if (!((0, _utils.isArray)(params.receive_admin_alerts) || (0, _utils.isObject)(params.receive_admin_alerts))) {
          _context9.next = 40;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: receive_admin_alerts must be of type Boolean, received ".concat((0, _utils.getType)(params.receive_admin_alerts)));
      case 40:
        if (!((0, _utils.isArray)(params.notify_on_all_site_warnings) || (0, _utils.isObject)(params.notify_on_all_site_warnings))) {
          _context9.next = 41;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_site_warnings must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_site_warnings)));
      case 41:
        if (!((0, _utils.isArray)(params.notify_on_all_sso_failures) || (0, _utils.isObject)(params.notify_on_all_sso_failures))) {
          _context9.next = 42;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_sso_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_sso_failures)));
      case 42:
        if (!((0, _utils.isArray)(params.notify_on_all_user_security_events) || (0, _utils.isObject)(params.notify_on_all_user_security_events))) {
          _context9.next = 43;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_user_security_events must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_user_security_events)));
      case 43:
        if (!((0, _utils.isArray)(params.notify_on_all_pending_work_failures) || (0, _utils.isObject)(params.notify_on_all_pending_work_failures))) {
          _context9.next = 44;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_pending_work_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_pending_work_failures)));
      case 44:
        if (!((0, _utils.isArray)(params.notify_on_all_siem_http_destination_failures) || (0, _utils.isObject)(params.notify_on_all_siem_http_destination_failures))) {
          _context9.next = 45;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_siem_http_destination_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_siem_http_destination_failures)));
      case 45:
        if (!((0, _utils.isArray)(params.notify_on_all_sync_failures) || (0, _utils.isObject)(params.notify_on_all_sync_failures))) {
          _context9.next = 46;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_sync_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_sync_failures)));
      case 46:
        if (!((0, _utils.isArray)(params.notify_on_all_automation_failures) || (0, _utils.isObject)(params.notify_on_all_automation_failures))) {
          _context9.next = 47;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_automation_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_automation_failures)));
      case 47:
        if (!((0, _utils.isArray)(params.notify_on_all_expectation_failures) || (0, _utils.isObject)(params.notify_on_all_expectation_failures))) {
          _context9.next = 48;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notify_on_all_expectation_failures must be of type Boolean, received ".concat((0, _utils.getType)(params.notify_on_all_expectation_failures)));
      case 48:
        if (!(params.require_login_by !== undefined && params.require_login_by !== null && !(0, _utils.isString)(params.require_login_by))) {
          _context9.next = 49;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: require_login_by must be of type String, received ".concat((0, _utils.getType)(params.require_login_by)));
      case 49:
        if (!((0, _utils.isArray)(params.require_password_change) || (0, _utils.isObject)(params.require_password_change))) {
          _context9.next = 50;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: require_password_change must be of type Boolean, received ".concat((0, _utils.getType)(params.require_password_change)));
      case 50:
        if (!(params.responsible_group_id !== undefined && params.responsible_group_id !== null && !(0, _utils.isInt)(params.responsible_group_id))) {
          _context9.next = 51;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: responsible_group_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_group_id)));
      case 51:
        if (!(params.responsible_user_id !== undefined && params.responsible_user_id !== null && !(0, _utils.isInt)(params.responsible_user_id))) {
          _context9.next = 52;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: responsible_user_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_user_id)));
      case 52:
        if (!((0, _utils.isArray)(params.restapi_permission) || (0, _utils.isObject)(params.restapi_permission))) {
          _context9.next = 53;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: restapi_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.restapi_permission)));
      case 53:
        if (!((0, _utils.isArray)(params.s3_compatible_endpoint_permission) || (0, _utils.isObject)(params.s3_compatible_endpoint_permission))) {
          _context9.next = 54;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: s3_compatible_endpoint_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.s3_compatible_endpoint_permission)));
      case 54:
        if (!((0, _utils.isArray)(params.self_managed) || (0, _utils.isObject)(params.self_managed))) {
          _context9.next = 55;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: self_managed must be of type Boolean, received ".concat((0, _utils.getType)(params.self_managed)));
      case 55:
        if (!((0, _utils.isArray)(params.sftp_permission) || (0, _utils.isObject)(params.sftp_permission))) {
          _context9.next = 56;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: sftp_permission must be of type Boolean, received ".concat((0, _utils.getType)(params.sftp_permission)));
      case 56:
        if (!((0, _utils.isArray)(params.site_admin) || (0, _utils.isObject)(params.site_admin))) {
          _context9.next = 57;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: site_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.site_admin)));
      case 57:
        if (!((0, _utils.isArray)(params.skip_welcome_screen) || (0, _utils.isObject)(params.skip_welcome_screen))) {
          _context9.next = 58;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: skip_welcome_screen must be of type Boolean, received ".concat((0, _utils.getType)(params.skip_welcome_screen)));
      case 58:
        if (!(params.ssl_required !== undefined && params.ssl_required !== null && !(0, _utils.isString)(params.ssl_required))) {
          _context9.next = 59;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ssl_required must be of type String, received ".concat((0, _utils.getType)(params.ssl_required)));
      case 59:
        if (!(params.ftp_tls_session_reuse_required !== undefined && params.ftp_tls_session_reuse_required !== null && !(0, _utils.isString)(params.ftp_tls_session_reuse_required))) {
          _context9.next = 60;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ftp_tls_session_reuse_required must be of type String, received ".concat((0, _utils.getType)(params.ftp_tls_session_reuse_required)));
      case 60:
        if (!(params.sso_strategy_id !== undefined && params.sso_strategy_id !== null && !(0, _utils.isInt)(params.sso_strategy_id))) {
          _context9.next = 61;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: sso_strategy_id must be of type Int, received ".concat((0, _utils.getType)(params.sso_strategy_id)));
      case 61:
        if (!(params.require_2fa !== undefined && params.require_2fa !== null && !(0, _utils.isString)(params.require_2fa))) {
          _context9.next = 62;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: require_2fa must be of type String, received ".concat((0, _utils.getType)(params.require_2fa)));
      case 62:
        if (!(params.tags !== undefined && params.tags !== null && !(0, _utils.isString)(params.tags))) {
          _context9.next = 63;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: tags must be of type String, received ".concat((0, _utils.getType)(params.tags)));
      case 63:
        if (!(params.time_zone !== undefined && params.time_zone !== null && !(0, _utils.isString)(params.time_zone))) {
          _context9.next = 64;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: time_zone must be of type String, received ".concat((0, _utils.getType)(params.time_zone)));
      case 64:
        if (!(params.user_root !== undefined && params.user_root !== null && !(0, _utils.isString)(params.user_root))) {
          _context9.next = 65;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: user_root must be of type String, received ".concat((0, _utils.getType)(params.user_root)));
      case 65:
        if (!(params.user_home !== undefined && params.user_home !== null && !(0, _utils.isString)(params.user_home))) {
          _context9.next = 66;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: user_home must be of type String, received ".concat((0, _utils.getType)(params.user_home)));
      case 66:
        if (!((0, _utils.isArray)(params.workspace_admin) || (0, _utils.isObject)(params.workspace_admin))) {
          _context9.next = 67;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: workspace_admin must be of type Boolean, received ".concat((0, _utils.getType)(params.workspace_admin)));
      case 67:
        if (!(params.username !== undefined && params.username !== null && !(0, _utils.isString)(params.username))) {
          _context9.next = 68;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: username must be of type String, received ".concat((0, _utils.getType)(params.username)));
      case 68:
        if (!(params.workspace_id !== undefined && params.workspace_id !== null && !(0, _utils.isInt)(params.workspace_id))) {
          _context9.next = 69;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.workspace_id)));
      case 69:
        _context9.next = 70;
        return _Api.default.sendRequest('/users', 'POST', params, options);
      case 70:
        response = _context9.sent;
        return _context9.abrupt("return", new _User(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
      case 71:
      case "end":
        return _context9.stop();
    }
  }, _callee9);
})));
var _default = exports.default = User;
module.exports = User;
module.exports.default = User;