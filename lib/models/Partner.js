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
var _Partner;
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
 * Class Partner
 */
var Partner = /*#__PURE__*/(0, _createClass2.default)(function Partner() {
  var _this = this;
  var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  (0, _classCallCheck2.default)(this, Partner);
  (0, _defineProperty2.default)(this, "attributes", {});
  (0, _defineProperty2.default)(this, "options", {});
  (0, _defineProperty2.default)(this, "isLoaded", function () {
    return !!_this.attributes.id;
  });
  // boolean # Allow Partner Admins to change Two-Factor Authentication requirements for Partner Users.
  (0, _defineProperty2.default)(this, "getAllowBypassing2faPolicies", function () {
    return _this.attributes.allow_bypassing_2fa_policies;
  });
  (0, _defineProperty2.default)(this, "setAllowBypassing2faPolicies", function (value) {
    _this.attributes.allow_bypassing_2fa_policies = value;
    exposeAttributes(_this, ['allow_bypassing_2fa_policies']);
  });
  // string # A list of allowed IPs for this Partner. Newline delimited. Partner User IP access is allowed when the IP matches the Partner, User, or Site allowed IP lists.
  (0, _defineProperty2.default)(this, "getAllowedIps", function () {
    return _this.attributes.allowed_ips;
  });
  (0, _defineProperty2.default)(this, "setAllowedIps", function (value) {
    _this.attributes.allowed_ips = value;
    exposeAttributes(_this, ['allowed_ips']);
  });
  // boolean # Allow Partner Admins to change usernames and email addresses, and change or reset credentials, for users belonging to this Partner.
  (0, _defineProperty2.default)(this, "getAllowCredentialChanges", function () {
    return _this.attributes.allow_credential_changes;
  });
  (0, _defineProperty2.default)(this, "setAllowCredentialChanges", function (value) {
    _this.attributes.allow_credential_changes = value;
    exposeAttributes(_this, ['allow_credential_changes']);
  });
  // boolean # Allow Partner Admins to provide GPG keys.
  (0, _defineProperty2.default)(this, "getAllowProvidingGpgKeys", function () {
    return _this.attributes.allow_providing_gpg_keys;
  });
  (0, _defineProperty2.default)(this, "setAllowProvidingGpgKeys", function (value) {
    _this.attributes.allow_providing_gpg_keys = value;
    exposeAttributes(_this, ['allow_providing_gpg_keys']);
  });
  // boolean # Allow Partner Admins to create users.
  (0, _defineProperty2.default)(this, "getAllowUserCreation", function () {
    return _this.attributes.allow_user_creation;
  });
  (0, _defineProperty2.default)(this, "setAllowUserCreation", function (value) {
    _this.attributes.allow_user_creation = value;
    exposeAttributes(_this, ['allow_user_creation']);
  });
  // boolean # When `true`, the responsible User or Group receives eligible email copies for Partner Users without their own Responsible Party. Welcome emails trigger a separate onboarding notice. Password recovery links, email verification codes, and signed export links go only to the primary email address.
  (0, _defineProperty2.default)(this, "getCcEmailsToResponsibleParty", function () {
    return _this.attributes.cc_emails_to_responsible_party;
  });
  (0, _defineProperty2.default)(this, "setCcEmailsToResponsibleParty", function (value) {
    _this.attributes.cc_emails_to_responsible_party = value;
    exposeAttributes(_this, ['cc_emails_to_responsible_party']);
  });
  // array(object) # Approved Connected Sites relationships for this Partner, in both directions. Empty when this Partner has no connections. Read-only.
  (0, _defineProperty2.default)(this, "getConnections", function () {
    return _this.attributes.connections;
  });
  (0, _defineProperty2.default)(this, "setConnections", function (value) {
    _this.attributes.connections = value;
    exposeAttributes(_this, ['connections']);
  });
  // int64 # The unique ID of the Partner.
  (0, _defineProperty2.default)(this, "getId", function () {
    return _this.attributes.id;
  });
  (0, _defineProperty2.default)(this, "setId", function (value) {
    _this.attributes.id = value;
    exposeAttributes(_this, ['id']);
  });
  // int64 # AI Assistant Personality ID assigned to this Partner, if any. Users in the Partner inherit it unless a direct per-user assignment overrides it.
  (0, _defineProperty2.default)(this, "getAiAssistantPersonalityId", function () {
    return _this.attributes.ai_assistant_personality_id;
  });
  (0, _defineProperty2.default)(this, "setAiAssistantPersonalityId", function (value) {
    _this.attributes.ai_assistant_personality_id = value;
    exposeAttributes(_this, ['ai_assistant_personality_id']);
  });
  // int64 # ID of the Workspace associated with this Partner.
  (0, _defineProperty2.default)(this, "getWorkspaceId", function () {
    return _this.attributes.workspace_id;
  });
  (0, _defineProperty2.default)(this, "setWorkspaceId", function (value) {
    _this.attributes.workspace_id = value;
    exposeAttributes(_this, ['workspace_id']);
  });
  // string # The name of the Partner.
  (0, _defineProperty2.default)(this, "getName", function () {
    return _this.attributes.name;
  });
  (0, _defineProperty2.default)(this, "setName", function (value) {
    _this.attributes.name = value;
    exposeAttributes(_this, ['name']);
  });
  // string # Notes about this Partner.
  (0, _defineProperty2.default)(this, "getNotes", function () {
    return _this.attributes.notes;
  });
  (0, _defineProperty2.default)(this, "setNotes", function (value) {
    _this.attributes.notes = value;
    exposeAttributes(_this, ['notes']);
  });
  // array(int64) # Array of User IDs that are Partner Admins for this Partner.
  (0, _defineProperty2.default)(this, "getPartnerAdminIds", function () {
    return _this.attributes.partner_admin_ids;
  });
  (0, _defineProperty2.default)(this, "setPartnerAdminIds", function (value) {
    _this.attributes.partner_admin_ids = value;
    exposeAttributes(_this, ['partner_admin_ids']);
  });
  // int64 # First assigned Partner Channel Template ID, for compatibility. Use partner_channel_template_ids for all assignments. Writing this field replaces all assignments with this one Template; null removes all assignments. The list takes precedence when both fields are provided.
  (0, _defineProperty2.default)(this, "getPartnerChannelTemplateId", function () {
    return _this.attributes.partner_channel_template_id;
  });
  (0, _defineProperty2.default)(this, "setPartnerChannelTemplateId", function (value) {
    _this.attributes.partner_channel_template_id = value;
    exposeAttributes(_this, ['partner_channel_template_id']);
  });
  // array(int64) # IDs of Partner Channel Templates assigned to this Partner, in the same Site and Workspace. Providing this replaces all assignments; an empty array removes all assignments. Each Template maintains its own Channel. Unassigned Channels remain in place as manually managed Channels.
  (0, _defineProperty2.default)(this, "getPartnerChannelTemplateIds", function () {
    return _this.attributes.partner_channel_template_ids;
  });
  (0, _defineProperty2.default)(this, "setPartnerChannelTemplateIds", function (value) {
    _this.attributes.partner_channel_template_ids = value;
    exposeAttributes(_this, ['partner_channel_template_ids']);
  });
  // string # This site's role for this Partner in Connected Sites relationships. `host` is a Partner this site configured. `guest` is a Partner created by approving another site's connection request; it has no root folder and cannot hold users, permissions, or Partner Channels, or host a connection. `host_and_guest` is a configured Partner that is also the guest side of a connection. Promote a `guest` Partner by setting this to `host_and_guest` together with a `root_folder`.
  (0, _defineProperty2.default)(this, "getPartnershipRole", function () {
    return _this.attributes.partnership_role;
  });
  (0, _defineProperty2.default)(this, "setPartnershipRole", function (value) {
    _this.attributes.partnership_role = value;
    exposeAttributes(_this, ['partnership_role']);
  });
  // int64 # ID of the Group responsible for this Partner.
  (0, _defineProperty2.default)(this, "getResponsibleGroupId", function () {
    return _this.attributes.responsible_group_id;
  });
  (0, _defineProperty2.default)(this, "setResponsibleGroupId", function (value) {
    _this.attributes.responsible_group_id = value;
    exposeAttributes(_this, ['responsible_group_id']);
  });
  // int64 # ID of the User responsible for this Partner.
  (0, _defineProperty2.default)(this, "getResponsibleUserId", function () {
    return _this.attributes.responsible_user_id;
  });
  (0, _defineProperty2.default)(this, "setResponsibleUserId", function (value) {
    _this.attributes.responsible_user_id = value;
    exposeAttributes(_this, ['responsible_user_id']);
  });
  // string # The root folder path for this Partner.
  (0, _defineProperty2.default)(this, "getRootFolder", function () {
    return _this.attributes.root_folder;
  });
  (0, _defineProperty2.default)(this, "setRootFolder", function (value) {
    _this.attributes.root_folder = value;
    exposeAttributes(_this, ['root_folder']);
  });
  // boolean # Show Partner users a simplified home page built from this Partner's Channels.
  (0, _defineProperty2.default)(this, "getShowPartnerChannelHomePage", function () {
    return _this.attributes.show_partner_channel_home_page;
  });
  (0, _defineProperty2.default)(this, "setShowPartnerChannelHomePage", function (value) {
    _this.attributes.show_partner_channel_home_page = value;
    exposeAttributes(_this, ['show_partner_channel_home_page']);
  });
  // string # Comma-separated list of Tags for this Partner. Tags are used for other features, such as UserLifecycleRules, which can target specific tags.  Tags must only contain lowercase letters, numbers, and hyphens.
  (0, _defineProperty2.default)(this, "getTags", function () {
    return _this.attributes.tags;
  });
  (0, _defineProperty2.default)(this, "setTags", function (value) {
    _this.attributes.tags = value;
    exposeAttributes(_this, ['tags']);
  });
  // array(int64) # Array of User IDs that belong to this Partner.
  (0, _defineProperty2.default)(this, "getUserIds", function () {
    return _this.attributes.user_ids;
  });
  (0, _defineProperty2.default)(this, "setUserIds", function (value) {
    _this.attributes.user_ids = value;
    exposeAttributes(_this, ['user_ids']);
  });
  // Parameters:
  //   ai_assistant_personality_id - int64 - AI Assistant Personality ID assigned to this Partner, if any. Users in the Partner inherit it unless a direct per-user assignment overrides it.
  //   allowed_ips - string - A list of allowed IPs for this Partner. Newline delimited. Partner User IP access is allowed when the IP matches the Partner, User, or Site allowed IP lists.
  //   allow_bypassing_2fa_policies - boolean - Allow Partner Admins to change Two-Factor Authentication requirements for Partner Users.
  //   allow_credential_changes - boolean - Allow Partner Admins to change usernames and email addresses, and change or reset credentials, for users belonging to this Partner.
  //   allow_providing_gpg_keys - boolean - Allow Partner Admins to provide GPG keys.
  //   allow_user_creation - boolean - Allow Partner Admins to create users.
  //   cc_emails_to_responsible_party - boolean - When `true`, the responsible User or Group receives eligible email copies for Partner Users without their own Responsible Party. Welcome emails trigger a separate onboarding notice. Password recovery links, email verification codes, and signed export links go only to the primary email address.
  //   notes - string - Notes about this Partner.
  //   partner_channel_template_id - int64 - First assigned Partner Channel Template ID, for compatibility. Use partner_channel_template_ids for all assignments. Writing this field replaces all assignments with this one Template; null removes all assignments. The list takes precedence when both fields are provided.
  //   partner_channel_template_ids - array(int64) - IDs of Partner Channel Templates assigned to this Partner, in the same Site and Workspace. Providing this replaces all assignments; an empty array removes all assignments. Each Template maintains its own Channel. Unassigned Channels remain in place as manually managed Channels.
  //   responsible_group_id - int64 - ID of the Group responsible for this Partner.
  //   responsible_user_id - int64 - ID of the User responsible for this Partner.
  //   show_partner_channel_home_page - boolean - Show Partner users a simplified home page built from this Partner's Channels.
  //   tags - string - Comma-separated list of Tags for this Partner. Tags are used for other features, such as UserLifecycleRules, which can target specific tags.  Tags must only contain lowercase letters, numbers, and hyphens.
  //   name - string - The name of the Partner.
  //   partnership_role - string - This site's role for this Partner in Connected Sites relationships. `host` is a Partner this site configured. `guest` is a Partner created by approving another site's connection request; it has no root folder and cannot hold users, permissions, or Partner Channels, or host a connection. `host_and_guest` is a configured Partner that is also the guest side of a connection. Promote a `guest` Partner by setting this to `host_and_guest` together with a `root_folder`.
  //   root_folder - string - The root folder path for this Partner.
  (0, _defineProperty2.default)(this, "update", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee() {
    var params,
      response,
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
          if (!(params.ai_assistant_personality_id !== undefined && params.ai_assistant_personality_id !== null && !(0, _utils.isInt)(params.ai_assistant_personality_id))) {
            _context.next = 4;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: ai_assistant_personality_id must be of type Int, received ".concat((0, _utils.getType)(params.ai_assistant_personality_id)));
        case 4:
          if (!(params.allowed_ips !== undefined && params.allowed_ips !== null && !(0, _utils.isString)(params.allowed_ips))) {
            _context.next = 5;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: allowed_ips must be of type String, received ".concat((0, _utils.getType)(params.allowed_ips)));
        case 5:
          if (!((0, _utils.isArray)(params.allow_bypassing_2fa_policies) || (0, _utils.isObject)(params.allow_bypassing_2fa_policies))) {
            _context.next = 6;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: allow_bypassing_2fa_policies must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_bypassing_2fa_policies)));
        case 6:
          if (!((0, _utils.isArray)(params.allow_credential_changes) || (0, _utils.isObject)(params.allow_credential_changes))) {
            _context.next = 7;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: allow_credential_changes must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_credential_changes)));
        case 7:
          if (!((0, _utils.isArray)(params.allow_providing_gpg_keys) || (0, _utils.isObject)(params.allow_providing_gpg_keys))) {
            _context.next = 8;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: allow_providing_gpg_keys must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_providing_gpg_keys)));
        case 8:
          if (!((0, _utils.isArray)(params.allow_user_creation) || (0, _utils.isObject)(params.allow_user_creation))) {
            _context.next = 9;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: allow_user_creation must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_user_creation)));
        case 9:
          if (!((0, _utils.isArray)(params.cc_emails_to_responsible_party) || (0, _utils.isObject)(params.cc_emails_to_responsible_party))) {
            _context.next = 10;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: cc_emails_to_responsible_party must be of type Boolean, received ".concat((0, _utils.getType)(params.cc_emails_to_responsible_party)));
        case 10:
          if (!(params.notes !== undefined && params.notes !== null && !(0, _utils.isString)(params.notes))) {
            _context.next = 11;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: notes must be of type String, received ".concat((0, _utils.getType)(params.notes)));
        case 11:
          if (!(params.partner_channel_template_id !== undefined && params.partner_channel_template_id !== null && !(0, _utils.isInt)(params.partner_channel_template_id))) {
            _context.next = 12;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: partner_channel_template_id must be of type Int, received ".concat((0, _utils.getType)(params.partner_channel_template_id)));
        case 12:
          if (!(params.partner_channel_template_ids !== undefined && params.partner_channel_template_ids !== null && !(0, _utils.isArray)(params.partner_channel_template_ids))) {
            _context.next = 13;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: partner_channel_template_ids must be of type Array, received ".concat((0, _utils.getType)(params.partner_channel_template_ids)));
        case 13:
          if (!(params.responsible_group_id !== undefined && params.responsible_group_id !== null && !(0, _utils.isInt)(params.responsible_group_id))) {
            _context.next = 14;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: responsible_group_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_group_id)));
        case 14:
          if (!(params.responsible_user_id !== undefined && params.responsible_user_id !== null && !(0, _utils.isInt)(params.responsible_user_id))) {
            _context.next = 15;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: responsible_user_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_user_id)));
        case 15:
          if (!((0, _utils.isArray)(params.show_partner_channel_home_page) || (0, _utils.isObject)(params.show_partner_channel_home_page))) {
            _context.next = 16;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: show_partner_channel_home_page must be of type Boolean, received ".concat((0, _utils.getType)(params.show_partner_channel_home_page)));
        case 16:
          if (!(params.tags !== undefined && params.tags !== null && !(0, _utils.isString)(params.tags))) {
            _context.next = 17;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: tags must be of type String, received ".concat((0, _utils.getType)(params.tags)));
        case 17:
          if (!(params.name !== undefined && params.name !== null && !(0, _utils.isString)(params.name))) {
            _context.next = 18;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: name must be of type String, received ".concat((0, _utils.getType)(params.name)));
        case 18:
          if (!(params.partnership_role !== undefined && params.partnership_role !== null && !(0, _utils.isString)(params.partnership_role))) {
            _context.next = 19;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: partnership_role must be of type String, received ".concat((0, _utils.getType)(params.partnership_role)));
        case 19:
          if (!(params.root_folder !== undefined && params.root_folder !== null && !(0, _utils.isString)(params.root_folder))) {
            _context.next = 20;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: root_folder must be of type String, received ".concat((0, _utils.getType)(params.root_folder)));
        case 20:
          if (params.id) {
            _context.next = 22;
            break;
          }
          if (!_this.attributes.id) {
            _context.next = 21;
            break;
          }
          params.id = _this.id;
          _context.next = 22;
          break;
        case 21:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 22:
          _context.next = 23;
          return _Api.default.sendRequest("/partners/".concat(encodeURIComponent(params.id)), 'PATCH', params, _this.options);
        case 23:
          response = _context.sent;
          adoptAttributes(_this, response === null || response === void 0 ? void 0 : response.data);
          return _context.abrupt("return", _this);
        case 24:
        case "end":
          return _context.stop();
      }
    }, _callee);
  })));
  (0, _defineProperty2.default)(this, "delete", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee2() {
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
          return _Api.default.sendRequest("/partners/".concat(encodeURIComponent(params.id)), 'DELETE', params, _this.options);
        case 6:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  })));
  (0, _defineProperty2.default)(this, "destroy", function () {
    var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    return _this.delete(params);
  });
  (0, _defineProperty2.default)(this, "save", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee3() {
    var newObject;
    return _regenerator.default.wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          if (!_this.attributes.id) {
            _context3.next = 2;
            break;
          }
          _context3.next = 1;
          return _this.update(_this.attributes);
        case 1:
          return _context3.abrupt("return", true);
        case 2:
          _context3.next = 3;
          return Partner.create(_this.attributes, _this.options);
        case 3:
          newObject = _context3.sent;
          adoptAttributes(_this, newObject.attributes);
          return _context3.abrupt("return", true);
        case 4:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  })));
  adoptAttributes(this, attributes);
  this.options = _objectSpread({}, options);
});
_Partner = Partner;
// Parameters:
//   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
//   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
//   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`.
//   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`.
(0, _defineProperty2.default)(Partner, "list", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee4() {
  var _response$data;
  var params,
    options,
    response,
    _args4 = arguments;
  return _regenerator.default.wrap(function (_context4) {
    while (1) switch (_context4.prev = _context4.next) {
      case 0:
        params = _args4.length > 0 && _args4[0] !== undefined ? _args4[0] : {};
        options = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : {};
        if (!(params.cursor !== undefined && params.cursor !== null && !(0, _utils.isString)(params.cursor))) {
          _context4.next = 1;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: cursor must be of type String, received ".concat((0, _utils.getType)(params.cursor)));
      case 1:
        if (!(params.per_page !== undefined && params.per_page !== null && !(0, _utils.isInt)(params.per_page))) {
          _context4.next = 2;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: per_page must be of type Int, received ".concat((0, _utils.getType)(params.per_page)));
      case 2:
        _context4.next = 3;
        return _Api.default.sendRequest('/partners', 'GET', params, options);
      case 3:
        response = _context4.sent;
        return _context4.abrupt("return", (response === null || response === void 0 || (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.map(function (obj) {
          return new _Partner(obj, retainedOptions(options));
        })) || []);
      case 4:
      case "end":
        return _context4.stop();
    }
  }, _callee4);
})));
(0, _defineProperty2.default)(Partner, "all", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _Partner.list(params, options);
});
// The items list() lists, one at a time: an async iterator that requests each page
// through list() only once the items before it have been taken (see Api._iterate).
(0, _defineProperty2.default)(Partner, "listIterator", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _Api.default._iterate(params, options, function (pageParams, pageOptions) {
    return _Partner.list(pageParams, pageOptions);
  });
});
// Parameters:
//   id (required) - int64 - Partner ID.
(0, _defineProperty2.default)(Partner, "find", /*#__PURE__*/function () {
  var _ref7 = (0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee5(id) {
    var params,
      options,
      response,
      _args5 = arguments;
    return _regenerator.default.wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          params = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : {};
          options = _args5.length > 2 && _args5[2] !== undefined ? _args5[2] : {};
          if ((0, _utils.isObject)(params)) {
            _context5.next = 1;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 1:
          // The request is prepared on a shallow copy, so the caller's params stay as they were.
          params = _objectSpread({}, params);
          params.id = id;
          if (params.id) {
            _context5.next = 2;
            break;
          }
          throw new errors.MissingParameterError('Parameter missing: id');
        case 2:
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context5.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          _context5.next = 4;
          return _Api.default.sendRequest("/partners/".concat(encodeURIComponent(params.id)), 'GET', params, options);
        case 4:
          response = _context5.sent;
          return _context5.abrupt("return", new _Partner(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
        case 5:
        case "end":
          return _context5.stop();
      }
    }, _callee5);
  }));
  return function (_x) {
    return _ref7.apply(this, arguments);
  };
}());
(0, _defineProperty2.default)(Partner, "get", function (id) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _Partner.find(id, params, options);
});
// Parameters:
//   ai_assistant_personality_id - int64 - AI Assistant Personality ID assigned to this Partner, if any. Users in the Partner inherit it unless a direct per-user assignment overrides it.
//   allowed_ips - string - A list of allowed IPs for this Partner. Newline delimited. Partner User IP access is allowed when the IP matches the Partner, User, or Site allowed IP lists.
//   allow_bypassing_2fa_policies - boolean - Allow Partner Admins to change Two-Factor Authentication requirements for Partner Users.
//   allow_credential_changes - boolean - Allow Partner Admins to change usernames and email addresses, and change or reset credentials, for users belonging to this Partner.
//   allow_providing_gpg_keys - boolean - Allow Partner Admins to provide GPG keys.
//   allow_user_creation - boolean - Allow Partner Admins to create users.
//   cc_emails_to_responsible_party - boolean - When `true`, the responsible User or Group receives eligible email copies for Partner Users without their own Responsible Party. Welcome emails trigger a separate onboarding notice. Password recovery links, email verification codes, and signed export links go only to the primary email address.
//   notes - string - Notes about this Partner.
//   partner_channel_template_id - int64 - First assigned Partner Channel Template ID, for compatibility. Use partner_channel_template_ids for all assignments. Writing this field replaces all assignments with this one Template; null removes all assignments. The list takes precedence when both fields are provided.
//   partner_channel_template_ids - array(int64) - IDs of Partner Channel Templates assigned to this Partner, in the same Site and Workspace. Providing this replaces all assignments; an empty array removes all assignments. Each Template maintains its own Channel. Unassigned Channels remain in place as manually managed Channels.
//   responsible_group_id - int64 - ID of the Group responsible for this Partner.
//   responsible_user_id - int64 - ID of the User responsible for this Partner.
//   show_partner_channel_home_page - boolean - Show Partner users a simplified home page built from this Partner's Channels.
//   tags - string - Comma-separated list of Tags for this Partner. Tags are used for other features, such as UserLifecycleRules, which can target specific tags.  Tags must only contain lowercase letters, numbers, and hyphens.
//   name (required) - string - The name of the Partner.
//   root_folder (required) - string - The root folder path for this Partner.
//   workspace_id - int64 - ID of the Workspace associated with this Partner.
(0, _defineProperty2.default)(Partner, "create", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee6() {
  var params,
    options,
    response,
    _args6 = arguments;
  return _regenerator.default.wrap(function (_context6) {
    while (1) switch (_context6.prev = _context6.next) {
      case 0:
        params = _args6.length > 0 && _args6[0] !== undefined ? _args6[0] : {};
        options = _args6.length > 1 && _args6[1] !== undefined ? _args6[1] : {};
        if (params.name) {
          _context6.next = 1;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: name');
      case 1:
        if (params.root_folder) {
          _context6.next = 2;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: root_folder');
      case 2:
        if (!(params.ai_assistant_personality_id !== undefined && params.ai_assistant_personality_id !== null && !(0, _utils.isInt)(params.ai_assistant_personality_id))) {
          _context6.next = 3;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ai_assistant_personality_id must be of type Int, received ".concat((0, _utils.getType)(params.ai_assistant_personality_id)));
      case 3:
        if (!(params.allowed_ips !== undefined && params.allowed_ips !== null && !(0, _utils.isString)(params.allowed_ips))) {
          _context6.next = 4;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: allowed_ips must be of type String, received ".concat((0, _utils.getType)(params.allowed_ips)));
      case 4:
        if (!((0, _utils.isArray)(params.allow_bypassing_2fa_policies) || (0, _utils.isObject)(params.allow_bypassing_2fa_policies))) {
          _context6.next = 5;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: allow_bypassing_2fa_policies must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_bypassing_2fa_policies)));
      case 5:
        if (!((0, _utils.isArray)(params.allow_credential_changes) || (0, _utils.isObject)(params.allow_credential_changes))) {
          _context6.next = 6;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: allow_credential_changes must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_credential_changes)));
      case 6:
        if (!((0, _utils.isArray)(params.allow_providing_gpg_keys) || (0, _utils.isObject)(params.allow_providing_gpg_keys))) {
          _context6.next = 7;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: allow_providing_gpg_keys must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_providing_gpg_keys)));
      case 7:
        if (!((0, _utils.isArray)(params.allow_user_creation) || (0, _utils.isObject)(params.allow_user_creation))) {
          _context6.next = 8;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: allow_user_creation must be of type Boolean, received ".concat((0, _utils.getType)(params.allow_user_creation)));
      case 8:
        if (!((0, _utils.isArray)(params.cc_emails_to_responsible_party) || (0, _utils.isObject)(params.cc_emails_to_responsible_party))) {
          _context6.next = 9;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: cc_emails_to_responsible_party must be of type Boolean, received ".concat((0, _utils.getType)(params.cc_emails_to_responsible_party)));
      case 9:
        if (!(params.notes !== undefined && params.notes !== null && !(0, _utils.isString)(params.notes))) {
          _context6.next = 10;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: notes must be of type String, received ".concat((0, _utils.getType)(params.notes)));
      case 10:
        if (!(params.partner_channel_template_id !== undefined && params.partner_channel_template_id !== null && !(0, _utils.isInt)(params.partner_channel_template_id))) {
          _context6.next = 11;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: partner_channel_template_id must be of type Int, received ".concat((0, _utils.getType)(params.partner_channel_template_id)));
      case 11:
        if (!(params.partner_channel_template_ids !== undefined && params.partner_channel_template_ids !== null && !(0, _utils.isArray)(params.partner_channel_template_ids))) {
          _context6.next = 12;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: partner_channel_template_ids must be of type Array, received ".concat((0, _utils.getType)(params.partner_channel_template_ids)));
      case 12:
        if (!(params.responsible_group_id !== undefined && params.responsible_group_id !== null && !(0, _utils.isInt)(params.responsible_group_id))) {
          _context6.next = 13;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: responsible_group_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_group_id)));
      case 13:
        if (!(params.responsible_user_id !== undefined && params.responsible_user_id !== null && !(0, _utils.isInt)(params.responsible_user_id))) {
          _context6.next = 14;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: responsible_user_id must be of type Int, received ".concat((0, _utils.getType)(params.responsible_user_id)));
      case 14:
        if (!((0, _utils.isArray)(params.show_partner_channel_home_page) || (0, _utils.isObject)(params.show_partner_channel_home_page))) {
          _context6.next = 15;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: show_partner_channel_home_page must be of type Boolean, received ".concat((0, _utils.getType)(params.show_partner_channel_home_page)));
      case 15:
        if (!(params.tags !== undefined && params.tags !== null && !(0, _utils.isString)(params.tags))) {
          _context6.next = 16;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: tags must be of type String, received ".concat((0, _utils.getType)(params.tags)));
      case 16:
        if (!(params.name !== undefined && params.name !== null && !(0, _utils.isString)(params.name))) {
          _context6.next = 17;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: name must be of type String, received ".concat((0, _utils.getType)(params.name)));
      case 17:
        if (!(params.root_folder !== undefined && params.root_folder !== null && !(0, _utils.isString)(params.root_folder))) {
          _context6.next = 18;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: root_folder must be of type String, received ".concat((0, _utils.getType)(params.root_folder)));
      case 18:
        if (!(params.workspace_id !== undefined && params.workspace_id !== null && !(0, _utils.isInt)(params.workspace_id))) {
          _context6.next = 19;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.workspace_id)));
      case 19:
        _context6.next = 20;
        return _Api.default.sendRequest('/partners', 'POST', params, options);
      case 20:
        response = _context6.sent;
        return _context6.abrupt("return", new _Partner(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
      case 21:
      case "end":
        return _context6.stop();
    }
  }, _callee6);
})));
var _default = exports.default = Partner;
module.exports = Partner;
module.exports.default = Partner;