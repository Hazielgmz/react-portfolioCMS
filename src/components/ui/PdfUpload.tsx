import { useRef, useState } from 'react'

interface Props {
  label: string
  value: string | null
  onUpload: (file: File) => Promise<void>
  onClear?: () => void
}

const MAX_MB = 10

export function PdfUpload({ label, value, onUpload, onClear }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const pick = async (file?: File) => {
    if (!file) return
    setError('')
    const isPdf = /\.pdf$/i.test(file.name) && (!file.type || file.type === 'application/pdf')
    if (!isPdf) return setError('Solo se admiten archivos PDF.')
    if (file.size > MAX_MB * 1024 * 1024) return setError(`El PDF no debe pasar de ${MAX_MB} MB.`)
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
        <div className={`upload-empty ${value ? 'ready' : ''}`}>{value ? 'PDF listo' : 'Sin PDF'}</div>
        <div className="upload-actions">
          <button type="button" className="btn" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? 'Subiendo…' : value ? 'Cambiar PDF' : 'Subir PDF'}
          </button>
          {value && !busy && (
            <a className="btn" href={value} target="_blank" rel="noreferrer">Ver PDF</a>
          )}
          {value && onClear && !busy && (
            <button type="button" className="btn danger" onClick={onClear}>Quitar</button>
          )}
        </div>
        <input ref={input} type="file" accept="application/pdf,.pdf" hidden onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {error && <div className="alert" style={{ marginTop: 10 }}>{error}</div>}
    </div>
  )
}
