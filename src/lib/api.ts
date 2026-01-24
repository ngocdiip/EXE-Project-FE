import { useAuthStore } from '@/stores/authStore'
import axios, { AxiosError, AxiosInstance } from 'axios'

// Base API URL - thay đổi khi có backend thật
const API_BASE_URL =
  (import.meta as any).env?.VITE_API_URL || 'http://localhost:3000/api'

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const { token } = useAuthStore.getState()
    if (token?.accessToken) {
      config.headers.Authorization = `Bearer ${token.accessToken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      useAuthStore.getState().clearAuth()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api

// ============= TYPE-SAFE API HELPERS =============
export const apiGet = async <T>(
  url: string,
  params?: Record<string, any>
): Promise<T> => {
  const response = await api.get<T>(url, { params })
  return response.data
}

export const apiPost = async <T>(url: string, data?: any): Promise<T> => {
  const response = await api.post<T>(url, data)
  return response.data
}

export const apiPut = async <T>(url: string, data?: any): Promise<T> => {
  const response = await api.put<T>(url, data)
  return response.data
}

export const apiDelete = async <T>(url: string): Promise<T> => {
  const response = await api.delete<T>(url)
  return response.data
}

export const apiPatch = async <T>(url: string, data?: any): Promise<T> => {
  const response = await api.patch<T>(url, data)
  return response.data
}
