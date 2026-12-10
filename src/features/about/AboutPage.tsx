import { useEffect, useState, type FormEvent } from 'react'
import { ImageUpload } from '../../components/ui/ImageUpload'
import { PROFILE_BUCKET, removeByUrl, uploadImage } from '../../lib/storage'
import { getAbout, saveAbout, type About } from './aboutService'

export function AboutPage() {
  const [about, setAbout] = useState<About>({ name: '', bio: '', profile_image: '' })
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [savedImage, setSavedImage] = useState<string | null>(null) // la que está en la BD

  useEffect(() => {
    getAbout().then((d) => { if (d) { setAbout(d); setSavedImage(d.profile_image) } }).catch((e: Error) => setError(e.message))
  }, [])

  const save = async (e: FormEvent) => {
    e.preventDefault()
    setMsg('')
    setError('')
    try {
      const saved = await saveAbout(about)
      if (savedImage && savedImage !== saved.profile_image) await removeByUrl(PROFILE_BUCKET, savedImage)
      setAbout(saved)
      setSavedImage(saved.profile_image)
      setMsg('Guardado correctamente')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  const set = (k: keyof About) => (e: { target: { value: string } }) => setAbout({ ...about, [k]: e.target.value })

  return (
    <>
      <header className="page-head"><h1>Sobre mí</h1></header>
      <div className="about-grid">
        <form className="card form" onSubmit={save}>
          {msg && <div className="alert ok">{msg}</div>}
          {error && <div className="alert">{error}</div>}
          <label>Nombre<input required value={about.name} onChange={set('name')} /></label>
          <label>Biografía<textarea rows={8} value={about.bio ?? ''} onChange={set('bio')} /></label>
          <ImageUpload
            label="Foto de perfil"
            value={about.profile_image}
            showThumb={false}
            onUpload={async (file) => {
              const url = await uploadImage(PROFILE_BUCKET, file)
              setAbout((a) => ({ ...a, profile_image: url }))
            }}
            onClear={() => setAbout({ ...about, profile_image: null })}
          />
          <div className="row end"><button className="btn primary">Guardar</button></div>
        </form>
        <div className="card preview">
          {about.profile_image && <img src={about.profile_image} alt="" />}
          <h2>{about.name || 'Tu nombre'}</h2>
          <p className="muted">{about.bio}</p>
        </div>
      </div>
    </>
  )
}
