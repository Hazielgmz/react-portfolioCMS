import { useRef, useState } from 'react'

interface Props {
  label: string
  value: string | null
  /** Sube el archivo y devuelve la URL pública. */
  onUpload: (file: File) => Promise<void>
  onClear?: () => void
  showThumb?: boolean
}

const MAX_MB = 5

export function ImageUpload({ label, value, onUpload, onClear, showThumb = true }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const pick = async (file?: File) => {
    if (!file) return
    setError('')
    if (!file.type.startsWith('image/')) return setError('El archivo debe ser una imagen.')
    if (/image\/hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name)) {
      return setError('Formato HEIC no compatible con todos los navegadores. Usa PNG, JPG, WebP o SVG.')
    }
    if (file.size > MAX_MB * 1024 * 1024) return setError(`La imagen no debe pasar de ${MAX_MB} MB.`)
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
        {showThumb && (value ? <img src={value} alt="" /> : <div className="upload-empty">Sin imagen</div>)}
        <div className="upload-actions">
          <button type="button" className="btn" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? 'Subiendo…' : value ? 'Cambiar imagen' : 'Subir imagen'}
          </button>
          {value && onClear && !busy && (
            <button type="button" className="btn danger" onClick={onClear}>Quitar</button>
          )}
        </div>
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {error && <div className="alert" style={{ marginTop: 10 }}>{error}</div>}
    </div>
  )
}
