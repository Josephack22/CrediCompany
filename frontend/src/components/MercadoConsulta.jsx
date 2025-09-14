import { useState } from 'react'
import { mercadosAPI } from '../services/api'

function MercadoConsulta({ onResult }) {
  const [cryptoId, setCryptoId] = useState('bitcoin')
  const [fiat, setFiat] = useState('usd')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await mercadosAPI.getPrecio(cryptoId, fiat)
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
        placeholder="ID de Criptomoneda (e.g., bitcoin)"
        value={cryptoId}
        onChange={(e) => setCryptoId(e.target.value)}
        required
      />
      <input
        placeholder="Moneda Fiat (e.g., usd)"
        value={fiat}
        onChange={(e) => setFiat(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Consultando...' : 'Consultar Precio'}
      </button>
    </form>
  )
}

export default MercadoConsulta