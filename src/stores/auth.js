import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authAPI } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  async function login(credentials) {
    loading.value = true
    error.value = null
    try {
      const { data } = await authAPI.login(credentials)
      token.value = data.token || data.access_token
      user.value = data.user
      localStorage.setItem('auth_token', token.value)
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      return false
    } finally {
      loading.value = false
    }
  }

  async function register(userData) {
    loading.value = true
    error.value = null
    try {
      const { data } = await authAPI.register(userData)
      token.value = data.token || data.access_token
      user.value = data.user
      localStorage.setItem('auth_token', token.value)
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed'
      return false
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try { await authAPI.logout() } catch {}
    token.value = null
    user.value = null
    localStorage.removeItem('auth_token')
  }

  async function fetchMe() {
    if (!token.value) return
    try {
      const { data } = await authAPI.me()
      user.value = data.user || data
    } catch {
      token.value = null
      localStorage.removeItem('auth_token')
    }
  }

  return { user, token, loading, error, isAuthenticated, login, register, logout, fetchMe }
})
