import React, { useState } from 'react'
import { useTheaterStore } from '@/store/theater'

const REACTIONS = [
  '😂', '😢', '😡', '😊', '🍿', '🍫', '🌮', '🥨',
  '🌭', '🍹', '❤️', '💔', '🧡', '💛', '💚', '💙',
  '💜', '🖤', '🤍', '💕', '🤗', '👏', '👍', '👎', '🔥',
]

const ReactionBar = () => {
  const { sendReaction, addReaction } = useTheaterStore()
  const [showReactions, setShowReactions] = useState(false)

  const handleReaction = (emoji: string) => {
    sendReaction(emoji)
    addReaction({ user_id: '', emoji, timestamp: new Date() })
    setShowReactions(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowReactions(!showReactions)}
        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition flex items-center gap-2"
      >
        😊 React
      </button>

      {showReactions && (
        <div className="absolute bottom-full mb-2 left-0 bg-gray-900 rounded-lg p-3 grid grid-cols-8 gap-2 w-80">
          {REACTIONS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => handleReaction(emoji)}
              className="text-2xl hover:scale-125 transition transform"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ReactionBar
