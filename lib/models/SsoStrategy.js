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
var _SsoStrategy;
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
 * Class SsoStrategy
 */
var SsoStrategy = /*#__PURE__*/(0, _createClass2.default)(function SsoStrategy() {
  var _this = this;
  var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  (0, _classCallCheck2.default)(this, SsoStrategy);
  (0, _defineProperty2.default)(this, "attributes", {});
  (0, _defineProperty2.default)(this, "options", {});
  (0, _defineProperty2.default)(this, "isLoaded", function () {
    return !!_this.attributes.id;
  });
  // string # SSO Protocol
  (0, _defineProperty2.default)(this, "getProtocol", function () {
    return _this.attributes.protocol;
  });
  // string # Provider name
  (0, _defineProperty2.default)(this, "getProvider", function () {
    return _this.attributes.provider;
  });
  // string # Custom label for the SSO provider on the login page.
  (0, _defineProperty2.default)(this, "getLabel", function () {
    return _this.attributes.label;
  });
  // string # URL holding a custom logo for the SSO provider on the login page.
  (0, _defineProperty2.default)(this, "getLogoUrl", function () {
    return _this.attributes.logo_url;
  });
  // int64 # ID
  (0, _defineProperty2.default)(this, "getId", function () {
    return _this.attributes.id;
  });
  // boolean # Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.
  (0, _defineProperty2.default)(this, "getEnabled", function () {
    return _this.attributes.enabled;
  });
  // int64 # Count of users with this SSO Strategy
  (0, _defineProperty2.default)(this, "getUserCount", function () {
    return _this.attributes.user_count;
  });
  // string # Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.
  (0, _defineProperty2.default)(this, "getSamlProviderCertFingerprint", function () {
    return _this.attributes.saml_provider_cert_fingerprint;
  });
  // string # Identity provider issuer url
  (0, _defineProperty2.default)(this, "getSamlProviderIssuerUrl", function () {
    return _this.attributes.saml_provider_issuer_url;
  });
  // string # Custom identity provider metadata
  (0, _defineProperty2.default)(this, "getSamlProviderMetadataContent", function () {
    return _this.attributes.saml_provider_metadata_content;
  });
  // string # Metadata URL for the SAML identity provider
  (0, _defineProperty2.default)(this, "getSamlProviderMetadataUrl", function () {
    return _this.attributes.saml_provider_metadata_url;
  });
  // string # Identity provider SLO endpoint
  (0, _defineProperty2.default)(this, "getSamlProviderSloTargetUrl", function () {
    return _this.attributes.saml_provider_slo_target_url;
  });
  // string # Identity provider SSO endpoint if saml_provider_metadata_url is not available.
  (0, _defineProperty2.default)(this, "getSamlProviderSsoTargetUrl", function () {
    return _this.attributes.saml_provider_sso_target_url;
  });
  // string # SCIM authentication type.
  (0, _defineProperty2.default)(this, "getScimAuthenticationMethod", function () {
    return _this.attributes.scim_authentication_method;
  });
  // string # SCIM username.
  (0, _defineProperty2.default)(this, "getScimUsername", function () {
    return _this.attributes.scim_username;
  });
  // string # SCIM OAuth Access Token. Only returned when the token is first issued or reset.
  (0, _defineProperty2.default)(this, "getScimOauthAccessToken", function () {
    return _this.attributes.scim_oauth_access_token;
  });
  // string # SCIM OAuth Access Token Expiration Time.
  (0, _defineProperty2.default)(this, "getScimOauthAccessTokenExpiresAt", function () {
    return _this.attributes.scim_oauth_access_token_expires_at;
  });
  // string # Subdomain or domain name for your auth provider.   Example: `https://[subdomain].okta.com/`
  (0, _defineProperty2.default)(this, "getSubdomain", function () {
    return _this.attributes.subdomain;
  });
  // boolean # Auto-provision users?
  (0, _defineProperty2.default)(this, "getProvisionUsers", function () {
    return _this.attributes.provision_users;
  });
  // boolean # Auto-provision group membership based on group memberships on the SSO side?
  (0, _defineProperty2.default)(this, "getProvisionGroups", function () {
    return _this.attributes.provision_groups;
  });
  // boolean # Auto-deprovision users?
  (0, _defineProperty2.default)(this, "getDeprovisionUsers", function () {
    return _this.attributes.deprovision_users;
  });
  // boolean # Auto-deprovision group membership based on group memberships on the SSO side?
  (0, _defineProperty2.default)(this, "getDeprovisionGroups", function () {
    return _this.attributes.deprovision_groups;
  });
  // string # Method used for deprovisioning users.
  (0, _defineProperty2.default)(this, "getDeprovisionBehavior", function () {
    return _this.attributes.deprovision_behavior;
  });
  // string # Comma-separated list of group names for groups to automatically add all auto-provisioned users to.
  (0, _defineProperty2.default)(this, "getProvisionGroupDefault", function () {
    return _this.attributes.provision_group_default;
  });
  // string # Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.
  (0, _defineProperty2.default)(this, "getProvisionGroupExclusion", function () {
    return _this.attributes.provision_group_exclusion;
  });
  // string # Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.
  (0, _defineProperty2.default)(this, "getProvisionGroupInclusion", function () {
    return _this.attributes.provision_group_inclusion;
  });
  // string # Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.
  (0, _defineProperty2.default)(this, "getProvisionGroupRequired", function () {
    return _this.attributes.provision_group_required;
  });
  // string # Comma-separated list of group names whose members sign in with email_signup authentication instead of SSO. Applies when a directory sync adds a user to a listed group, or first includes a member who was added another way; adding a member any other way does not itself change how they sign in. A user who is no longer in any listed group returns to SSO.
  (0, _defineProperty2.default)(this, "getProvisionEmailSignupGroups", function () {
    return _this.attributes.provision_email_signup_groups;
  });
  // string # Comma-separated list of group names used to grant or remove Read-Only Site Admin access for users on this SSO provider. A directory sync that adds a user to a listed group, or first includes a member who was added another way, grants this access. When this list is nonempty, a directory sync that changes a user's groups and leaves them in no listed group removes it, including access granted manually. Directory syncs include SCIM requests from any provider on the site, LDAP syncs, and sign-ins that set the user's groups from the identity provider. Membership changes made any other way, including through the web app, API, SDKs, or CLI, do not affect administrator access.
  (0, _defineProperty2.default)(this, "getProvisionReadonlySiteAdminGroups", function () {
    return _this.attributes.provision_readonly_site_admin_groups;
  });
  // string # Comma-separated list of group names used to grant or remove Site Admin access for users on this SSO provider. A directory sync that adds a user to a listed group, or first includes a member who was added another way, grants this access. When this list is nonempty, a directory sync that changes a user's groups and leaves them in no listed group removes it, including access granted manually. Directory syncs include SCIM requests from any provider on the site, LDAP syncs, and sign-ins that set the user's groups from the identity provider. Membership changes made any other way, including through the web app, API, SDKs, or CLI, do not affect administrator access.
  (0, _defineProperty2.default)(this, "getProvisionSiteAdminGroups", function () {
    return _this.attributes.provision_site_admin_groups;
  });
  // string # Comma-separated list of group names whose members become Group Admins of that group when a directory sync adds them, or first includes them after they were added another way.
  (0, _defineProperty2.default)(this, "getProvisionGroupAdminGroups", function () {
    return _this.attributes.provision_group_admin_groups;
  });
  // boolean
  (0, _defineProperty2.default)(this, "getProvisionAttachmentsPermission", function () {
    return _this.attributes.provision_attachments_permission;
  });
  // boolean # Auto-provisioned users get WebDAV permission?
  (0, _defineProperty2.default)(this, "getProvisionDavPermission", function () {
    return _this.attributes.provision_dav_permission;
  });
  // boolean # Auto-provisioned users get FTP permission?
  (0, _defineProperty2.default)(this, "getProvisionFtpPermission", function () {
    return _this.attributes.provision_ftp_permission;
  });
  // boolean # Auto-provisioned users get SFTP permission?
  (0, _defineProperty2.default)(this, "getProvisionSftpPermission", function () {
    return _this.attributes.provision_sftp_permission;
  });
  // string # Default time zone for auto provisioned users.
  (0, _defineProperty2.default)(this, "getProvisionTimeZone", function () {
    return _this.attributes.provision_time_zone;
  });
  // string # Default company for auto provisioned users.
  (0, _defineProperty2.default)(this, "getProvisionCompany", function () {
    return _this.attributes.provision_company;
  });
  // string # 2FA required setting for auto provisioned users. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed.
  (0, _defineProperty2.default)(this, "getProvisionRequire2fa", function () {
    return _this.attributes.provision_require_2fa;
  });
  // string # File System layout to use for auto provisioned users.
  (0, _defineProperty2.default)(this, "getProvisionFilesystemLayout", function () {
    return _this.attributes.provision_filesystem_layout;
  });
  // string # URL-friendly, unique identifier for Azure SAML configuration
  (0, _defineProperty2.default)(this, "getProviderIdentifier", function () {
    return _this.attributes.provider_identifier;
  });
  // string # Base DN for looking up users in LDAP server
  (0, _defineProperty2.default)(this, "getLdapBaseDn", function () {
    return _this.attributes.ldap_base_dn;
  });
  // string # Domain name that will be appended to LDAP usernames
  (0, _defineProperty2.default)(this, "getLdapDomain", function () {
    return _this.attributes.ldap_domain;
  });
  // boolean # Should this strategy be displayed on the login page?
  (0, _defineProperty2.default)(this, "getDisplayOnLoginPage", function () {
    return _this.attributes.display_on_login_page;
  });
  // string # Username domain that can publicly discover this SSO provider on this site. Set to null to turn off discovery.
  (0, _defineProperty2.default)(this, "getPublicSsoDomain", function () {
    return _this.attributes.public_sso_domain;
  });
  // string # LDAP host. Changing this to a new host clears the saved LDAP password unless ldap_password is provided with the change.
  (0, _defineProperty2.default)(this, "getLdapHost", function () {
    return _this.attributes.ldap_host;
  });
  // string # LDAP backup host. Changing this to a new host clears the saved LDAP password unless ldap_password is provided with the change.
  (0, _defineProperty2.default)(this, "getLdapHost2", function () {
    return _this.attributes.ldap_host_2;
  });
  // string # LDAP backup host. Changing this to a new host clears the saved LDAP password unless ldap_password is provided with the change.
  (0, _defineProperty2.default)(this, "getLdapHost3", function () {
    return _this.attributes.ldap_host_3;
  });
  // int64 # LDAP port. Changing this clears the saved LDAP password unless ldap_password is provided with the change.
  (0, _defineProperty2.default)(this, "getLdapPort", function () {
    return _this.attributes.ldap_port;
  });
  // boolean # Use LDAP server settings for scheduled provisioning while using this SSO provider for authentication?
  (0, _defineProperty2.default)(this, "getLdapProvisioningEnabled", function () {
    return _this.attributes.ldap_provisioning_enabled;
  });
  // boolean # Use secure LDAP?
  (0, _defineProperty2.default)(this, "getLdapSecure", function () {
    return _this.attributes.ldap_secure;
  });
  // string # How to validate the LDAP server certificate. `require_match` validates the certificate chain and hostname; `allow_any` disables certificate validation.
  (0, _defineProperty2.default)(this, "getLdapServerCertificate", function () {
    return _this.attributes.ldap_server_certificate;
  });
  // string # LDAP server type
  (0, _defineProperty2.default)(this, "getLdapType", function () {
    return _this.attributes.ldap_type;
  });
  // string # Username for signing in to LDAP server.
  (0, _defineProperty2.default)(this, "getLdapUsername", function () {
    return _this.attributes.ldap_username;
  });
  // string # LDAP username field
  (0, _defineProperty2.default)(this, "getLdapUsernameField", function () {
    return _this.attributes.ldap_username_field;
  });
  // Synchronize provisioning data with the SSO remote server
  (0, _defineProperty2.default)(this, "sync", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee() {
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
          return _Api.default.sendRequest("/sso_strategies/".concat(encodeURIComponent(params.id), "/sync"), 'POST', params, _this.options);
        case 6:
        case "end":
          return _context.stop();
      }
    }, _callee);
  })));
  adoptAttributes(this, attributes);
  this.options = _objectSpread({}, options);
});
_SsoStrategy = SsoStrategy;
// Parameters:
//   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
//   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
//   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are .
(0, _defineProperty2.default)(SsoStrategy, "list", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee2() {
  var _response$data;
  var params,
    options,
    response,
    _args2 = arguments;
  return _regenerator.default.wrap(function (_context2) {
    while (1) switch (_context2.prev = _context2.next) {
      case 0:
        params = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : {};
        options = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
        if (!(params.cursor !== undefined && params.cursor !== null && !(0, _utils.isString)(params.cursor))) {
          _context2.next = 1;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: cursor must be of type String, received ".concat((0, _utils.getType)(params.cursor)));
      case 1:
        if (!(params.per_page !== undefined && params.per_page !== null && !(0, _utils.isInt)(params.per_page))) {
          _context2.next = 2;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: per_page must be of type Int, received ".concat((0, _utils.getType)(params.per_page)));
      case 2:
        _context2.next = 3;
        return _Api.default.sendRequest('/sso_strategies', 'GET', params, options);
      case 3:
        response = _context2.sent;
        return _context2.abrupt("return", (response === null || response === void 0 || (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.map(function (obj) {
          return new _SsoStrategy(obj, retainedOptions(options));
        })) || []);
      case 4:
      case "end":
        return _context2.stop();
    }
  }, _callee2);
})));
(0, _defineProperty2.default)(SsoStrategy, "all", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _SsoStrategy.list(params, options);
});
// The items list() lists, one at a time: an async iterator that requests each page
// through list() only once the items before it have been taken (see Api._iterate).
(0, _defineProperty2.default)(SsoStrategy, "listIterator", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _Api.default._iterate(params, options, function (pageParams, pageOptions) {
    return _SsoStrategy.list(pageParams, pageOptions);
  });
});
// Parameters:
//   id (required) - int64 - Sso Strategy ID.
(0, _defineProperty2.default)(SsoStrategy, "find", /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee3(id) {
    var params,
      options,
      response,
      _args3 = arguments;
    return _regenerator.default.wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          params = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : {};
          options = _args3.length > 2 && _args3[2] !== undefined ? _args3[2] : {};
          if ((0, _utils.isObject)(params)) {
            _context3.next = 1;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 1:
          // The request is prepared on a shallow copy, so the caller's params stay as they were.
          params = _objectSpread({}, params);
          params.id = id;
          if (params.id) {
            _context3.next = 2;
            break;
          }
          throw new errors.MissingParameterError('Parameter missing: id');
        case 2:
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context3.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          _context3.next = 4;
          return _Api.default.sendRequest("/sso_strategies/".concat(encodeURIComponent(params.id)), 'GET', params, options);
        case 4:
          response = _context3.sent;
          return _context3.abrupt("return", new _SsoStrategy(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
        case 5:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return function (_x) {
    return _ref5.apply(this, arguments);
  };
}());
(0, _defineProperty2.default)(SsoStrategy, "get", function (id) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _SsoStrategy.find(id, params, options);
});
var _default = exports.default = SsoStrategy;
module.exports = SsoStrategy;
module.exports.default = SsoStrategy;