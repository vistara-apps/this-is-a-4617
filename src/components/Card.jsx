import React from 'react'
import { clsx } from 'clsx'

const variants = {
  elevated: 'bg-app-surface shadow-app-card',
  flat: 'bg-app-surface border border-app-bg'
}

export default function Card({ variant = 'elevated', children, className, ...props }) {
  return (
    <div
      className={clsx(
        'rounded-app-lg overflow-hidden transition-all duration-150',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}