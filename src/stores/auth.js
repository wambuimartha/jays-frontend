import { defineStore } from 'pinia'
import http from '@/api/http'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('jays_token') || '',
    user: null,
    loading: false,
    initialized: false,
  }),

  getters: {
    isAuthenticated: state => !!state.token && !!state.user,
    isStaff: state => state.user?.role === 'staff',
    isHost: state => state.user?.role === 'host',
    accessLevel: state => state.user?.access_level || 'applicant',
    hasPassword: state => !!state.user?.has_password,
    isApprovedHost: state => state.user?.role === 'host' && ['approved', 'active'].includes(state.user?.access_level),
    isActiveHost: state => state.user?.role === 'host' && state.user?.access_level === 'active' && state.user?.status === 'active',
  },

  actions: {
    setAuth(token, user) {
      this.token = token
      this.user = user
      localStorage.setItem('jays_token', token)
    },

    clearAuth() {
      this.token = ''
      this.user = null
      localStorage.removeItem('jays_token')
    },

    async fetchMe() {
      if (!this.token) {
        this.initialized = true
        return null
      }
      this.loading = true
      try {
        const response = await http.get('/me')
        this.user = response.data.user
        return this.user
      } catch {
        this.clearAuth()
        return null
      } finally {
        this.loading = false
        this.initialized = true
      }
    },

    async requestOtp(email) {
      const response = await http.post('/auth/otp/request', { email })
      return response.data
    },

    async verifyOtp(email, code) {
      const response = await http.post('/auth/otp/verify', { email, code })
      this.setAuth(response.data.token, response.data.user)
      return response.data
    },

    async loginWithPassword(email, password) {
      const response = await http.post('/auth/password/login', { email, password })
      this.setAuth(response.data.token, response.data.user)
      return response.data
    },

    async logout() {
      try {
        if (this.token) {
          await http.post('/logout')
        }
      } catch {
        // Ignore logout errors
      } finally {
        this.clearAuth()
      }
    },

    async requestPasswordOtp() {
      const response = await http.post('/me/password/otp')
      return response.data
    },

    async updatePassword(payload) {
      const response = await http.put('/me/password', payload)
      if (response.data.user) {
        this.user = response.data.user
      }
      return response.data
    },

    async removePassword(payload) {
      const response = await http.delete('/me/password', { data: payload })
      if (response.data.user) {
        this.user = response.data.user
      }
      return response.data
    },
  },
})
