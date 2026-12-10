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
 * Class CustomDomain
 */
class CustomDomain {
  attributes = {}

  options = {}

  constructor(attributes = {}, options = {}) {
    adoptAttributes(this, attributes)
    this.options = { ...options }
  }

  isLoaded = () => !!this.attributes.id

  // int64 # Custom Domain ID.
  getId = () => this.attributes.id

  setId = value => {
    this.attributes.id = value
    exposeAttributes(this, ['id'])
  }

  // int64 # Workspace ID (0 for the default workspace).
  getWorkspaceId = () => this.attributes.workspace_id

  setWorkspaceId = value => {
    this.attributes.workspace_id = value
    exposeAttributes(this, ['workspace_id'])
  }

  // boolean # Allow all workspaces to use this default-workspace Custom Domain.
  getAvailableToAllWorkspaces = () => this.attributes.available_to_all_workspaces

  setAvailableToAllWorkspaces = value => {
    this.attributes.available_to_all_workspaces = value
    exposeAttributes(this, ['available_to_all_workspaces'])
  }

  // array(string) # Eligible public IP addresses for Remote Server outbound connections. Empty when this Custom Domain is not eligible for outbound selection.
  getOutboundIpAddresses = () => this.attributes.outbound_ip_addresses

  setOutboundIpAddresses = value => {
    this.attributes.outbound_ip_addresses = value
    exposeAttributes(this, ['outbound_ip_addresses'])
  }

  // string # Customer-owned domain name.
  getDomain = () => this.attributes.domain

  setDomain = value => {
    this.attributes.domain = value
    exposeAttributes(this, ['domain'])
  }

  // string # Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to `unassigned` automatically when a bound `public_hosting` folder behavior is deleted, and can be set manually via the API for any reason.
  getDestination = () => this.attributes.destination

  setDestination = value => {
    this.attributes.destination = value
    exposeAttributes(this, ['destination'])
  }

  // array(string) # Exact HTTP or HTTPS origins allowed to make cross-origin S3 requests on this custom domain. Requires destination s3_endpoint. Include nondefault ports when needed. Wildcards and null origins are not supported. An unset or empty list disables CORS.
  getS3CorsAllowedOrigins = () => this.attributes.s3_cors_allowed_origins

  setS3CorsAllowedOrigins = value => {
    this.attributes.s3_cors_allowed_origins = value
    exposeAttributes(this, ['s3_cors_allowed_origins'])
  }

  // string # Current DNS verification status.
  getDnsStatus = () => this.attributes.dns_status

  setDnsStatus = value => {
    this.attributes.dns_status = value
    exposeAttributes(this, ['dns_status'])
  }

  // int64 # Current SSL certificate ID.
  getSslCertificateId = () => this.attributes.ssl_certificate_id

  setSslCertificateId = value => {
    this.attributes.ssl_certificate_id = value
    exposeAttributes(this, ['ssl_certificate_id'])
  }

  // boolean # Is this domain's SSL certificate automatically managed and renewed by Files.com?
  getBrickManaged = () => this.attributes.brick_managed

  setBrickManaged = value => {
    this.attributes.brick_managed = value
    exposeAttributes(this, ['brick_managed'])
  }

  // int64 # Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior.  Preserved as historical context when `destination` becomes `unassigned`.
  getFolderBehaviorId = () => this.attributes.folder_behavior_id

  setFolderBehaviorId = value => {
    this.attributes.folder_behavior_id = value
    exposeAttributes(this, ['folder_behavior_id'])
  }

  // array(string) # Dedicated public IP addresses allocated to this Custom Domain.
  getIpAddresses = () => this.attributes.ip_addresses

  setIpAddresses = value => {
    this.attributes.ip_addresses = value
    exposeAttributes(this, ['ip_addresses'])
  }

  // date-time # When this Custom Domain was created.
  getCreatedAt = () => this.attributes.created_at

  // date-time # When this Custom Domain was last updated.
  getUpdatedAt = () => this.attributes.updated_at

