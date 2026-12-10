import { useState, type FormEvent } from 'react'
import { ToolPicker } from './ToolPicker'
import type { Resource, Row, Tool } from './types'

interface Props {
  resource: Resource
  row: Row
  tools: Tool[]
  error: string
  onCancel: () => void
  onSubmit: (values: Row, toolIds: number[]) => void
}

export function ResourceForm({ resource, row, tools, error, onCancel, onSubmit }: Props) {
  const [toolIds, setToolIds] = useState<number[]>(
    resource.pivot ? (row[resource.pivot.table] as { tool_id: number }[] | undefined)?.map((p) => p.tool_id) ?? [] : [],
  )

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const values: Row = {}
    for (const f of resource.fields) {
      const v = String(fd.get(f.key) ?? '').trim()
      values[f.key] = v === '' && !f.required ? null : v
    }
    values.visible = fd.get('visible') === 'on'
    onSubmit(values, toolIds)
  }

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <form className="card form" onSubmit={submit}>
        <h2>{row.id ? 'Editar' : 'Nuevo'} {resource.singular}</h2>
        {error && <div className="alert">{error}</div>}
        {resource.fields.map((f) => (
          <label key={f.key}>{f.label}
            {f.type === 'textarea'
              ? <textarea name={f.key} rows={5} required={f.required} defaultValue={row[f.key] ?? ''} />
              : <input name={f.key} type={f.type} required={f.required} defaultValue={row[f.key] ?? ''} />}
          </label>
        ))}
        {resource.pivot && <ToolPicker tools={tools} selected={toolIds} onChange={setToolIds} />}
        <label className="check">
          <input type="checkbox" name="visible" defaultChecked={!!row.visible} /> Visible en el portfolio
        </label>
        <div className="row end">
          <button type="button" className="btn" onClick={onCancel}>Cancelar</button>
          <button className="btn primary">Guardar</button>
        </div>
      </form>
    </div>
  )
}
