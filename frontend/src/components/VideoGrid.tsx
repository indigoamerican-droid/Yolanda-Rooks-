import React, { useEffect, useRef, useState } from 'react'
import { useTheaterStore } from '@/store/theater'
import { FiMic, FiMicOff, FiVideo, FiVideoOff } from 'react-icons/fi'

const VideoGrid = () => {
  const { participants } = useTheaterStore()
  const [cameraOn, setCameraOn] = useState(true)
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement }>({})

  // Grid layout based on participant count
  const getGridClass = () => {
    const count = participants.length
    if (count <= 1) return 'grid-cols-1'
    if (count <= 4) return 'grid-cols-2'
    if (count <= 9) return 'grid-cols-3'
    return 'grid-cols-4'
  }

  const toggleCamera = () => {
    setCameraOn(!cameraOn)
    useTheaterStore.getState().toggleCamera(!cameraOn)
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Video Grid */}
      <div className={`grid ${getGridClass()} gap-4 p-4 flex-1 auto-rows-max`}>
        {participants.map((participant) => (
          <div key={participant.id} className="video-tile relative aspect-video">
            {participant.camera_on ? (
              <video
                ref={(el) => {
                  if (el) videoRefs.current[participant.id] = el
                }}
                className="w-full h-full object-cover bg-black"
                autoPlay
                playsInline
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-900 to-black flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">{participant.avatar_url || '👤'}</div>
                  <p className="text-sm text-gray-400">{participant.username}</p>
                  <p className="text-xs text-gray-600">Camera off</p>
                </div>
              </div>
            )}
            {/* Participant info overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
              <p className="text-sm font-semibold">{participant.username}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="border-t border-gray-700 p-4 flex justify-center gap-4">
        <button
          onClick={toggleCamera}
          className={`p-3 rounded-full transition ${
            cameraOn ? 'bg-purple-600 hover:bg-purple-700' : 'bg-red-600 hover:bg-red-700'
          }`}
        >
          {cameraOn ? <FiVideo size={20} /> : <FiVideoOff size={20} />}
        </button>
        <button className="p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition">
          <FiMic size={20} />
        </button>
      </div>
    </div>
  )
}

export default VideoGrid