  // Parameters:
  //   available_to_all_workspaces - boolean - Allow all workspaces to use this default-workspace Custom Domain.
  //   workspace_id - int64 - Workspace ID (0 for the default workspace).
  //   destination - string - Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to `unassigned` automatically when a bound `public_hosting` folder behavior is deleted, and can be set manually via the API for any reason.
  //   s3_cors_allowed_origins - array(string) - Exact HTTP or HTTPS origins allowed to make cross-origin S3 requests on this custom domain. Requires destination s3_endpoint. Include nondefault ports when needed. Wildcards and null origins are not supported. An unset or empty list disables CORS.
  //   folder_behavior_id - int64 - Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior.  Preserved as historical context when `destination` becomes `unassigned`.
  //   ssl_certificate_id - int64 - Current SSL certificate ID.
  //   domain - string - Customer-owned domain name.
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

    if (isArray(params.available_to_all_workspaces) || isObject(params.available_to_all_workspaces)) {
      throw new errors.InvalidParameterError(`Bad parameter: available_to_all_workspaces must be of type Boolean, received ${getType(params.available_to_all_workspaces)}`)
    }

    if (params.workspace_id !== undefined && params.workspace_id !== null && !isInt(params.workspace_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: workspace_id must be of type Int, received ${getType(params.workspace_id)}`)
    }

    if (params.destination !== undefined && params.destination !== null && !isString(params.destination)) {
      throw new errors.InvalidParameterError(`Bad parameter: destination must be of type String, received ${getType(params.destination)}`)
    }

    if (params.s3_cors_allowed_origins !== undefined && params.s3_cors_allowed_origins !== null && !isArray(params.s3_cors_allowed_origins)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_cors_allowed_origins must be of type Array, received ${getType(params.s3_cors_allowed_origins)}`)
    }

    if (params.folder_behavior_id !== undefined && params.folder_behavior_id !== null && !isInt(params.folder_behavior_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: folder_behavior_id must be of type Int, received ${getType(params.folder_behavior_id)}`)
    }

    if (params.ssl_certificate_id !== undefined && params.ssl_certificate_id !== null && !isInt(params.ssl_certificate_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: ssl_certificate_id must be of type Int, received ${getType(params.ssl_certificate_id)}`)
    }

    if (params.domain !== undefined && params.domain !== null && !isString(params.domain)) {
      throw new errors.InvalidParameterError(`Bad parameter: domain must be of type String, received ${getType(params.domain)}`)
    }

    if (!params.id) {
      if (this.attributes.id) {
        params.id = this.id
      } else {
        throw new errors.MissingParameterError('Parameter missing: id')
      }
    }

    const response = await Api.sendRequest(`/custom_domains/${encodeURIComponent(params.id)}`, 'PATCH', params, this.options)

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

