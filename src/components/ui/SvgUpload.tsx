import { useRef, useState } from 'react'

interface Props {
  label: string
  value: string | null
  onUpload: (file: File) => Promise<void>
  onClear?: () => void
}

const MAX_MB = 2

export function SvgUpload({ label, value, onUpload, onClear }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const pick = async (file?: File) => {
    if (!file) return
    setError('')
    const isSvg = /\.svg$/i.test(file.name) && (!file.type || file.type === 'image/svg+xml')
    if (!isSvg) return setError('Solo se admiten archivos .svg.')
    if (file.size > MAX_MB * 1024 * 1024) return setError(`El SVG no debe pasar de ${MAX_MB} MB.`)
    setBusy(true)
    try {
      await onUpload(file)
    } catch (e) {
      setError((e as Error).message)
    }
    setBusy(false)
    if (input.current) input.current.value = ''
  }

  return (
    <div>
      <div className="label">{label}</div>
      <div className="upload">
        {value ? <img className="svg" src={value} alt="" /> : <div className="upload-empty">Sin icono</div>}
        <div className="upload-actions">
          <button type="button" className="btn" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? 'Subiendo…' : value ? 'Cambiar SVG' : 'Subir SVG'}
          </button>
          {value && onClear && !busy && (
            <button type="button" className="btn danger" onClick={onClear}>Quitar</button>
          )}
        </div>
        <input ref={input} type="file" accept=".svg,image/svg+xml" hidden onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {error && <div className="alert" style={{ marginTop: 10 }}>{error}</div>}
    </div>
  )
}
