import { useState } from 'react'
import { registroAPI } from '../services/api'

function RegistroForm({ onResult }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    documento: '',
    monto: '',
    plazo: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = {
        ...formData,
        monto: Number(formData.monto),
        plazo: Number(formData.plazo),
      }
      const response = await registroAPI.crearSolicitud(payload)
      onResult(response.data)
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="nombre"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="documento"
        placeholder="Documento"
        value={formData.documento}
        onChange={handleChange}
        required
      />
      <input
        name="monto"
        type="number"
        placeholder="Monto"
        value={formData.monto}
        onChange={handleChange}
        required
      />
      <input
        name="plazo"
        type="number"
        placeholder="Plazo (meses)"
        value={formData.plazo}
        onChange={handleChange}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Enviando...' : 'Enviar Solicitud'}
      </button>
    </form>
  )
}

export default RegistroForm