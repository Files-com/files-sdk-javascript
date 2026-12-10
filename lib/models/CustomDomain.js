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
var _CustomDomain;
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
 * Class CustomDomain
 */
var CustomDomain = /*#__PURE__*/(0, _createClass2.default)(function CustomDomain() {
  var _this = this;
  var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  (0, _classCallCheck2.default)(this, CustomDomain);
  (0, _defineProperty2.default)(this, "attributes", {});
  (0, _defineProperty2.default)(this, "options", {});
  (0, _defineProperty2.default)(this, "isLoaded", function () {
    return !!_this.attributes.id;
  });
  // int64 # Custom Domain ID.
  (0, _defineProperty2.default)(this, "getId", function () {
    return _this.attributes.id;
  });
  (0, _defineProperty2.default)(this, "setId", function (value) {
    _this.attributes.id = value;
    exposeAttributes(_this, ['id']);
  });
  // int64 # Workspace ID (0 for the default workspace).
  (0, _defineProperty2.default)(this, "getWorkspaceId", function () {
    return _this.attributes.workspace_id;
  });
  (0, _defineProperty2.default)(this, "setWorkspaceId", function (value) {
    _this.attributes.workspace_id = value;
    exposeAttributes(_this, ['workspace_id']);
  });
  // boolean # Allow all workspaces to use this default-workspace Custom Domain.
  (0, _defineProperty2.default)(this, "getAvailableToAllWorkspaces", function () {
    return _this.attributes.available_to_all_workspaces;
  });
  (0, _defineProperty2.default)(this, "setAvailableToAllWorkspaces", function (value) {
    _this.attributes.available_to_all_workspaces = value;
    exposeAttributes(_this, ['available_to_all_workspaces']);
  });
  // array(string) # Eligible public IP addresses for Remote Server outbound connections. Empty when this Custom Domain is not eligible for outbound selection.
  (0, _defineProperty2.default)(this, "getOutboundIpAddresses", function () {
    return _this.attributes.outbound_ip_addresses;
  });
  (0, _defineProperty2.default)(this, "setOutboundIpAddresses", function (value) {
    _this.attributes.outbound_ip_addresses = value;
    exposeAttributes(_this, ['outbound_ip_addresses']);
  });
  // string # Customer-owned domain name.
  (0, _defineProperty2.default)(this, "getDomain", function () {
    return _this.attributes.domain;
  });
  (0, _defineProperty2.default)(this, "setDomain", function (value) {
    _this.attributes.domain = value;
    exposeAttributes(_this, ['domain']);
  });
  // string # Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to `unassigned` automatically when a bound `public_hosting` folder behavior is deleted, and can be set manually via the API for any reason.
  (0, _defineProperty2.default)(this, "getDestination", function () {
    return _this.attributes.destination;
  });
  (0, _defineProperty2.default)(this, "setDestination", function (value) {
    _this.attributes.destination = value;
    exposeAttributes(_this, ['destination']);
  });
  // array(string) # Exact HTTP or HTTPS origins allowed to make cross-origin S3 requests on this custom domain. Requires destination s3_endpoint. Include nondefault ports when needed. Wildcards and null origins are not supported. An unset or empty list disables CORS.
  (0, _defineProperty2.default)(this, "getS3CorsAllowedOrigins", function () {
    return _this.attributes.s3_cors_allowed_origins;
  });
  (0, _defineProperty2.default)(this, "setS3CorsAllowedOrigins", function (value) {
    _this.attributes.s3_cors_allowed_origins = value;
    exposeAttributes(_this, ['s3_cors_allowed_origins']);
  });
  // string # Current DNS verification status.
  (0, _defineProperty2.default)(this, "getDnsStatus", function () {
    return _this.attributes.dns_status;
  });
  (0, _defineProperty2.default)(this, "setDnsStatus", function (value) {
    _this.attributes.dns_status = value;
    exposeAttributes(_this, ['dns_status']);
  });
  // int64 # Current SSL certificate ID.
  (0, _defineProperty2.default)(this, "getSslCertificateId", function () {
    return _this.attributes.ssl_certificate_id;
  });
  (0, _defineProperty2.default)(this, "setSslCertificateId", function (value) {
    _this.attributes.ssl_certificate_id = value;
    exposeAttributes(_this, ['ssl_certificate_id']);
  });
  // boolean # Is this domain's SSL certificate automatically managed and renewed by Files.com?
  (0, _defineProperty2.default)(this, "getBrickManaged", function () {
    return _this.attributes.brick_managed;
  });
  (0, _defineProperty2.default)(this, "setBrickManaged", function (value) {
    _this.attributes.brick_managed = value;
    exposeAttributes(_this, ['brick_managed']);
  });
  // int64 # Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior.  Preserved as historical context when `destination` becomes `unassigned`.
  (0, _defineProperty2.default)(this, "getFolderBehaviorId", function () {
    return _this.attributes.folder_behavior_id;
  });
  (0, _defineProperty2.default)(this, "setFolderBehaviorId", function (value) {
    _this.attributes.folder_behavior_id = value;
    exposeAttributes(_this, ['folder_behavior_id']);
  });
  // array(string) # Dedicated public IP addresses allocated to this Custom Domain.
  (0, _defineProperty2.default)(this, "getIpAddresses", function () {
    return _this.attributes.ip_addresses;
  });
  (0, _defineProperty2.default)(this, "setIpAddresses", function (value) {
    _this.attributes.ip_addresses = value;
    exposeAttributes(_this, ['ip_addresses']);
  });
  // date-time # When this Custom Domain was created.
  (0, _defineProperty2.default)(this, "getCreatedAt", function () {
    return _this.attributes.created_at;
  });
  // date-time # When this Custom Domain was last updated.
  (0, _defineProperty2.default)(this, "getUpdatedAt", function () {
    return _this.attributes.updated_at;
  });
  // Parameters:
  //   available_to_all_workspaces - boolean - Allow all workspaces to use this default-workspace Custom Domain.
  //   workspace_id - int64 - Workspace ID (0 for the default workspace).
  //   destination - string - Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to `unassigned` automatically when a bound `public_hosting` folder behavior is deleted, and can be set manually via the API for any reason.
  //   s3_cors_allowed_origins - array(string) - Exact HTTP or HTTPS origins allowed to make cross-origin S3 requests on this custom domain. Requires destination s3_endpoint. Include nondefault ports when needed. Wildcards and null origins are not supported. An unset or empty list disables CORS.
  //   folder_behavior_id - int64 - Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior.  Preserved as historical context when `destination` becomes `unassigned`.
  //   ssl_certificate_id - int64 - Current SSL certificate ID.
  //   domain - string - Customer-owned domain name.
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
          if (!((0, _utils.isArray)(params.available_to_all_workspaces) || (0, _utils.isObject)(params.available_to_all_workspaces))) {
            _context.next = 4;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: available_to_all_workspaces must be of type Boolean, received ".concat((0, _utils.getType)(params.available_to_all_workspaces)));
        case 4:
          if (!(params.workspace_id !== undefined && params.workspace_id !== null && !(0, _utils.isInt)(params.workspace_id))) {
            _context.next = 5;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.workspace_id)));
        case 5:
          if (!(params.destination !== undefined && params.destination !== null && !(0, _utils.isString)(params.destination))) {
            _context.next = 6;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: destination must be of type String, received ".concat((0, _utils.getType)(params.destination)));
        case 6:
          if (!(params.s3_cors_allowed_origins !== undefined && params.s3_cors_allowed_origins !== null && !(0, _utils.isArray)(params.s3_cors_allowed_origins))) {
            _context.next = 7;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: s3_cors_allowed_origins must be of type Array, received ".concat((0, _utils.getType)(params.s3_cors_allowed_origins)));
        case 7:
          if (!(params.folder_behavior_id !== undefined && params.folder_behavior_id !== null && !(0, _utils.isInt)(params.folder_behavior_id))) {
            _context.next = 8;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: folder_behavior_id must be of type Int, received ".concat((0, _utils.getType)(params.folder_behavior_id)));
        case 8:
          if (!(params.ssl_certificate_id !== undefined && params.ssl_certificate_id !== null && !(0, _utils.isInt)(params.ssl_certificate_id))) {
            _context.next = 9;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: ssl_certificate_id must be of type Int, received ".concat((0, _utils.getType)(params.ssl_certificate_id)));
        case 9:
          if (!(params.domain !== undefined && params.domain !== null && !(0, _utils.isString)(params.domain))) {
            _context.next = 10;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: domain must be of type String, received ".concat((0, _utils.getType)(params.domain)));
        case 10:
          if (params.id) {
            _context.next = 12;
            break;
          }
          if (!_this.attributes.id) {
            _context.next = 11;
            break;
          }
          params.id = _this.id;
          _context.next = 12;
          break;
        case 11:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 12:
          _context.next = 13;
          return _Api.default.sendRequest("/custom_domains/".concat(encodeURIComponent(params.id)), 'PATCH', params, _this.options);
        case 13:
          response = _context.sent;
          adoptAttributes(_this, response === null || response === void 0 ? void 0 : response.data);
          return _context.abrupt("return", _this);
        case 14:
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
          return _Api.default.sendRequest("/custom_domains/".concat(encodeURIComponent(params.id)), 'DELETE', params, _this.options);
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
          return CustomDomain.create(_this.attributes, _this.options);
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
_CustomDomain = CustomDomain;
// Parameters:
//   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
//   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
//   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `id` or `available_to_all_workspaces`.
//   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`.
(0, _defineProperty2.default)(CustomDomain, "list", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee4() {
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
        return _Api.default.sendRequest('/custom_domains', 'GET', params, options);
      case 3:
        response = _context4.sent;
        return _context4.abrupt("return", (response === null || response === void 0 || (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.map(function (obj) {
          return new _CustomDomain(obj, retainedOptions(options));
        })) || []);
      case 4:
      case "end":
        return _context4.stop();
    }
  }, _callee4);
})));
(0, _defineProperty2.default)(CustomDomain, "all", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _CustomDomain.list(params, options);
});
// The items list() lists, one at a time: an async iterator that requests each page
// through list() only once the items before it have been taken (see Api._iterate).
(0, _defineProperty2.default)(CustomDomain, "listIterator", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _Api.default._iterate(params, options, function (pageParams, pageOptions) {
    return _CustomDomain.list(pageParams, pageOptions);
  });
});
// Parameters:
//   id (required) - int64 - Custom Domain ID.
(0, _defineProperty2.default)(CustomDomain, "find", /*#__PURE__*/function () {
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
          return _Api.default.sendRequest("/custom_domains/".concat(encodeURIComponent(params.id)), 'GET', params, options);
        case 4:
          response = _context5.sent;
          return _context5.abrupt("return", new _CustomDomain(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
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
(0, _defineProperty2.default)(CustomDomain, "get", function (id) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _CustomDomain.find(id, params, options);
});
// Parameters:
//   available_to_all_workspaces - boolean - Allow all workspaces to use this default-workspace Custom Domain.
//   workspace_id - int64 - Workspace ID (0 for the default workspace).
//   destination - string - Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to `unassigned` automatically when a bound `public_hosting` folder behavior is deleted, and can be set manually via the API for any reason.
//   s3_cors_allowed_origins - array(string) - Exact HTTP or HTTPS origins allowed to make cross-origin S3 requests on this custom domain. Requires destination s3_endpoint. Include nondefault ports when needed. Wildcards and null origins are not supported. An unset or empty list disables CORS.
//   folder_behavior_id - int64 - Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior.  Preserved as historical context when `destination` becomes `unassigned`.
//   ssl_certificate_id - int64 - Current SSL certificate ID.
//   domain (required) - string - Customer-owned domain name.
(0, _defineProperty2.default)(CustomDomain, "create", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee6() {
  var params,
    options,
    response,
    _args6 = arguments;
  return _regenerator.default.wrap(function (_context6) {
    while (1) switch (_context6.prev = _context6.next) {
      case 0:
        params = _args6.length > 0 && _args6[0] !== undefined ? _args6[0] : {};
        options = _args6.length > 1 && _args6[1] !== undefined ? _args6[1] : {};
        if (params.domain) {
          _context6.next = 1;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: domain');
      case 1:
        if (!((0, _utils.isArray)(params.available_to_all_workspaces) || (0, _utils.isObject)(params.available_to_all_workspaces))) {
          _context6.next = 2;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: available_to_all_workspaces must be of type Boolean, received ".concat((0, _utils.getType)(params.available_to_all_workspaces)));
      case 2:
        if (!(params.workspace_id !== undefined && params.workspace_id !== null && !(0, _utils.isInt)(params.workspace_id))) {
          _context6.next = 3;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: workspace_id must be of type Int, received ".concat((0, _utils.getType)(params.workspace_id)));
      case 3:
        if (!(params.destination !== undefined && params.destination !== null && !(0, _utils.isString)(params.destination))) {
          _context6.next = 4;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: destination must be of type String, received ".concat((0, _utils.getType)(params.destination)));
      case 4:
        if (!(params.s3_cors_allowed_origins !== undefined && params.s3_cors_allowed_origins !== null && !(0, _utils.isArray)(params.s3_cors_allowed_origins))) {
          _context6.next = 5;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: s3_cors_allowed_origins must be of type Array, received ".concat((0, _utils.getType)(params.s3_cors_allowed_origins)));
      case 5:
        if (!(params.folder_behavior_id !== undefined && params.folder_behavior_id !== null && !(0, _utils.isInt)(params.folder_behavior_id))) {
          _context6.next = 6;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: folder_behavior_id must be of type Int, received ".concat((0, _utils.getType)(params.folder_behavior_id)));
      case 6:
        if (!(params.ssl_certificate_id !== undefined && params.ssl_certificate_id !== null && !(0, _utils.isInt)(params.ssl_certificate_id))) {
          _context6.next = 7;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: ssl_certificate_id must be of type Int, received ".concat((0, _utils.getType)(params.ssl_certificate_id)));
      case 7:
        if (!(params.domain !== undefined && params.domain !== null && !(0, _utils.isString)(params.domain))) {
          _context6.next = 8;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: domain must be of type String, received ".concat((0, _utils.getType)(params.domain)));
      case 8:
        _context6.next = 9;
        return _Api.default.sendRequest('/custom_domains', 'POST', params, options);
      case 9:
        response = _context6.sent;
        return _context6.abrupt("return", new _CustomDomain(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
      case 10:
      case "end":
        return _context6.stop();
    }
  }, _callee6);
})));
// Parameters:
//   id (required) - int64 - Custom Domain ID.
//   count (required) - int64 - Number of dedicated IP addresses to allocate.
(0, _defineProperty2.default)(CustomDomain, "createAllocateIp", /*#__PURE__*/function () {
  var _ref9 = (0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee7(id) {
    var params,
      options,
      response,
      _args7 = arguments;
    return _regenerator.default.wrap(function (_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          params = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : {};
          options = _args7.length > 2 && _args7[2] !== undefined ? _args7[2] : {};
          if ((0, _utils.isObject)(params)) {
            _context7.next = 1;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 1:
          // The request is prepared on a shallow copy, so the caller's params stay as they were.
          params = _objectSpread({}, params);
          params.id = id;
          if (params.id) {
            _context7.next = 2;
            break;
          }
          throw new errors.MissingParameterError('Parameter missing: id');
        case 2:
          if (params.count) {
            _context7.next = 3;
            break;
          }
          throw new errors.MissingParameterError('Parameter missing: count');
        case 3:
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context7.next = 4;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 4:
          if (!(params.count !== undefined && params.count !== null && !(0, _utils.isInt)(params.count))) {
            _context7.next = 5;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: count must be of type Int, received ".concat((0, _utils.getType)(params.count)));
        case 5:
          _context7.next = 6;
          return _Api.default.sendRequest("/custom_domains/".concat(encodeURIComponent(params.id), "/allocate_ips"), 'POST', params, options);
        case 6:
          response = _context7.sent;
          return _context7.abrupt("return", new _CustomDomain(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
        case 7:
        case "end":
          return _context7.stop();
      }
    }, _callee7);
  }));
  return function (_x2) {
    return _ref9.apply(this, arguments);
  };
}());
var _default = exports.default = CustomDomain;
module.exports = CustomDomain;
module.exports.default = CustomDomain;