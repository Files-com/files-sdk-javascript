import Files = require('../Files')

declare class AutomationFormFillerPreview {
  /**
   * Creates a model whose state is the attributes given, such as those the API returns. Attributes not given are left
   * undefined.
   */
  constructor(attributes?: AutomationFormFillerPreview.Attributes, options?: Files.RequestOptions)

  /**
   * The model's state: the attributes given to the constructor, as setters, updates and `save()` change them. Fields
   * the API returns that this SDK does not know yet are here too, typed `unknown`. Each attribute in the state can
   * also be read, though not assigned, as a property of its name, unless the model uses that name for a method.
   */
  attributes: AutomationFormFillerPreview.Attributes & Files.UnknownFields

  /** The options this object's methods make their requests with: a copy of those it was created with. */
  options: Files.RequestOptions

  /** Whether this object has its `id`. */
  isLoaded(): boolean

  /** Form Filler inspection or preview ID. */
  readonly id?: number | null

  /** Workspace ID. `0` means the default workspace. */
  readonly workspace_id?: number | null

  /** Operation: inspect or preview. */
  readonly mode?: 'inspect' | 'preview' | Files.OtherString | null

  /** Status: pending, processing, completed, or failed. */
  readonly status?: 'pending' | 'processing' | 'completed' | 'failed' | Files.OtherString | null

  /** Template format: docx, xlsx, or pdf. */
  readonly format?: string | null

  /**
   * Placeholders and block tags with their document locations, or named PDF fields with their types, options, and
   * maximum text lengths.
   */
  readonly fields?: Files.JsonObject[] | null

  /** Failure type and message. */
  readonly error?: Files.JsonObject | null

  /** Signed PDF preview URL valid for ten minutes. */
  readonly preview_url?: string | null

  /** Creation time. Records and generated files expire after 24 hours. */
  readonly created_at?: Files.DateTimeString | null

  /** DOCX, XLSX, or PDF template file path. */
  readonly template_file?: string

  /** TransformScript mapping script. Required for PDF templates. */
  readonly mapping_script?: string

  /** Flatten filled PDF fields. */
  readonly flatten_pdf?: boolean

  /** Automatically size PDF text fields to fit their values. */
  readonly shrink_pdf_text?: boolean

  /** Form Filler inspection or preview ID. */
  getId(): number | null | undefined

  /** Workspace ID. `0` means the default workspace. */
  getWorkspaceId(): number | null | undefined

  /** Operation: inspect or preview. */
  getMode(): 'inspect' | 'preview' | Files.OtherString | null | undefined

  /** Status: pending, processing, completed, or failed. */
  getStatus(): 'pending' | 'processing' | 'completed' | 'failed' | Files.OtherString | null | undefined

  /** Template format: docx, xlsx, or pdf. */
  getFormat(): string | null | undefined

  /**
   * Placeholders and block tags with their document locations, or named PDF fields with their types, options, and
   * maximum text lengths.
   */
  getFields(): Files.JsonObject[] | null | undefined

  /** Failure type and message. */
  getError(): Files.JsonObject | null | undefined

  /** Signed PDF preview URL valid for ten minutes. */
  getPreviewUrl(): string | null | undefined

  /** Creation time. Records and generated files expire after 24 hours. */
  getCreatedAt(): Files.DateTimeString | null | undefined

  /** DOCX, XLSX, or PDF template file path. */
  getTemplateFile(): string | undefined

  /** TransformScript mapping script. Required for PDF templates. */
  getMappingScript(): string | undefined

  /** Flatten filled PDF fields. */
  getFlattenPdf(): boolean | undefined

  /** Automatically size PDF text fields to fit their values. */
  getShrinkPdfText(): boolean | undefined

  /** Form Filler inspection or preview ID. */
  setId(value: number): void

  /** Workspace ID. `0` means the default workspace. */
  setWorkspaceId(value: number): void

