import React from 'react'
import { ChevronUp, ChevronDown, Heart } from 'lucide-react'
import { clsx } from 'clsx'

export default function VotingButton({ variant = 'upvote', votes, onVote, className }) {
  const icons = {
    upvote: ChevronUp,
    downvote: ChevronDown,
    heart: Heart
  }

  const Icon = icons[variant]

  const handleClick = () => {
    if (onVote) {
      onVote(variant === 'upvote' ? 'up' : 'down')
    }
  }

  return (
    <button
      onClick={handleClick}
      className={clsx(
        'flex items-center space-x-1 px-3 py-2 rounded-app-md text-sm font-medium transition-all duration-150',
        variant === 'heart' 
          ? 'text-app-accent hover:bg-app-accent/10' 
          : 'text-app-text-secondary hover:text-app-primary hover:bg-app-primary/10',
        className
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{votes}</span>
    </button>
  )
}