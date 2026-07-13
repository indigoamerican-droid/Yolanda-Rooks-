import { create } from 'zustand'
import axios from 'axios'

interface User {
  id: string
  email: string
  username: string
  age?: number
  is_parent: boolean
}

interface AuthStore {
  user: User | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, username: string, password: string, age: number, is_parent: boolean) => Promise<void>
  logout: () => void
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  loading: false,

  login: async (email: string, password: string) => {
    set({ loading: true })
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      })
      const { user, token } = response.data
      localStorage.setItem('token', token)
      set({ user, token, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  register: async (email: string, username: string, password: string, age: number, is_parent: boolean) => {
    set({ loading: true })
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        email,
        username,
        password,
        age,
        is_parent,
      })
      const { user, token } = response.data
      localStorage.setItem('token', token)
      set({ user, token, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null })
  },
}))
