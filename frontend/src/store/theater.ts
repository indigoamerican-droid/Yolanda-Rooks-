import { create } from 'zustand'
import { io, Socket } from 'socket.io-client'

interface Theater {
  id: string
  name: string
  emoji_theme: string
  created_by: string
  current_movie_id?: string
  is_active: boolean
  max_participants: number
  participants?: Participant[]
}

interface Participant {
  id: string
  user_id: string
  username: string
  avatar_url?: string
  camera_on: boolean
  joined_at: Date
}

interface Reaction {
  user_id: string
  emoji: string
  timestamp: Date
}

interface ChatMessage {
  message_id: string
  user_id: string
  username: string
  message: string
  timestamp: Date
}

interface TheaterStore {
  socket: Socket | null
  theater: Theater | null
  participants: Participant[]
  reactions: Reaction[]
  messages: ChatMessage[]
  initSocket: () => void
  joinTheater: (theater_id: string, user_id: string) => void
  leaveTheater: () => void
  sendReaction: (emoji: string) => void
  sendMessage: (message: string, username: string) => void
  toggleCamera: (camera_on: boolean) => void
  addReaction: (reaction: Reaction) => void
  addMessage: (message: ChatMessage) => void
  addParticipant: (participant: Participant) => void
  removeParticipant: (user_id: string) => void
}

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3001'

export const useTheaterStore = create<TheaterStore>((set, get) => ({
  socket: null,
  theater: null,
  participants: [],
  reactions: [],
  messages: [],

  initSocket: () => {
    if (get().socket) return
    const socket = io(WS_URL)
    set({ socket })
  },

  joinTheater: (theater_id: string, user_id: string) => {
    const socket = get().socket
    if (socket) {
      socket.emit('theater:join', { theater_id, user_id })
    }
  },

  leaveTheater: () => {
    const socket = get().socket
    if (socket) {
      const theater = get().theater
      const state = (useAuthStore as any)() // Get user from auth store
      if (theater) {
        socket.emit('theater:leave', { theater_id: theater.id, user_id: state.user?.id })
      }
    }
  },

  sendReaction: (emoji: string) => {
    const socket = get().socket
    const theater = get().theater
    const state = (useAuthStore as any)()
    if (socket && theater) {
      socket.emit('reaction:send', {
        theater_id: theater.id,
        user_id: state.user?.id,
        emoji,
      })
    }
  },

  sendMessage: (message: string, username: string) => {
    const socket = get().socket
    const theater = get().theater
    const state = (useAuthStore as any)()
    if (socket && theater) {
      socket.emit('chat:message', {
        theater_id: theater.id,
        user_id: state.user?.id,
        username,
        message,
      })
    }
  },

  toggleCamera: (camera_on: boolean) => {
    const socket = get().socket
    const theater = get().theater
    const state = (useAuthStore as any)()
    if (socket && theater) {
      socket.emit('camera:toggle', {
        theater_id: theater.id,
        user_id: state.user?.id,
        camera_on,
      })
    }
  },

  addReaction: (reaction: Reaction) => {
    set((state) => ({
      reactions: [...state.reactions, reaction],
    }))
    setTimeout(() => {
      set((state) => ({
        reactions: state.reactions.filter((r) => r !== reaction),
      }))
    }, 2000)
  },

  addMessage: (message: ChatMessage) => {
    set((state) => ({
      messages: [...state.messages, message],
    }))
  },

  addParticipant: (participant: Participant) => {
    set((state) => ({
      participants: [...state.participants, participant],
    }))
  },

  removeParticipant: (user_id: string) => {
    set((state) => ({
      participants: state.participants.filter((p) => p.user_id !== user_id),
    }))
  },
}))

// Import after definitions
import { useAuthStore } from './auth'
