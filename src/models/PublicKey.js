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
 * Class PublicKey
 */
class PublicKey {
  attributes = {}

  options = {}

  constructor(attributes = {}, options = {}) {
    adoptAttributes(this, attributes)
    this.options = { ...options }
  }

  isLoaded = () => !!this.attributes.id

  // int64 # Public key ID
  getId = () => this.attributes.id

  setId = value => {
    this.attributes.id = value
    exposeAttributes(this, ['id'])
  }

  // int64 # Workspace ID (0 for default workspace).
  getWorkspaceId = () => this.attributes.workspace_id

  setWorkspaceId = value => {
    this.attributes.workspace_id = value
    exposeAttributes(this, ['workspace_id'])
  }

  // string # Public key title
  getTitle = () => this.attributes.title

  setTitle = value => {
    this.attributes.title = value
    exposeAttributes(this, ['title'])
  }

  // date-time # Public key created at date/time
  getCreatedAt = () => this.attributes.created_at

  // date-time # Public key expiration date/time
  getExpiresAt = () => this.attributes.expires_at

  setExpiresAt = value => {
    this.attributes.expires_at = value
    exposeAttributes(this, ['expires_at'])
  }

  // boolean # Is this public key expired?
  getExpired = () => this.attributes.expired

  setExpired = value => {
    this.attributes.expired = value
    exposeAttributes(this, ['expired'])
  }

  // string # Public key fingerprint (MD5)
  getFingerprint = () => this.attributes.fingerprint

  setFingerprint = value => {
    this.attributes.fingerprint = value
    exposeAttributes(this, ['fingerprint'])
  }

  // string # Public key fingerprint (SHA256)
  getFingerprintSha256 = () => this.attributes.fingerprint_sha256

  setFingerprintSha256 = value => {
    this.attributes.fingerprint_sha256 = value
    exposeAttributes(this, ['fingerprint_sha256'])
  }

  // string # SSH public key type. Not available while a key is being generated or if the key cannot be parsed.
  getKeyType = () => this.attributes.key_type

  setKeyType = value => {
    this.attributes.key_type = value
    exposeAttributes(this, ['key_type'])
  }

  // int64 # SSH public key size in bits. Not available while a key is being generated or if the key cannot be parsed.
  getKeySize = () => this.attributes.key_size

  setKeySize = value => {
    this.attributes.key_size = value
    exposeAttributes(this, ['key_size'])
  }

  // string # Only returned when generating keys. Can be invalid, not_generated, generating, complete
  getStatus = () => this.attributes.status

  setStatus = value => {
    this.attributes.status = value
    exposeAttributes(this, ['status'])
  }

  // date-time # Key's most recent login time via SFTP
  getLastLoginAt = () => this.attributes.last_login_at

  setLastLoginAt = value => {
    this.attributes.last_login_at = value
    exposeAttributes(this, ['last_login_at'])
  }

  // string # Available for 60 minutes after key creation, only to the API key or login session that requested generation.
  getGeneratedPrivateKey = () => this.attributes.generated_private_key

  setGeneratedPrivateKey = value => {
    this.attributes.generated_private_key = value
    exposeAttributes(this, ['generated_private_key'])
  }

  // string # Only returned when generating keys. Public key generated for the user.
  getGeneratedPublicKey = () => this.attributes.generated_public_key

  setGeneratedPublicKey = value => {
    this.attributes.generated_public_key = value
    exposeAttributes(this, ['generated_public_key'])
  }

  // string # Username of the user this public key is associated with
  getUsername = () => this.attributes.username

  setUsername = value => {
    this.attributes.username = value
    exposeAttributes(this, ['username'])
  }

  // int64 # User ID this public key is associated with
  getUserId = () => this.attributes.user_id

  setUserId = value => {
    this.attributes.user_id = value
    exposeAttributes(this, ['user_id'])
  }

  // string # Actual contents of SSH key.
  getPublicKey = () => this.attributes.public_key

  setPublicKey = value => {
    this.attributes.public_key = value
    exposeAttributes(this, ['public_key'])
  }

  // boolean # If true, generate a new SSH key pair. Can not be used with `public_key`
  getGenerateKeypair = () => this.attributes.generate_keypair

  setGenerateKeypair = value => {
    this.attributes.generate_keypair = value
    exposeAttributes(this, ['generate_keypair'])
  }

  // string # Password for the private key. Used for the generation of the key. Will be ignored if `generate_keypair` is false.
  getGeneratePrivateKeyPassword = () => this.attributes.generate_private_key_password

  setGeneratePrivateKeyPassword = value => {
    this.attributes.generate_private_key_password = value
    exposeAttributes(this, ['generate_private_key_password'])
  }

  // string # Type of key to generate.  One of rsa, dsa, ecdsa, ed25519. Used for the generation of the key. Will be ignored if `generate_keypair` is false.
  getGenerateAlgorithm = () => this.attributes.generate_algorithm

  setGenerateAlgorithm = value => {
    this.attributes.generate_algorithm = value
    exposeAttributes(this, ['generate_algorithm'])
  }

  // int64 # Length of key to generate. If algorithm is ecdsa, this is the signature size. Used for the generation of the key. Will be ignored if `generate_keypair` is false.
  getGenerateLength = () => this.attributes.generate_length

  setGenerateLength = value => {
    this.attributes.generate_length = value
    exposeAttributes(this, ['generate_length'])
  }

  // Parameters:
  //   title (required) - string - Internal reference for key.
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

