import React, { useState } from 'react'
import { Mail, Check } from 'lucide-react'
import Button from './Button'
import { useApp } from '../context/AppContext'

export default function EmailSignupForm({ onSuccess }) {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { signupForDigest, loading } = useApp()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    const result = await signupForDigest(email)
    if (result.success) {
      setIsSubmitted(true)
      if (onSuccess) onSuccess()
    }
  }

  if (isSubmitted) {
    return (
      <div className="bg-app-surface rounded-app-lg p-6 text-center shadow-app-card animate-fade-in">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-app-text-primary mb-2">
          Welcome to Purrfect Moments! 🐱
        </h3>
        <p className="text-app-text-secondary">
          You'll receive your first daily digest tomorrow morning. Get ready for some serious cuteness!
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-app-surface rounded-app-lg p-6 shadow-app-card">
      <div className="text-center mb-6">
        <Mail className="h-12 w-12 text-app-primary mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-app-text-primary mb-2">
          Get Your Daily Cat Fix
        </h3>
        <p className="text-app-text-secondary">
          Join thousands of cat lovers receiving curated feline content every morning.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-app-text-primary mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border border-app-bg rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent transition-all"
            required
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          loading={loading}
          disabled={!email}
        >
          Start My Daily Digest
        </Button>

        <p className="text-xs text-app-text-secondary text-center">
          Free forever. No spam. Unsubscribe anytime.
        </p>
      </div>
    </form>
  )
}