  /** Operation: inspect or preview. */
  setMode(value: 'inspect' | 'preview'): void

  /** Status: pending, processing, completed, or failed. */
  setStatus(value: 'pending' | 'processing' | 'completed' | 'failed' | Files.OtherString): void

  /** Template format: docx, xlsx, or pdf. */
  setFormat(value: string): void

  /**
   * Placeholders and block tags with their document locations, or named PDF fields with their types, options, and
   * maximum text lengths.
   */
  setFields(value: Files.JsonObject[]): void

  /** Failure type and message. */
  setError(value: Files.JsonObject): void

  /** Signed PDF preview URL valid for ten minutes. */
  setPreviewUrl(value: string): void

  /** DOCX, XLSX, or PDF template file path. */
  setTemplateFile(value: string): void

  /** TransformScript mapping script. Required for PDF templates. */
  setMappingScript(value: string): void

  /** Flatten filled PDF fields. */
  setFlattenPdf(value: boolean): void

  /** Automatically size PDF text fields to fit their values. */
  setShrinkPdfText(value: boolean): void

  /**
   * Creates this object from its attributes. Its attributes then become those the API returns. Rejects with a
   * `NotImplementedError` if it already has an `id`, since it cannot be updated.
   */
  save(): Promise<true>

  /**
   * Show Automation Form Filler Preview
   * @param id - Automation Form Filler Preview ID.
   */
  static find(id: number, params?: Files.NoParams, options?: Files.RequestOptions): Promise<AutomationFormFillerPreview>

  /** Alias of `find()`. */
  static get(id: number, params?: Files.NoParams, options?: Files.RequestOptions): Promise<AutomationFormFillerPreview>

  /** Create Automation Form Filler Preview */
  static create(params: AutomationFormFillerPreview.CreateParams, options?: Files.RequestOptions): Promise<AutomationFormFillerPreview>

  static default: typeof AutomationFormFillerPreview
}

declare namespace AutomationFormFillerPreview {
  /** The fields of `AutomationFormFillerPreview` objects. Any of them can be missing, and those the API returns can be null. */
  interface Attributes {
    /** Form Filler inspection or preview ID. */
    id?: number | null

    /** Workspace ID. `0` means the default workspace. */
    workspace_id?: number | null

    /** Operation: inspect or preview. */
    mode?: 'inspect' | 'preview' | Files.OtherString | null

    /** Status: pending, processing, completed, or failed. */
    status?: 'pending' | 'processing' | 'completed' | 'failed' | Files.OtherString | null

    /** Template format: docx, xlsx, or pdf. */
    format?: string | null

    /**
     * Placeholders and block tags with their document locations, or named PDF fields with their types, options, and
     * maximum text lengths.
     */
    fields?: Files.JsonObject[] | null

    /** Failure type and message. */
    error?: Files.JsonObject | null

    /** Signed PDF preview URL valid for ten minutes. */
    preview_url?: string | null

    /** Creation time. Records and generated files expire after 24 hours. */
    created_at?: Files.DateTimeString | null

    /** DOCX, XLSX, or PDF template file path. */
    template_file?: string

    /** TransformScript mapping script. Required for PDF templates. */
    mapping_script?: string

    /** Flatten filled PDF fields. */
    flatten_pdf?: boolean

    /** Automatically size PDF text fields to fit their values. */
    shrink_pdf_text?: boolean
  }

  interface CreateParams {
    /** Operation: inspect or preview. */
    mode: 'inspect' | 'preview'

    /** DOCX, XLSX, or PDF template file path. */
    template_file: string

    /** TransformScript mapping script. Required for PDF templates. */
    mapping_script?: string

    /** Flatten filled PDF fields. */
    flatten_pdf?: boolean

    /** Automatically size PDF text fields to fit their values. */
    shrink_pdf_text?: boolean
  }
}

export = AutomationFormFillerPreview
