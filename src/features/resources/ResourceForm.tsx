import { useState, type FormEvent } from 'react'
import { ImageUpload } from '../../components/ui/ImageUpload'
import { PdfUpload } from '../../components/ui/PdfUpload'
import { SvgUpload } from '../../components/ui/SvgUpload'
import { removeByUrl, uploadImage, uploadPdf, uploadSvg } from '../../lib/storage'
import { ToolPicker } from './ToolPicker'
import { isFileField, type Resource, type Row, type Tool } from './types'

interface Props {
  resource: Resource
  row: Row
  tools: Tool[]
  error: string
  onCancel: () => void
  onSubmit: (values: Row, toolIds: number[]) => void
}

export function ResourceForm({ resource, row, tools, error, onCancel, onSubmit }: Props) {
  const fileFields = resource.fields.filter((f) => isFileField(f.type))
  const [files, setFiles] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(fileFields.map((f) => [f.key, (row[f.key] as string | null) ?? null])),
  )
  const [toolIds, setToolIds] = useState<number[]>(
    resource.pivot ? (row[resource.pivot.table] as { tool_id: number }[] | undefined)?.map((p) => p.tool_id) ?? [] : [],
  )

  const cleanupTemp = async (key: string, current: string | null, bucket?: string) => {
    const saved = (row[key] as string | null) ?? null
    if (bucket && current && current !== saved) await removeByUrl(bucket, current)
  }

  const cancel = () => {
    for (const f of fileFields) void cleanupTemp(f.key, files[f.key], f.bucket)
    onCancel()
  }

  const setFile = async (key: string, url: string | null, bucket?: string) => {
    const prev = files[key]
    setFiles((curr) => ({ ...curr, [key]: url }))
    await cleanupTemp(key, prev, bucket)
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const values: Row = {}
    for (const f of resource.fields) {
      if (isFileField(f.type)) {
        values[f.key] = files[f.key] ?? null
      } else {
        const v = String(fd.get(f.key) ?? '').trim()
        values[f.key] = v === '' && !f.required ? null : v
      }
    }
    values.visible = fd.get('visible') === 'on'
    onSubmit(values, toolIds)
  }

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && cancel()}>
      <form className="card form" onSubmit={submit}>
        <h2>{row.id ? 'Editar' : 'Nuevo'} {resource.singular}</h2>
        {error && <div className="alert">{error}</div>}
        {resource.fields.map((f) =>
          f.type === 'image' ? (
            <ImageUpload
              key={f.key}
              label={f.label}
              value={files[f.key] ?? null}
              onUpload={async (file) => setFile(f.key, await uploadImage(f.bucket!, file), f.bucket)}
              onClear={() => void setFile(f.key, null, f.bucket)}
            />
          ) : f.type === 'pdf' ? (
            <PdfUpload
              key={f.key}
              label={f.label}
              value={files[f.key] ?? null}
              onUpload={async (file) => setFile(f.key, await uploadPdf(f.bucket!, file), f.bucket)}
              onClear={() => void setFile(f.key, null, f.bucket)}
            />
          ) : f.type === 'svg' ? (
            <SvgUpload
              key={f.key}
              label={f.label}
              value={files[f.key] ?? null}
              onUpload={async (file) => setFile(f.key, await uploadSvg(f.bucket!, file), f.bucket)}
              onClear={() => void setFile(f.key, null, f.bucket)}
            />
          ) : (
            <label key={f.key}>{f.label}
              {f.type === 'textarea' ? (
                <textarea name={f.key} rows={5} required={f.required} defaultValue={row[f.key] ?? ''} />
              ) : f.type === 'select' ? (
                <select
                  name={f.key}
                  required={f.required}
                  defaultValue={
                    f.options?.find((o) => o.toLowerCase() === String(row[f.key] ?? '').toLowerCase()) ??
                    (row[f.key] ?? '')
                  }
                >
                  <option value="">Seleccionar…</option>
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input name={f.key} type={f.type} required={f.required} defaultValue={row[f.key] ?? ''} />
              )}
            </label>
          ),
        )}
        {resource.pivot && <ToolPicker tools={tools} selected={toolIds} onChange={setToolIds} />}
        <label className="check">
          <input type="checkbox" name="visible" defaultChecked={!!row.visible} /> Visible en el portfolio
        </label>
        <div className="row end">
          <button type="button" className="btn" onClick={cancel}>Cancelar</button>
          <button className="btn primary">Guardar</button>
        </div>
      </form>
    </div>
  )
}
