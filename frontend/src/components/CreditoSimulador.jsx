import { useState } from 'react'
import { creditosAPI } from '../services/api'

function CreditoSimulador({ onResult }) {
  const [monto, setMonto] = useState('')
  const [plazo, setPlazo] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await creditosAPI.simular({
        monto: Number(monto),
        plazo: Number(plazo),
      })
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
        type="number"
        placeholder="Monto del crédito"
        value={monto}
        onChange={(e) => setMonto(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Plazo en meses"
        value={plazo}
        onChange={(e) => setPlazo(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Simulando...' : 'Simular Crédito'}
      </button>
    </form>
  )
}

export default CreditoSimulador