import type { Tool } from './types'

interface Props {
  tools: Tool[]
  selected: number[]
  onChange: (ids: number[]) => void
}

export function ToolPicker({ tools, selected, onChange }: Props) {
  const toggle = (id: number) =>
    onChange(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id])

  return (
    <div>
      <div className="label">Herramientas</div>
      <div className="chips">
        {tools.map((t) => (
          <button type="button" key={t.id} className={`chip pick ${selected.includes(t.id) ? 'on' : ''}`} onClick={() => toggle(t.id)}>
            {t.name}
          </button>
        ))}
        {tools.length === 0 && <span className="muted">Crea herramientas primero</span>}
      </div>
    </div>
  )
}
