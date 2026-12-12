import { useCallback, useEffect, useMemo, useState } from 'react'
import { ResourceForm } from './ResourceForm'
import { ResourceTable } from './ResourceTable'
import { deleteRow, listRows, listTools, saveRow, setVisible } from './resourceService'
import { isFileField, type Resource, type Row, type Tool } from './types'

export function ResourcePage({ resource }: { resource: Resource }) {
  const [rows, setRows] = useState<Row[]>([])
  const [tools, setTools] = useState<Tool[]>([])
  const [editing, setEditing] = useState<Row | null>(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setRows(await listRows(resource))
      if (resource.pivot) setTools(await listTools())
    } catch (e) {
      setError((e as Error).message)
    }
    setLoading(false)
  }, [resource])

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setEditing(null); setSearch(''); setError(''); load() }, [load])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return rows.filter((r) => !q || resource.fields.some((f) => !isFileField(f.type) && String(r[f.key] ?? '').toLowerCase().includes(q)))
  }, [rows, search, resource])

  const run = async (fn: () => Promise<void>, onOk?: () => void) => {
    setError('')
    try { await fn(); onOk?.(); load() } catch (e) { setError((e as Error).message) }
  }

  return (
    <>
      <header className="page-head">
        <h1>{resource.title} <span className="muted">({rows.length})</span></h1>
        <div className="row">
          <input placeholder="Buscar…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn primary" onClick={() => { setError(''); setEditing({ visible: false }) }}>+ Nuevo</button>
        </div>
      </header>
      {error && !editing && <div className="alert">{error}</div>}

      <ResourceTable
        resource={resource} rows={filtered} tools={tools} loading={loading}
        onEdit={(r) => { setError(''); setEditing(r) }}
        onDelete={(r) => confirm(`¿Eliminar este ${resource.singular}?`) && run(() => deleteRow(resource, r))}
        onToggle={(r) => run(() => setVisible(resource, r.id, !r.visible))}
      />

      {editing && (
        <ResourceForm
          key={editing.id ?? 'new'}
          resource={resource} row={editing} tools={tools} error={error}
          onCancel={() => setEditing(null)}
          onSubmit={(values, toolIds) => run(() => saveRow(resource, editing.id, values, toolIds, editing), () => setEditing(null))}
        />
      )}
    </>
  )
}
