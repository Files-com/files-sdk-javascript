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
var _AutomationFormFillerPreview;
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
 * Class AutomationFormFillerPreview
 */
var AutomationFormFillerPreview = /*#__PURE__*/(0, _createClass2.default)(function AutomationFormFillerPreview() {
  var _this = this;
  var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  (0, _classCallCheck2.default)(this, AutomationFormFillerPreview);
  (0, _defineProperty2.default)(this, "attributes", {});
  (0, _defineProperty2.default)(this, "options", {});
  (0, _defineProperty2.default)(this, "isLoaded", function () {
    return !!_this.attributes.id;
  });
  // int64 # Form Filler inspection or preview ID.
  (0, _defineProperty2.default)(this, "getId", function () {
    return _this.attributes.id;
  });
  (0, _defineProperty2.default)(this, "setId", function (value) {
    _this.attributes.id = value;
    exposeAttributes(_this, ['id']);
  });
  // int64 # Workspace ID. `0` means the default workspace.
  (0, _defineProperty2.default)(this, "getWorkspaceId", function () {
    return _this.attributes.workspace_id;
  });
  (0, _defineProperty2.default)(this, "setWorkspaceId", function (value) {
    _this.attributes.workspace_id = value;
    exposeAttributes(_this, ['workspace_id']);
  });
  // string # Operation: inspect or preview.
  (0, _defineProperty2.default)(this, "getMode", function () {
    return _this.attributes.mode;
  });
  (0, _defineProperty2.default)(this, "setMode", function (value) {
    _this.attributes.mode = value;
    exposeAttributes(_this, ['mode']);
  });
  // string # Status: pending, processing, completed, or failed.
  (0, _defineProperty2.default)(this, "getStatus", function () {
    return _this.attributes.status;
  });
  (0, _defineProperty2.default)(this, "setStatus", function (value) {
    _this.attributes.status = value;
    exposeAttributes(_this, ['status']);
  });
  // string # Template format: docx, xlsx, or pdf.
  (0, _defineProperty2.default)(this, "getFormat", function () {
    return _this.attributes.format;
  });
  (0, _defineProperty2.default)(this, "setFormat", function (value) {
    _this.attributes.format = value;
    exposeAttributes(_this, ['format']);
  });
  // array(object) # Placeholders and block tags with their document locations, or named PDF fields with their types, options, and maximum text lengths.
  (0, _defineProperty2.default)(this, "getFields", function () {
    return _this.attributes.fields;
  });
  (0, _defineProperty2.default)(this, "setFields", function (value) {
    _this.attributes.fields = value;
    exposeAttributes(_this, ['fields']);
  });
  // object # Failure type and message.
  (0, _defineProperty2.default)(this, "getError", function () {
    return _this.attributes.error;
  });
  (0, _defineProperty2.default)(this, "setError", function (value) {
    _this.attributes.error = value;
    exposeAttributes(_this, ['error']);
  });
  // string # Signed PDF preview URL valid for ten minutes.
  (0, _defineProperty2.default)(this, "getPreviewUrl", function () {
    return _this.attributes.preview_url;
  });
  (0, _defineProperty2.default)(this, "setPreviewUrl", function (value) {
    _this.attributes.preview_url = value;
    exposeAttributes(_this, ['preview_url']);
  });
  // date-time # Creation time. Records and generated files expire after 24 hours.
  (0, _defineProperty2.default)(this, "getCreatedAt", function () {
    return _this.attributes.created_at;
  });
  // string # DOCX, XLSX, or PDF template file path.
  (0, _defineProperty2.default)(this, "getTemplateFile", function () {
    return _this.attributes.template_file;
  });
  (0, _defineProperty2.default)(this, "setTemplateFile", function (value) {
    _this.attributes.template_file = value;
    exposeAttributes(_this, ['template_file']);
  });
  // string # TransformScript mapping script. Required for PDF templates.
  (0, _defineProperty2.default)(this, "getMappingScript", function () {
    return _this.attributes.mapping_script;
  });
  (0, _defineProperty2.default)(this, "setMappingScript", function (value) {
    _this.attributes.mapping_script = value;
    exposeAttributes(_this, ['mapping_script']);
  });
  // boolean # Flatten filled PDF fields.
  (0, _defineProperty2.default)(this, "getFlattenPdf", function () {
    return _this.attributes.flatten_pdf;
  });
  (0, _defineProperty2.default)(this, "setFlattenPdf", function (value) {
    _this.attributes.flatten_pdf = value;
    exposeAttributes(_this, ['flatten_pdf']);
  });
  // boolean # Automatically size PDF text fields to fit their values.
  (0, _defineProperty2.default)(this, "getShrinkPdfText", function () {
    return _this.attributes.shrink_pdf_text;
  });
  (0, _defineProperty2.default)(this, "setShrinkPdfText", function (value) {
    _this.attributes.shrink_pdf_text = value;
    exposeAttributes(_this, ['shrink_pdf_text']);
  });
  (0, _defineProperty2.default)(this, "save", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee() {
    var newObject;
    return _regenerator.default.wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          if (!_this.attributes.id) {
            _context.next = 1;
            break;
          }
          throw new errors.NotImplementedError('The AutomationFormFillerPreview object doesn\'t support updates.');
        case 1:
          _context.next = 2;
          return AutomationFormFillerPreview.create(_this.attributes, _this.options);
        case 2:
          newObject = _context.sent;
          adoptAttributes(_this, newObject.attributes);
          return _context.abrupt("return", true);
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee);
  })));
  adoptAttributes(this, attributes);
  this.options = _objectSpread({}, options);
});
_AutomationFormFillerPreview = AutomationFormFillerPreview;
// Parameters:
//   id (required) - int64 - Automation Form Filler Preview ID.
(0, _defineProperty2.default)(AutomationFormFillerPreview, "find", /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee2(id) {
    var params,
      options,
      response,
      _args2 = arguments;
    return _regenerator.default.wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          params = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
          options = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : {};
          if ((0, _utils.isObject)(params)) {
            _context2.next = 1;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: params must be of type object, received ".concat((0, _utils.getType)(params)));
        case 1:
          // The request is prepared on a shallow copy, so the caller's params stay as they were.
          params = _objectSpread({}, params);
          params.id = id;
          if (params.id) {
            _context2.next = 2;
            break;
          }
          throw new errors.MissingParameterError('Parameter missing: id');
        case 2:
          if (!(params.id !== undefined && params.id !== null && !(0, _utils.isInt)(params.id))) {
            _context2.next = 3;
            break;
          }
          throw new errors.InvalidParameterError("Bad parameter: id must be of type Int, received ".concat((0, _utils.getType)(params.id)));
        case 3:
          _context2.next = 4;
          return _Api.default.sendRequest("/automation_form_filler_previews/".concat(encodeURIComponent(params.id)), 'GET', params, options);
        case 4:
          response = _context2.sent;
          return _context2.abrupt("return", new _AutomationFormFillerPreview(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
        case 5:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return function (_x) {
    return _ref4.apply(this, arguments);
  };
}());
(0, _defineProperty2.default)(AutomationFormFillerPreview, "get", function (id) {
  var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _AutomationFormFillerPreview.find(id, params, options);
});
// Parameters:
//   mode (required) - string - Operation: inspect or preview.
//   template_file (required) - string - DOCX, XLSX, or PDF template file path.
//   mapping_script - string - TransformScript mapping script. Required for PDF templates.
//   flatten_pdf - boolean - Flatten filled PDF fields.
//   shrink_pdf_text - boolean - Automatically size PDF text fields to fit their values.
(0, _defineProperty2.default)(AutomationFormFillerPreview, "create", /*#__PURE__*/(0, _asyncToGenerator2.default)(/*#__PURE__*/_regenerator.default.mark(function _callee3() {
  var params,
    options,
    response,
    _args3 = arguments;
  return _regenerator.default.wrap(function (_context3) {
    while (1) switch (_context3.prev = _context3.next) {
      case 0:
        params = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : {};
        options = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : {};
        if (params.mode) {
          _context3.next = 1;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: mode');
      case 1:
        if (params.template_file) {
          _context3.next = 2;
          break;
        }
        throw new errors.MissingParameterError('Parameter missing: template_file');
      case 2:
        if (!(params.mode !== undefined && params.mode !== null && !(0, _utils.isString)(params.mode))) {
          _context3.next = 3;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: mode must be of type String, received ".concat((0, _utils.getType)(params.mode)));
      case 3:
        if (!(params.template_file !== undefined && params.template_file !== null && !(0, _utils.isString)(params.template_file))) {
          _context3.next = 4;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: template_file must be of type String, received ".concat((0, _utils.getType)(params.template_file)));
      case 4:
        if (!(params.mapping_script !== undefined && params.mapping_script !== null && !(0, _utils.isString)(params.mapping_script))) {
          _context3.next = 5;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: mapping_script must be of type String, received ".concat((0, _utils.getType)(params.mapping_script)));
      case 5:
        if (!((0, _utils.isArray)(params.flatten_pdf) || (0, _utils.isObject)(params.flatten_pdf))) {
          _context3.next = 6;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: flatten_pdf must be of type Boolean, received ".concat((0, _utils.getType)(params.flatten_pdf)));
      case 6:
        if (!((0, _utils.isArray)(params.shrink_pdf_text) || (0, _utils.isObject)(params.shrink_pdf_text))) {
          _context3.next = 7;
          break;
        }
        throw new errors.InvalidParameterError("Bad parameter: shrink_pdf_text must be of type Boolean, received ".concat((0, _utils.getType)(params.shrink_pdf_text)));
      case 7:
        _context3.next = 8;
        return _Api.default.sendRequest('/automation_form_filler_previews', 'POST', params, options);
      case 8:
        response = _context3.sent;
        return _context3.abrupt("return", new _AutomationFormFillerPreview(response === null || response === void 0 ? void 0 : response.data, retainedOptions(options)));
      case 9:
      case "end":
        return _context3.stop();
    }
  }, _callee3);
})));
var _default = exports.default = AutomationFormFillerPreview;
module.exports = AutomationFormFillerPreview;
module.exports.default = AutomationFormFillerPreview;