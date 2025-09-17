import React, { useState } from 'react'
import { Play, Pause } from 'lucide-react'

export default function MediaViewer({ imageUrl, videoUrl, caption, variant = 'image' }) {
  const [isPlaying, setIsPlaying] = useState(false)

  if (variant === 'video' && videoUrl) {
    return (
      <div className="relative group">
        <video
          className="w-full h-64 object-cover rounded-app-md"
          src={videoUrl}
          controls={isPlaying}
          onClick={() => setIsPlaying(!isPlaying)}
        />
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-app-md">
            <button
              className="bg-app-surface/90 p-3 rounded-full shadow-app-modal hover:bg-app-surface transition-all"
              onClick={() => setIsPlaying(true)}
            >
              <Play className="h-6 w-6 text-app-text-primary ml-1" />
            </button>
          </div>
        )}
        {caption && (
          <p className="mt-2 text-sm text-app-text-secondary">{caption}</p>
        )}
      </div>
    )
  }

  return (
    <div>
      <img
        src={imageUrl}
        alt={caption || 'Cat image'}
        className="w-full h-64 object-cover rounded-app-md"
      />
      {caption && (
        <p className="mt-2 text-sm text-app-text-secondary">{caption}</p>
      )}
    </div>
  )
}