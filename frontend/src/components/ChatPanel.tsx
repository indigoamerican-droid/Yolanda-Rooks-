import React, { useEffect, useRef, useState } from 'react'
import { useTheaterStore } from '@/store/theater'
import { useAuthStore } from '@/store/auth'

const ChatPanel = () => {
  const { messages, sendMessage } = useTheaterStore()
  const { user } = useAuthStore()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (input.trim() && user) {
      sendMessage(input, user.username)
      setInput('')
    }
  }

  return (
    <div className="w-64 bg-gray-900 border-l border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h3 className="font-bold text-lg">💬 Chat</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div key={msg.message_id} className="text-sm">
            <p className="font-semibold text-purple-400">{msg.username}</p>
            <p className="text-gray-300 break-words">{msg.message}</p>
            <p className="text-xs text-gray-600 mt-1">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Say something..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
        />
        <button
          onClick={handleSend}
          className="px-3 py-2 bg-purple-600 hover:bg-purple-700 rounded text-sm transition"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatPanel
