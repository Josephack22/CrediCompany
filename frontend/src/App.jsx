import { useState } from 'react'
import RegistroForm from './components/RegistroForm'
import CreditoSimulador from './components/CreditoSimulador'
import MercadoConsulta from './components/MercadoConsulta'

function App() {
  const [registroResult, setRegistroResult] = useState(null)
  const [creditoResult, setCreditoResult] = useState(null)
  const [mercadoResult, setMercadoResult] = useState(null)

  return (
    <div className="app">
      <header>
        <h1>CrediCompany</h1>
        <img src="/logo-credicompany.svg" alt="Logo CrediCompany" />
      </header>

      <main>
        <section>
          <h2>Registro de Solicitud</h2>
          <RegistroForm onResult={setRegistroResult} />
          {registroResult && <pre>{JSON.stringify(registroResult, null, 2)}</pre>}
        </section>

        <section>
          <h2>Simulación de Crédito</h2>
          <CreditoSimulador onResult={setCreditoResult} />
          {creditoResult && <pre>{JSON.stringify(creditoResult, null, 2)}</pre>}
        </section>

        <section>
          <h2>Consulta de Mercados</h2>
          <MercadoConsulta onResult={setMercadoResult} />
          {mercadoResult && <pre>{JSON.stringify(mercadoResult, null, 2)}</pre>}
        </section>
      </main>
    </div>
  )
}

export default App