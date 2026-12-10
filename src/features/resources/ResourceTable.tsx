import type { Resource, Row, Tool } from './types'

interface Props {
  resource: Resource
  rows: Row[]
  tools: Tool[]
  loading: boolean
  onEdit: (row: Row) => void
  onDelete: (row: Row) => void
  onToggle: (row: Row) => void
}

export function ResourceTable({ resource, rows, tools, loading, onEdit, onDelete, onToggle }: Props) {
  const cols = resource.fields.filter((f) => f.list)
  const pivot = resource.pivot

  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            {cols.map((f) => <th key={f.key}>{f.label}</th>)}
            {pivot && <th>Herramientas</th>}
            <th>Visible</th><th />
          </tr>
        </thead>
        <tbody>
          {loading && <tr><td colSpan={9} className="empty">Cargando…</td></tr>}
          {!loading && rows.length === 0 && <tr><td colSpan={9} className="empty">Sin resultados</td></tr>}
          {rows.map((r) => (
            <tr key={r.id}>
              {cols.map((f) => <td key={f.key}>{r[f.key] ?? '—'}</td>)}
              {pivot && (
                <td>
                  {((r[pivot.table] as { tool_id: number }[] | undefined) ?? []).map((p) => (
                    <span className="chip" key={p.tool_id}>{tools.find((t) => t.id === p.tool_id)?.name}</span>
                  ))}
                </td>
              )}
              <td><button className={`switch ${r.visible ? 'on' : ''}`} onClick={() => onToggle(r)} aria-label="Visible" /></td>
              <td className="actions">
                <button className="btn" onClick={() => onEdit(r)}>Editar</button>
                <button className="btn danger" onClick={() => onDelete(r)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