    await Api.sendRequest(`/custom_domains/${encodeURIComponent(params.id)}`, 'DELETE', params, this.options)
  }

  destroy = (params = {}) =>
    this.delete(params)

  save = async () => {
    if (this.attributes.id) {
      await this.update(this.attributes)
      return true
    }

    const newObject = await CustomDomain.create(this.attributes, this.options)
    adoptAttributes(this, newObject.attributes)
    return true
  }

  // Parameters:
  //   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
  //   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
  //   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `id` or `available_to_all_workspaces`.
  //   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`.
  static list = async (params = {}, options = {}) => {
    if (params.cursor !== undefined && params.cursor !== null && !isString(params.cursor)) {
      throw new errors.InvalidParameterError(`Bad parameter: cursor must be of type String, received ${getType(params.cursor)}`)
    }

    if (params.per_page !== undefined && params.per_page !== null && !isInt(params.per_page)) {
      throw new errors.InvalidParameterError(`Bad parameter: per_page must be of type Int, received ${getType(params.per_page)}`)
    }

    const response = await Api.sendRequest('/custom_domains', 'GET', params, options)

    return response?.data?.map(obj => new CustomDomain(obj, retainedOptions(options))) || []
  }

  static all = (params = {}, options = {}) =>
    CustomDomain.list(params, options)

  // The items list() lists, one at a time: an async iterator that requests each page
  // through list() only once the items before it have been taken (see Api._iterate).
  static listIterator = (params = {}, options = {}) =>
    Api._iterate(params, options, (pageParams, pageOptions) =>
      CustomDomain.list(pageParams, pageOptions))

  // Parameters:
  //   id (required) - int64 - Custom Domain ID.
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

    const response = await Api.sendRequest(`/custom_domains/${encodeURIComponent(params.id)}`, 'GET', params, options)

    return new CustomDomain(response?.data, retainedOptions(options))
  }

  static get = (id, params = {}, options = {}) =>
    CustomDomain.find(id, params, options)

  // Parameters:
  //   available_to_all_workspaces - boolean - Allow all workspaces to use this default-workspace Custom Domain.
  //   workspace_id - int64 - Workspace ID (0 for the default workspace).
  //   destination - string - Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to `unassigned` automatically when a bound `public_hosting` folder behavior is deleted, and can be set manually via the API for any reason.
  //   s3_cors_allowed_origins - array(string) - Exact HTTP or HTTPS origins allowed to make cross-origin S3 requests on this custom domain. Requires destination s3_endpoint. Include nondefault ports when needed. Wildcards and null origins are not supported. An unset or empty list disables CORS.
  //   folder_behavior_id - int64 - Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior.  Preserved as historical context when `destination` becomes `unassigned`.
  //   ssl_certificate_id - int64 - Current SSL certificate ID.
  //   domain (required) - string - Customer-owned domain name.
  static create = async (params = {}, options = {}) => {
    if (!params.domain) {
      throw new errors.MissingParameterError('Parameter missing: domain')
    }

    if (isArray(params.available_to_all_workspaces) || isObject(params.available_to_all_workspaces)) {
      throw new errors.InvalidParameterError(`Bad parameter: available_to_all_workspaces must be of type Boolean, received ${getType(params.available_to_all_workspaces)}`)
    }

    if (params.workspace_id !== undefined && params.workspace_id !== null && !isInt(params.workspace_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: workspace_id must be of type Int, received ${getType(params.workspace_id)}`)
    }

    if (params.destination !== undefined && params.destination !== null && !isString(params.destination)) {
      throw new errors.InvalidParameterError(`Bad parameter: destination must be of type String, received ${getType(params.destination)}`)
    }

    if (params.s3_cors_allowed_origins !== undefined && params.s3_cors_allowed_origins !== null && !isArray(params.s3_cors_allowed_origins)) {
      throw new errors.InvalidParameterError(`Bad parameter: s3_cors_allowed_origins must be of type Array, received ${getType(params.s3_cors_allowed_origins)}`)
    }

    if (params.folder_behavior_id !== undefined && params.folder_behavior_id !== null && !isInt(params.folder_behavior_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: folder_behavior_id must be of type Int, received ${getType(params.folder_behavior_id)}`)
    }

    if (params.ssl_certificate_id !== undefined && params.ssl_certificate_id !== null && !isInt(params.ssl_certificate_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: ssl_certificate_id must be of type Int, received ${getType(params.ssl_certificate_id)}`)
    }

    if (params.domain !== undefined && params.domain !== null && !isString(params.domain)) {
      throw new errors.InvalidParameterError(`Bad parameter: domain must be of type String, received ${getType(params.domain)}`)
    }

    const response = await Api.sendRequest('/custom_domains', 'POST', params, options)

    return new CustomDomain(response?.data, retainedOptions(options))
  }

  // Parameters:
  //   id (required) - int64 - Custom Domain ID.
  //   count (required) - int64 - Number of dedicated IP addresses to allocate.
  static createAllocateIp = async (id, params = {}, options = {}) => {
    if (!isObject(params)) {
      throw new errors.InvalidParameterError(`Bad parameter: params must be of type object, received ${getType(params)}`)
    }

    // The request is prepared on a shallow copy, so the caller's params stay as they were.
    params = { ...params }
    params.id = id

    if (!params.id) {
      throw new errors.MissingParameterError('Parameter missing: id')
    }

    if (!params.count) {
      throw new errors.MissingParameterError('Parameter missing: count')
    }

    if (params.id !== undefined && params.id !== null && !isInt(params.id)) {
      throw new errors.InvalidParameterError(`Bad parameter: id must be of type Int, received ${getType(params.id)}`)
    }

    if (params.count !== undefined && params.count !== null && !isInt(params.count)) {
      throw new errors.InvalidParameterError(`Bad parameter: count must be of type Int, received ${getType(params.count)}`)
    }

    const response = await Api.sendRequest(`/custom_domains/${encodeURIComponent(params.id)}/allocate_ips`, 'POST', params, options)

    return new CustomDomain(response?.data, retainedOptions(options))
  }
}

export default CustomDomain

module.exports = CustomDomain
module.exports.default = CustomDomain