    if (params.title !== undefined && params.title !== null && !isString(params.title)) {
      throw new errors.InvalidParameterError(`Bad parameter: title must be of type String, received ${getType(params.title)}`)
    }

    if (!params.id) {
      if (this.attributes.id) {
        params.id = this.id
      } else {
        throw new errors.MissingParameterError('Parameter missing: id')
      }
    }

    if (!params.title) {
      if (this.attributes.title) {
        params.title = this.title
      } else {
        throw new errors.MissingParameterError('Parameter missing: title')
      }
    }

    const response = await Api.sendRequest(`/public_keys/${encodeURIComponent(params.id)}`, 'PATCH', params, this.options)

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

    await Api.sendRequest(`/public_keys/${encodeURIComponent(params.id)}`, 'DELETE', params, this.options)
  }

  destroy = (params = {}) =>
    this.delete(params)

  save = async () => {
    if (this.attributes.id) {
      await this.update(this.attributes)
      return true
    }

    const newObject = await PublicKey.create(this.attributes, this.options)
    adoptAttributes(this, newObject.attributes)
    return true
  }

  // Parameters:
  //   user_id - int64 - User ID.  Provide a value of `0` to operate the current session's user.
  //   cursor - string - Used for pagination.  When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`.  Send one of those cursor value here to resume an existing list from the next available record.  Note: many of our SDKs have iterator methods that will automatically handle cursor-based pagination.
  //   per_page - int64 - Number of records to show per page.  (Max: 10000, 1,000 or less is recommended).
  //   sort_by - object - If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `user_id`, `title` or `created_at`.
  //   filter - object - If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at` and `workspace_id`. Valid field combinations are `[ workspace_id, created_at ]`.
  //   filter_gt - object - If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`.
  //   filter_gteq - object - If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`.
  //   filter_lt - object - If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`.
  //   filter_lteq - object - If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`.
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

    const response = await Api.sendRequest('/public_keys', 'GET', params, options)

    return response?.data?.map(obj => new PublicKey(obj, retainedOptions(options))) || []
  }

  static all = (params = {}, options = {}) =>
    PublicKey.list(params, options)

  // The items list() lists, one at a time: an async iterator that requests each page
  // through list() only once the items before it have been taken (see Api._iterate).
  static listIterator = (params = {}, options = {}) =>
    Api._iterate(params, options, (pageParams, pageOptions) =>
      PublicKey.list(pageParams, pageOptions))

  // Parameters:
  //   id (required) - int64 - Public Key ID.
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

    const response = await Api.sendRequest(`/public_keys/${encodeURIComponent(params.id)}`, 'GET', params, options)

    return new PublicKey(response?.data, retainedOptions(options))
  }

  static get = (id, params = {}, options = {}) =>
    PublicKey.find(id, params, options)

  // Parameters:
  //   user_id - int64 - User ID.  Provide a value of `0` to operate the current session's user.
  //   title (required) - string - Internal reference for key.
  //   public_key - string - Actual contents of SSH key.
  //   generate_keypair - boolean - If true, generate a new SSH key pair. Can not be used with `public_key`
  //   generate_private_key_password - string - Password for the private key. Used for the generation of the key. Will be ignored if `generate_keypair` is false.
  //   generate_algorithm - string - Type of key to generate.  One of rsa, dsa, ecdsa, ed25519. Used for the generation of the key. Will be ignored if `generate_keypair` is false.
  //   generate_length - int64 - Length of key to generate. If algorithm is ecdsa, this is the signature size. Used for the generation of the key. Will be ignored if `generate_keypair` is false.
  static create = async (params = {}, options = {}) => {
    if (!params.title) {
      throw new errors.MissingParameterError('Parameter missing: title')
    }

    if (params.user_id !== undefined && params.user_id !== null && !isInt(params.user_id)) {
      throw new errors.InvalidParameterError(`Bad parameter: user_id must be of type Int, received ${getType(params.user_id)}`)
    }

    if (params.title !== undefined && params.title !== null && !isString(params.title)) {
      throw new errors.InvalidParameterError(`Bad parameter: title must be of type String, received ${getType(params.title)}`)
    }

    if (params.public_key !== undefined && params.public_key !== null && !isString(params.public_key)) {
      throw new errors.InvalidParameterError(`Bad parameter: public_key must be of type String, received ${getType(params.public_key)}`)
    }

    if (isArray(params.generate_keypair) || isObject(params.generate_keypair)) {
      throw new errors.InvalidParameterError(`Bad parameter: generate_keypair must be of type Boolean, received ${getType(params.generate_keypair)}`)
    }

    if (params.generate_private_key_password !== undefined && params.generate_private_key_password !== null && !isString(params.generate_private_key_password)) {
      throw new errors.InvalidParameterError(`Bad parameter: generate_private_key_password must be of type String, received ${getType(params.generate_private_key_password)}`)
    }

    if (params.generate_algorithm !== undefined && params.generate_algorithm !== null && !isString(params.generate_algorithm)) {
      throw new errors.InvalidParameterError(`Bad parameter: generate_algorithm must be of type String, received ${getType(params.generate_algorithm)}`)
    }

    if (params.generate_length !== undefined && params.generate_length !== null && !isInt(params.generate_length)) {
      throw new errors.InvalidParameterError(`Bad parameter: generate_length must be of type Int, received ${getType(params.generate_length)}`)
    }

    const response = await Api.sendRequest('/public_keys', 'POST', params, options)

    return new PublicKey(response?.data, retainedOptions(options))
  }
}

export default PublicKey

module.exports = PublicKey
module.exports.default = PublicKey
