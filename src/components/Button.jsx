import React from 'react'
import { clsx } from 'clsx'

const variants = {
  primary: 'bg-app-primary text-white hover:bg-app-primary/90 shadow-app-card',
  secondary: 'bg-app-accent text-white hover:bg-app-accent/90 shadow-app-card',
  outline: 'border border-app-primary text-app-primary hover:bg-app-primary hover:text-white',
  ghost: 'text-app-text-primary hover:bg-app-bg'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  disabled,
  loading,
  ...props
}) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium rounded-app-md transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent mr-2" />
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  )
}