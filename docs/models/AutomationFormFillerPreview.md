# AutomationFormFillerPreview

## Example AutomationFormFillerPreview Object

```
{
  "id": 1,
  "workspace_id": 1,
  "mode": "example",
  "status": "example",
  "format": "example",
  "fields": [
    "example"
  ],
  "error": {
    "key": "example value"
  },
  "preview_url": "example",
  "created_at": "2000-01-01T01:00:00Z"
}
```

* `id` (int64): Form Filler inspection or preview ID.
* `workspace_id` (int64): Workspace ID. `0` means the default workspace.
* `mode` (string): Operation: inspect or preview.
* `status` (string): Status: pending, processing, completed, or failed.
* `format` (string): Template format: docx, xlsx, or pdf.
* `fields` (array(object)): Placeholders and block tags with their document locations, or named PDF fields with their types, options, and maximum text lengths.
* `error` (object): Failure type and message.
* `preview_url` (string): Signed PDF preview URL valid for ten minutes.
* `created_at` (date-time): Creation time. Records and generated files expire after 24 hours.
* `template_file` (string): DOCX, XLSX, or PDF template file path.
* `mapping_script` (string): TransformScript mapping script. Required for PDF templates.
* `flatten_pdf` (boolean): Flatten filled PDF fields.
* `shrink_pdf_text` (boolean): Automatically size PDF text fields to fit their values.

---

## Show Automation Form Filler Preview

```
await AutomationFormFillerPreview.find(id)
```


### Parameters

* `id` (int64): Required - Automation Form Filler Preview ID.

---

## Create Automation Form Filler Preview

```
await AutomationFormFillerPreview.create({
  'mode': "inspect",
  'template_file': "template_file",
  'flatten_pdf': false,
  'shrink_pdf_text': false,
})
```


### Parameters

* `mode` (string): Required - Operation: inspect or preview.
* `template_file` (string): Required - DOCX, XLSX, or PDF template file path.
* `mapping_script` (string): TransformScript mapping script. Required for PDF templates.
* `flatten_pdf` (boolean): Flatten filled PDF fields.
* `shrink_pdf_text` (boolean): Automatically size PDF text fields to fit their values.
