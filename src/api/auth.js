import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://your-api.example.com'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Inject token on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authAPI = {
  login(credentials) {
    return api.post('/auth/login', credentials)
  },
  register(data) {
    return api.post('/auth/register', data)
  },
  logout() {
    return api.post('/auth/logout')
  },
  me() {
    return api.get('/auth/me')
  },
  refreshToken() {
    return api.post('/auth/refresh')
  },
}

export const orderAPI = {
  createOrder(data) {
    return api.post('/orders', data)
  },
  getOrders() {
    return api.get('/orders')
  },
  getOrder(id) {
    return api.get(`/orders/${id}`)
  },
  processPayment(orderId, paymentData) {
    return api.post(`/orders/${orderId}/payment`, paymentData)
  },
}

export const contactAPI = {
  sendContactForm(data) {
    return api.post('/contact-post', data)
  }
}

export default api
