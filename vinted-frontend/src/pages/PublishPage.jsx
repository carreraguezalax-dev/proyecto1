import { useState } from 'react'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import Toast from '../components/Toast'

export default function PublishPage() {
  const { isAuthenticated } = useAuth()
  const [form, setForm] = useState({ titulo: '', descripcion: '', precio_base: '' })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ message: '', tone: 'success' })

  const onChange = (e) => {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!isAuthenticated) {
      setToast({ message: 'Debes iniciar sesión antes de publicar.', tone: 'error' })
      return
    }

    try {
      setLoading(true)
      const response = await api.post('/api/articulos', {
        ...form,
        precio_base: Number(form.precio_base),
      })
      setToast({
        message: `Artículo creado correctamente con ID ${response.data.id_articulo}`,
        tone: 'success',
      })
      setForm({ titulo: '', descripcion: '', precio_base: '' })
    } catch (error) {
      setToast({
        message: error.response?.data?.detail || 'No se pudo publicar el artículo.',
        tone: 'error',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container page-section publish-layout">
      <div className="card spotlight-card">
        <span className="eyebrow">Nuevo artículo</span>
        <h1>Publica algo que valga la pena vender</h1>
        <p>
          Este formulario está conectado al endpoint <code>/api/articulos</code>.
          El <code>id_vendedor</code> lo toma automáticamente del token, justo como lo programaste.
        </p>
      </div>

      <div className="card">
        <form className="form" onSubmit={onSubmit}>
          <label>
            Título
            <input
              name="titulo"
              value={form.titulo}
              onChange={onChange}
              placeholder="Ejemplo: Sudadera vintage azul"
              required
            />
          </label>

          <label>
            Descripción
            <textarea
              name="descripcion"
              rows="5"
              value={form.descripcion}
              onChange={onChange}
              placeholder="Cuenta lo importante sin escribir una novela rusa."
            />
          </label>

          <label>
            Precio base
            <input
              type="number"
              name="precio_base"
              min="0"
              step="0.01"
              value={form.precio_base}
              onChange={onChange}
              placeholder="49.99"
              required
            />
          </label>

          <button className="button button--primary button--full" disabled={loading}>
            {loading ? 'Publicando...' : 'Publicar artículo'}
          </button>
        </form>
      </div>

      <Toast
        message={toast.message}
        tone={toast.tone}
        onClose={() => setToast({ message: '', tone: 'success' })}
      />
    </section>
  )
}
