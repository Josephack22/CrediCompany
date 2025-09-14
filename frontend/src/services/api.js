import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    alert(`Error: ${error.response?.data?.detail || error.message}`)
    throw error
  }
)

export const registroAPI = {
  crearSolicitud: (data) => api.post('/registro/solicitudes', data),
}

export const creditosAPI = {
  simular: (data) => api.post('/creditos/simular', data),
}

export const mercadosAPI = {
  getPrecio: (ids, fiat) => api.get(`/mercados/precio?ids=${ids}&vs=${fiat}`),
}

export default api