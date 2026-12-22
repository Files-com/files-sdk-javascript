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
var _As2Partner;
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
 * Class As2Partner
 */
var As2Partner = /*#__PURE__*/(0, _createClass2.default)(function As2Partner() {
  var _this = this;
  var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  (0, _classCallCheck2.default)(this, As2Partner);
  (0, _defineProperty2.default)(this, "attributes", {});
  (0, _defineProperty2.default)(this, "options", {});
  (0, _defineProperty2.default)(this, "isLoaded", function () {
    return !!_this.attributes.id;
  });
  // int64 # ID of the AS2 Partner.
  (0, _defineProperty2.default)(this, "getId", function () {
    return _this.attributes.id;
  });
  (0, _defineProperty2.default)(this, "setId", function (value) {
    _this.attributes.id = value;
    exposeAttributes(_this, ['id']);
  });
  // int64 # ID of the Workspace associated with this AS2 Partner.
  (0, _defineProperty2.default)(this, "getWorkspaceId", function () {
    return _this.attributes.workspace_id;
  });
  (0, _defineProperty2.default)(this, "setWorkspaceId", function (value) {
    _this.attributes.workspace_id = value;
    exposeAttributes(_this, ['workspace_id']);
  });
  // int64 # ID of the AS2 Station associated with this partner.
  (0, _defineProperty2.default)(this, "getAs2StationId", function () {
    return _this.attributes.as2_station_id;
  });
  (0, _defineProperty2.default)(this, "setAs2StationId", function (value) {
    _this.attributes.as2_station_id = value;
    exposeAttributes(_this, ['as2_station_id']);
  });
  // string # The partner's formal AS2 name.
  (0, _defineProperty2.default)(this, "getName", function () {
    return _this.attributes.name;
  });
  (0, _defineProperty2.default)(this, "setName", function (value) {
    _this.attributes.name = value;
    exposeAttributes(_this, ['name']);
  });
  // string # Public URI where we will send the AS2 messages (via HTTP/HTTPS). Changing this clears the saved HTTP Authentication password unless http_auth_password is provided with the change.
  (0, _defineProperty2.default)(this, "getUri", function () {
    return _this.attributes.uri;
  });
  (0, _defineProperty2.default)(this, "setUri", function (value) {
    _this.attributes.uri = value;
    exposeAttributes(_this, ['uri']);
  });
  // string # Should we require that the remote HTTP server have a valid SSL Certificate for HTTPS? (This only applies to Outgoing AS2 message from Files.com to a Partner.)
  (0, _defineProperty2.default)(this, "getServerCertificate", function () {
    return _this.attributes.server_certificate;
  });
  (0, _defineProperty2.default)(this, "setServerCertificate", function (value) {
    _this.attributes.server_certificate = value;
    exposeAttributes(_this, ['server_certificate']);
  });
  // string # Username to send to server for HTTP Authentication.
  (0, _defineProperty2.default)(this, "getHttpAuthUsername", function () {
    return _this.attributes.http_auth_username;
  });
  (0, _defineProperty2.default)(this, "setHttpAuthUsername", function (value) {
    _this.attributes.http_auth_username = value;
    exposeAttributes(_this, ['http_auth_username']);
  });
  // object # Additional HTTP Headers for outgoing message sent to this partner.
  (0, _defineProperty2.default)(this, "getAdditionalHttpHeaders", function () {
    return _this.attributes.additional_http_headers;
  });
  (0, _defineProperty2.default)(this, "setAdditionalHttpHeaders", function (value) {
    _this.attributes.additional_http_headers = value;
    exposeAttributes(_this, ['additional_http_headers']);
  });
  // string # Default mime type of the file attached to the encrypted message
  (0, _defineProperty2.default)(this, "getDefaultMimeType", function () {
    return _this.attributes.default_mime_type;
  });
  (0, _defineProperty2.default)(this, "setDefaultMimeType", function (value) {
    _this.attributes.default_mime_type = value;
    exposeAttributes(_this, ['default_mime_type']);
  });
  // string # How should Files.com evaluate message transfer success based on a partner's MDN response?  This setting does not affect MDN storage; all MDNs received from a partner are always stored. `none`: MDN is stored for informational purposes only, a successful HTTPS transfer is a successful AS2 transfer. `weak`: Inspect the MDN for MIC and Disposition only. `normal`: `weak` plus validate MDN signature matches body, `strict`: `normal` but do not allow signatures from self-signed or incorrectly purposed certificates. `auto`: Automatically set the correct value for this setting based on next mdn received.
  (0, _defineProperty2.default)(this, "getMdnValidationLevel", function () {
    return _this.attributes.mdn_validation_level;
  });
  (0, _defineProperty2.default)(this, "setMdnValidationLevel", function (value) {
    _this.attributes.mdn_validation_level = value;
    exposeAttributes(_this, ['mdn_validation_level']);
  });
  // string # Should Files.com require signatures on incoming AS2 messages?  `normal`: require that incoming messages are signed with a valid matching signature. `none`: Unsigned incoming messages are allowed. `auto`: A one-time starting state. The next message received is always accepted and switches this to `normal` if it carries a valid signature, or `none` if it does not.
  (0, _defineProperty2.default)(this, "getSignatureValidationLevel", function () {
    return _this.attributes.signature_validation_level;
  });
  (0, _defineProperty2.default)(this, "setSignatureValidationLevel", function (value) {
    _this.attributes.signature_validation_level = value;
    exposeAttributes(_this, ['signature_validation_level']);
  });
  // boolean # If `true`, we will use your site's dedicated IPs for all outbound connections to this AS2 Partner.
  (0, _defineProperty2.default)(this, "getEnableDedicatedIps", function () {
    return _this.attributes.enable_dedicated_ips;
  });
  (0, _defineProperty2.default)(this, "setEnableDedicatedIps", function (value) {
    _this.attributes.enable_dedicated_ips = value;
    exposeAttributes(_this, ['enable_dedicated_ips']);
  });
  // string # Serial of public certificate used for message security in hex format.
  (0, _defineProperty2.default)(this, "getHexPublicCertificateSerial", function () {
    return _this.attributes.hex_public_certificate_serial;
  });
  (0, _defineProperty2.default)(this, "setHexPublicCertificateSerial", function (value) {
    _this.attributes.hex_public_certificate_serial = value;
    exposeAttributes(_this, ['hex_public_certificate_serial']);
  });
  // string # Public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificate", function () {
    return _this.attributes.public_certificate;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificate", function (value) {
    _this.attributes.public_certificate = value;
    exposeAttributes(_this, ['public_certificate']);
  });
  // string # MD5 hash of public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificateMd5", function () {
    return _this.attributes.public_certificate_md5;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificateMd5", function (value) {
    _this.attributes.public_certificate_md5 = value;
    exposeAttributes(_this, ['public_certificate_md5']);
  });
  // string # Subject of public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificateSubject", function () {
    return _this.attributes.public_certificate_subject;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificateSubject", function (value) {
    _this.attributes.public_certificate_subject = value;
    exposeAttributes(_this, ['public_certificate_subject']);
  });
  // string # Issuer of public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificateIssuer", function () {
    return _this.attributes.public_certificate_issuer;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificateIssuer", function (value) {
    _this.attributes.public_certificate_issuer = value;
    exposeAttributes(_this, ['public_certificate_issuer']);
  });
  // string # Serial of public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificateSerial", function () {
    return _this.attributes.public_certificate_serial;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificateSerial", function (value) {
    _this.attributes.public_certificate_serial = value;
    exposeAttributes(_this, ['public_certificate_serial']);
  });
  // string # Not before value of public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificateNotBefore", function () {
    return _this.attributes.public_certificate_not_before;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificateNotBefore", function (value) {
    _this.attributes.public_certificate_not_before = value;
    exposeAttributes(_this, ['public_certificate_not_before']);
  });
  // string # Not after value of public certificate used for message security.
  (0, _defineProperty2.default)(this, "getPublicCertificateNotAfter", function () {
    return _this.attributes.public_certificate_not_after;
  });
  (0, _defineProperty2.default)(this, "setPublicCertificateNotAfter", function (value) {
    _this.attributes.public_certificate_not_after = value;
    exposeAttributes(_this, ['public_certificate_not_after']);
  });
  // string # Password to send to server for HTTP Authentication.
  (0, _defineProperty2.default)(this, "getHttpAuthPassword", function () {
    return _this.attributes.http_auth_password;
  });
  (0, _defineProperty2.default)(this, "setHttpAuthPassword", function (value) {
    _this.attributes.http_auth_password = value;
    exposeAttributes(_this, ['http_auth_password']);
  });
  // string # Base64-encoded PKCS#12 (.pfx or .p12) file containing the partner's public certificate. Provide this instead of public_certificate. Any private key in the file is discarded. A public-only file must contain exactly one certificate.
  (0, _defineProperty2.default)(this, "getPkcs12", function () {
    return _this.attributes.pkcs12;
  });
  (0, _defineProperty2.default)(this, "setPkcs12", function (value) {
    _this.attributes.pkcs12 = value;
    exposeAttributes(_this, ['pkcs12']);
  });
  // string # Password for pkcs12. The file and password are used only for import; the extracted public certificate is stored as PEM.
  (0, _defineProperty2.default)(this, "getPkcs12Password", function () {
    return _this.attributes.pkcs12_password;
  });
  (0, _defineProperty2.default)(this, "setPkcs12Password", function (value) {
    _this.attributes.pkcs12_password = value;
    exposeAttributes(_this, ['pkcs12_password']);
  });
  // Parameters:
  //   enable_dedicated_ips - boolean - If `true`, we will use your site's dedicated IPs for all outbound connections to this AS2 Partner.
  //   http_auth_username - string - Username to send to server for HTTP Authentication.
  //   http_auth_password - string - Password to send to server for HTTP Authentication.
  //   mdn_validation_level - string - How should Files.com evaluate message transfer success based on a partner's MDN response?  This setting does not affect MDN storage; all MDNs received from a partner are always stored. `none`: MDN is stored for informational purposes only, a successful HTTPS transfer is a successful AS2 transfer. `weak`: Inspect the MDN for MIC and Disposition only. `normal`: `weak` plus validate MDN signature matches body, `strict`: `normal` but do not allow signatures from self-signed or incorrectly purposed certificates. `auto`: Automatically set the correct value for this setting based on next mdn received.
  //   signature_validation_level - string - Should Files.com require signatures on incoming AS2 messages?  `normal`: require that incoming messages are signed with a valid matching signature. `none`: Unsigned incoming messages are allowed. `auto`: A one-time starting state. The next message received is always accepted and switches this to `normal` if it carries a valid signature, or `none` if it does not.
  //   server_certificate - string - Should we require that the remote HTTP server have a valid SSL Certificate for HTTPS? (This only applies to Outgoing AS2 message from Files.com to a Partner.)
  //   default_mime_type - string - Default mime type of the file attached to the encrypted message
  //   additional_http_headers - object - Additional HTTP Headers for outgoing message sent to this partner.
  //   name - string - The partner's formal AS2 name.
  //   uri - string - Public URI where we will send the AS2 messages (via HTTP/HTTPS). Changing this clears the saved HTTP Authentication password unless http_auth_password is provided with the change.
  //   public_certificate - string - Public certificate for AS2 Partner.  Note: This is the certificate for AS2 message security, not a certificate used for HTTPS authentication.
  //   pkcs12 - string - Base64-encoded PKCS#12 (.pfx or .p12) file containing the partner's public certificate. Provide this instead of public_certificate. Any private key in the file is discarded. A public-only file must contain exactly one certificate.
  //   pkcs12_password - string - Password for pkcs12. The file and password are used only for import; the extracted public certificate is stored as PEM.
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
          if (!((0, _utils.isArray)(params.enable_dedicated_ips) || (0, _utils.isObject)(params.enable_dedicated_ips))) {
            _context.next = 4;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: enable_dedicated_ips must be of type Boolean, received ".concat((0, _utils.getType)(params.enable_dedicated_ips)));
        case 4:
          if (!(params.http_auth_username !== undefined && params.http_auth_username !== null && !(0, _utils.isString)(params.http_auth_username))) {
            _context.next = 5;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: http_auth_username must be of type String, received ".concat((0, _utils.getType)(params.http_auth_username)));
        case 5:
          if (!(params.http_auth_password !== undefined && params.http_auth_password !== null && !(0, _utils.isString)(params.http_auth_password))) {
            _context.next = 6;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: http_auth_password must be of type String, received ".concat((0, _utils.getType)(params.http_auth_password)));
        case 6:
          if (!(params.mdn_validation_level !== undefined && params.mdn_validation_level !== null && !(0, _utils.isString)(params.mdn_validation_level))) {
            _context.next = 7;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: mdn_validation_level must be of type String, received ".concat((0, _utils.getType)(params.mdn_validation_level)));
        case 7:
          if (!(params.signature_validation_level !== undefined && params.signature_validation_level !== null && !(0, _utils.isString)(params.signature_validation_level))) {
            _context.next = 8;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: signature_validation_level must be of type String, received ".concat((0, _utils.getType)(params.signature_validation_level)));
        case 8:
          if (!(params.server_certificate !== undefined && params.server_certificate !== null && !(0, _utils.isString)(params.server_certificate))) {
            _context.next = 9;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: server_certificate must be of type String, received ".concat((0, _utils.getType)(params.server_certificate)));
        case 9:
          if (!(params.default_mime_type !== undefined && params.default_mime_type !== null && !(0, _utils.isString)(params.default_mime_type))) {
            _context.next = 10;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: default_mime_type must be of type String, received ".concat((0, _utils.getType)(params.default_mime_type)));
        case 10:
          if (!(params.name !== undefined && params.name !== null && !(0, _utils.isString)(params.name))) {
            _context.next = 11;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: name must be of type String, received ".concat((0, _utils.getType)(params.name)));
        case 11:
          if (!(params.uri !== undefined && params.uri !== null && !(0, _utils.isString)(params.uri))) {
            _context.next = 12;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: uri must be of type String, received ".concat((0, _utils.getType)(params.uri)));
        case 12:
          if (!(params.public_certificate !== undefined && params.public_certificate !== null && !(0, _utils.isString)(params.public_certificate))) {
            _context.next = 13;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: public_certificate must be of type String, received ".concat((0, _utils.getType)(params.public_certificate)));
        case 13:
          if (!(params.pkcs12 !== undefined && params.pkcs12 !== null && !(0, _utils.isString)(params.pkcs12))) {
            _context.next = 14;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: pkcs12 must be of type String, received ".concat((0, _utils.getType)(params.pkcs12)));
        case 14:
          if (!(params.pkcs12_password !== undefined && params.pkcs12_password !== null && !(0, _utils.isString)(params.pkcs12_password))) {
            _context.next = 15;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: pkcs12_password must be of type String, received ".concat((0, _utils.getType)(params.pkcs12_password)));
        case 15:
          if (params.id) {
            _context.next = 17;
            break;
          }
          if (!_this.attributes.id) {
            _context.next = 16;
            break;
          }
          params.id = _this.id;
          _context.next = 17;
          break;
        case 16:
          throw new errors.MissingParameterError('Parameter missing: id');
        case 17:
          _context.next = 18;
          return _Api.default.sendRequest("/as2_partners/".concat(encodeURIComponent(params.id)), 'PATCH', params, _this.options);
        case 18:
          response = _context.sent;
          adoptAttributes(_this, response === null || response === void 0 ? void 0 : response.data);
          return _context.abrupt("return", _this);
        case 19:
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
          return _Api.default.sendRequest("/as2_partners/".concat(encodeURIComponent(params.id)), 'DELETE', params, _this.options);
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
          return As2Partner.create(_this.attributes, _this.options);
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
_As2Partner = As2Partner;
// Parameters:
//   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
//   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
//   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `as2_station_id` or `name`.
//   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `as2_station_id` and `workspace_id`. Valid field combinations are `[ workspace_id, as2_station_id ]`.
(0, _defineProperty2.default)(As2Partner, "list", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee4() {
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
        return _Api.default.sendRequest('/as2_partners', 'GET', params, options);
      case 3:
        response = _context4.sent;
        return _context4.abrupt("return", (response === null || response === void 0 || (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.map(function (obj) {
          return new _As2Partner(obj, retainedOptions(options));
        })) || []);
      case 4:
      case "end":
        return _context4.stop();
    }
  }, _callee4);
})));
(0, _defineProperty2.default)(As2Partner, "all", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _As2Partner.list(params, options);
});
// The items list() lists, one at a time: an async iterator that requests each page
// through list() only once the items before it have been taken (see Api._iterate).
(0, _defineProperty2.default)(As2Partner, "listIterator", function () {
  var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _Api.default._iterate(params, options, function (pageParams, pageOptions) {
    return _As2Partner.list(pageParams, pageOptions);
  });
});
// Parameters:
//   id (required) - int64 - As2 Partner ID.
(0, _defineProperty2.default)(As2Partner, "find", /*#__PURE__*/function () {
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
          return _Api.default.sendRequest("/as2_partners/".concat(encodeURIComponent(params.id)), 'GET', params, options);
        case 4:
          response = _context5.sent;
          return _context5.abrupt("return", new _As2Partner(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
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
(0, _defineProperty2.default)(As2Partner, "get", function (id) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _As2Partner.find(id, params, options);
});
// Parameters:
//   enable_dedicated_ips - boolean - If `true`, we will use your site's dedicated IPs for all outbound connections to this AS2 Partner.
//   http_auth_username - string - Username to send to server for HTTP Authentication.
//   http_auth_password - string - Password to send to server for HTTP Authentication.
//   mdn_validation_level - string - How should Files.com evaluate message transfer success based on a partner's MDN response?  This setting does not affect MDN storage; all MDNs received from a partner are always stored. `none`: MDN is stored for informational purposes only, a successful HTTPS transfer is a successful AS2 transfer. `weak`: Inspect the MDN for MIC and Disposition only. `normal`: `weak` plus validate MDN signature matches body, `strict`: `normal` but do not allow signatures from self-signed or incorrectly purposed certificates. `auto`: Automatically set the correct value for this setting based on next mdn received.
//   signature_validation_level - string - Should Files.com require signatures on incoming AS2 messages?  `normal`: require that incoming messages are signed with a valid matching signature. `none`: Unsigned incoming messages are allowed. `auto`: A one-time starting state. The next message received is always accepted and switches this to `normal` if it carries a valid signature, or `none` if it does not.
//   server_certificate - string - Should we require that the remote HTTP server have a valid SSL Certificate for HTTPS? (This only applies to Outgoing AS2 message from Files.com to a Partner.)
//   default_mime_type - string - Default mime type of the file attached to the encrypted message
//   additional_http_headers - object - Additional HTTP Headers for outgoing message sent to this partner.
//   as2_station_id (required) - int64 - ID of the AS2 Station associated with this partner.
//   name (required) - string - The partner's formal AS2 name.
//   uri (required) - string - Public URI where we will send the AS2 messages (via HTTP/HTTPS). Changing this clears the saved HTTP Authentication password unless http_auth_password is provided with the change.
//   public_certificate - string - Public certificate for AS2 Partner.  Note: This is the certificate for AS2 message security, not a certificate used for HTTPS authentication.
//   pkcs12 - string - Base64-encoded PKCS#12 (.pfx or .p12) file containing the partner's public certificate. Provide this instead of public_certificate. Any private key in the file is discarded. A public-only file must contain exactly one certificate.
//   pkcs12_password - string - Password for pkcs12. The file and password are used only for import; the extracted public certificate is stored as PEM.
(0, _defineProperty2.default)(As2Partner, "create", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee6() {
  var params,
    options,
    response,
    _args6 = arguments;
  return _regenerator.default.wrap(function (_context6) {
    while (1) switch (_context6.prev = _context6.next) {
      case 0:
        params = _args6.length > 0 && _args6[0] !== undefined ? _args6[0] : {};
        options = _args6.length > 1 && _args6[1] !== undefined ? _args6[1] : {};
        if (params.as2_station_id) {
          _context6.next = 1;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: as2_station_id');
      case 1:
        if (params.name) {
          _context6.next = 2;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: name');
      case 2:
        if (params.uri) {
          _context6.next = 3;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: uri');
      case 3:
        if (!((0, _utils.isArray)(params.enable_dedicated_ips) || (0, _utils.isObject)(params.enable_dedicated_ips))) {
          _context6.next = 4;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: enable_dedicated_ips must be of type Boolean, received ".concat((0, _utils.getType)(params.enable_dedicated_ips)));
      case 4:
        if (!(params.http_auth_username !== undefined && params.http_auth_username !== null && !(0, _utils.isString)(params.http_auth_username))) {
          _context6.next = 5;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: http_auth_username must be of type String, received ".concat((0, _utils.getType)(params.http_auth_username)));
      case 5:
        if (!(params.http_auth_password !== undefined && params.http_auth_password !== null && !(0, _utils.isString)(params.http_auth_password))) {
          _context6.next = 6;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: http_auth_password must be of type String, received ".concat((0, _utils.getType)(params.http_auth_password)));
      case 6:
        if (!(params.mdn_validation_level !== undefined && params.mdn_validation_level !== null && !(0, _utils.isString)(params.mdn_validation_level))) {
          _context6.next = 7;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: mdn_validation_level must be of type String, received ".concat((0, _utils.getType)(params.mdn_validation_level)));
      case 7:
        if (!(params.signature_validation_level !== undefined && params.signature_validation_level !== null && !(0, _utils.isString)(params.signature_validation_level))) {
          _context6.next = 8;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: signature_validation_level must be of type String, received ".concat((0, _utils.getType)(params.signature_validation_level)));
      case 8:
        if (!(params.server_certificate !== undefined && params.server_certificate !== null && !(0, _utils.isString)(params.server_certificate))) {
          _context6.next = 9;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: server_certificate must be of type String, received ".concat((0, _utils.getType)(params.server_certificate)));
      case 9:
        if (!(params.default_mime_type !== undefined && params.default_mime_type !== null && !(0, _utils.isString)(params.default_mime_type))) {
          _context6.next = 10;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: default_mime_type must be of type String, received ".concat((0, _utils.getType)(params.default_mime_type)));
      case 10:
        if (!(params.as2_station_id !== undefined && params.as2_station_id !== null && !(0, _utils.isInt)(params.as2_station_id))) {
          _context6.next = 11;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: as2_station_id must be of type Int, received ".concat((0, _utils.getType)(params.as2_station_id)));
      case 11:
        if (!(params.name !== undefined && params.name !== null && !(0, _utils.isString)(params.name))) {
          _context6.next = 12;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: name must be of type String, received ".concat((0, _utils.getType)(params.name)));
      case 12:
        if (!(params.uri !== undefined && params.uri !== null && !(0, _utils.isString)(params.uri))) {
          _context6.next = 13;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: uri must be of type String, received ".concat((0, _utils.getType)(params.uri)));
      case 13:
        if (!(params.public_certificate !== undefined && params.public_certificate !== null && !(0, _utils.isString)(params.public_certificate))) {
          _context6.next = 14;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: public_certificate must be of type String, received ".concat((0, _utils.getType)(params.public_certificate)));
      case 14:
        if (!(params.pkcs12 !== undefined && params.pkcs12 !== null && !(0, _utils.isString)(params.pkcs12))) {
          _context6.next = 15;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: pkcs12 must be of type String, received ".concat((0, _utils.getType)(params.pkcs12)));
      case 15:
        if (!(params.pkcs12_password !== undefined && params.pkcs12_password !== null && !(0, _utils.isString)(params.pkcs12_password))) {
          _context6.next = 16;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: pkcs12_password must be of type String, received ".concat((0, _utils.getType)(params.pkcs12_password)));
      case 16:
        _context6.next = 17;
        return _Api.default.sendRequest('/as2_partners', 'POST', params, options);
      case 17:
        response = _context6.sent;
        return _context6.abrupt("return", new _As2Partner(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
      case 18:
      case "end":
        return _context6.stop();
    }
  }, _callee6);
})));
var _default = exports.default = As2Partner;
module.exports = As2Partner;
module.exports.default = As2Partner;