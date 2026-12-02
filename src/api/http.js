import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
})

http.interceptors.request.use(config => {
  const token = localStorage.getItem('jays_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem('jays_token')
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      } else if (error.response.status >= 500) {
        if (!error.response.data || typeof error.response.data !== 'object') {
          error.response.data = {}
        }
        error.response.data.message = 'Something went wrong. Please try again later.'
      }
    } else {
      error.response = {
        status: 0,
        data: { message: 'Unable to connect. Please check your connection and try again.' },
      }
    }
    return Promise.reject(error)
  }
)

export default http
