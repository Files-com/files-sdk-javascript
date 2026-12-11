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
 * Class AutomationFormFillerPreview
 */
class AutomationFormFillerPreview {
  attributes = {}

  options = {}

  constructor(attributes = {}, options = {}) {
    adoptAttributes(this, attributes)
    this.options = { ...options }
  }

  isLoaded = () => !!this.attributes.id

  // int64 # Form Filler inspection or preview ID.
  getId = () => this.attributes.id

  setId = value => {
    this.attributes.id = value
    exposeAttributes(this, ['id'])
  }

  // int64 # Workspace ID. `0` means the default workspace.
  getWorkspaceId = () => this.attributes.workspace_id

  setWorkspaceId = value => {
    this.attributes.workspace_id = value
    exposeAttributes(this, ['workspace_id'])
  }

  // string # Operation: inspect or preview.
  getMode = () => this.attributes.mode

  setMode = value => {
    this.attributes.mode = value
    exposeAttributes(this, ['mode'])
  }

  // string # Status: pending, processing, completed, or failed.
  getStatus = () => this.attributes.status

  setStatus = value => {
    this.attributes.status = value
    exposeAttributes(this, ['status'])
  }

  // string # Template format: docx, xlsx, or pdf.
  getFormat = () => this.attributes.format

  setFormat = value => {
    this.attributes.format = value
    exposeAttributes(this, ['format'])
  }

  // array(object) # Placeholders and block tags with their document locations, or named PDF fields with their types, options, and maximum text lengths.
  getFields = () => this.attributes.fields

  setFields = value => {
    this.attributes.fields = value
    exposeAttributes(this, ['fields'])
  }

  // object # Failure type and message.
  getError = () => this.attributes.error

  setError = value => {
    this.attributes.error = value
    exposeAttributes(this, ['error'])
  }

  // string # Signed PDF preview URL valid for ten minutes.
  getPreviewUrl = () => this.attributes.preview_url

  setPreviewUrl = value => {
    this.attributes.preview_url = value
    exposeAttributes(this, ['preview_url'])
  }

  // date-time # Creation time. Records and generated files expire after 24 hours.
  getCreatedAt = () => this.attributes.created_at

  // string # DOCX, XLSX, or PDF template file path.
  getTemplateFile = () => this.attributes.template_file

  setTemplateFile = value => {
    this.attributes.template_file = value
    exposeAttributes(this, ['template_file'])
  }

  // string # TransformScript mapping script. Required for PDF templates.
  getMappingScript = () => this.attributes.mapping_script

  setMappingScript = value => {
    this.attributes.mapping_script = value
    exposeAttributes(this, ['mapping_script'])
  }

  // boolean # Flatten filled PDF fields.
  getFlattenPdf = () => this.attributes.flatten_pdf

  setFlattenPdf = value => {
    this.attributes.flatten_pdf = value
    exposeAttributes(this, ['flatten_pdf'])
  }

  // boolean # Automatically size PDF text fields to fit their values.
  getShrinkPdfText = () => this.attributes.shrink_pdf_text

  setShrinkPdfText = value => {
    this.attributes.shrink_pdf_text = value
    exposeAttributes(this, ['shrink_pdf_text'])
  }

  save = async () => {
    if (this.attributes.id) {
      throw new errors.NotImplementedError('The AutomationFormFillerPreview object doesn\'t support updates.')
    } else {
      const newObject = await AutomationFormFillerPreview.create(this.attributes, this.options)
      adoptAttributes(this, newObject.attributes)
      return true
    }
  }

  // Parameters:
  //   id (required) - int64 - Automation Form Filler Preview ID.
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

    const response = await Api.sendRequest(`/automation_form_filler_previews/${encodeURIComponent(params.id)}`, 'GET', params, options)

    return new AutomationFormFillerPreview(response?.data, retainedOptions(options))
  }

  static get = (id, params = {}, options = {}) =>
    AutomationFormFillerPreview.find(id, params, options)

  // Parameters:
  //   mode (required) - string - Operation: inspect or preview.
  //   template_file (required) - string - DOCX, XLSX, or PDF template file path.
  //   mapping_script - string - TransformScript mapping script. Required for PDF templates.
  //   flatten_pdf - boolean - Flatten filled PDF fields.
  //   shrink_pdf_text - boolean - Automatically size PDF text fields to fit their values.
  static create = async (params = {}, options = {}) => {
    if (!params.mode) {
      throw new errors.MissingParameterError('Parameter missing: mode')
    }

    if (!params.template_file) {
      throw new errors.MissingParameterError('Parameter missing: template_file')
    }

    if (params.mode !== undefined && params.mode !== null && !isString(params.mode)) {
      throw new errors.InvalidParameterError(`Bad parameter: mode must be of type String, received ${getType(params.mode)}`)
    }

    if (params.template_file !== undefined && params.template_file !== null && !isString(params.template_file)) {
      throw new errors.InvalidParameterError(`Bad parameter: template_file must be of type String, received ${getType(params.template_file)}`)
    }

    if (params.mapping_script !== undefined && params.mapping_script !== null && !isString(params.mapping_script)) {
      throw new errors.InvalidParameterError(`Bad parameter: mapping_script must be of type String, received ${getType(params.mapping_script)}`)
    }

    if (isArray(params.flatten_pdf) || isObject(params.flatten_pdf)) {
      throw new errors.InvalidParameterError(`Bad parameter: flatten_pdf must be of type Boolean, received ${getType(params.flatten_pdf)}`)
    }

    if (isArray(params.shrink_pdf_text) || isObject(params.shrink_pdf_text)) {
      throw new errors.InvalidParameterError(`Bad parameter: shrink_pdf_text must be of type Boolean, received ${getType(params.shrink_pdf_text)}`)
    }

    const response = await Api.sendRequest('/automation_form_filler_previews', 'POST', params, options)

    return new AutomationFormFillerPreview(response?.data, retainedOptions(options))
  }
}

export default AutomationFormFillerPreview

module.exports = AutomationFormFillerPreview
module.exports.default = AutomationFormFillerPreview
