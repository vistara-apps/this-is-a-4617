import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Home, Users, Upload, Crown, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './Button'

export default function AppShell({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { user, subscription, isAuthenticated } = useApp()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Community', href: '/community', icon: Users },
    { name: 'Submit', href: '/submit', icon: Upload },
  ]

  const isActiveRoute = (href) => location.pathname === href

  return (
    <div className="min-h-screen bg-app-bg">
      {/* Header */}
      <header className="bg-app-surface shadow-app-card sticky top-0 z-50">
        <div className="app-container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-app-accent fill-current" />
              <span className="text-xl font-bold text-app-text-primary">Purrfect Moments</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-app-md text-sm font-medium transition-colors ${
                      isActiveRoute(item.href)
                        ? 'text-app-primary bg-app-primary/10'
                        : 'text-app-text-secondary hover:text-app-text-primary hover:bg-app-bg'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* User Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated && subscription === 'free' && (
                <Link to="/subscribe">
                  <Button variant="outline" size="sm">
                    <Crown className="h-4 w-4 mr-1" />
                    Upgrade
                  </Button>
                </Link>
              )}
              {isAuthenticated && subscription === 'premium' && (
                <div className="flex items-center space-x-1 text-app-accent">
                  <Crown className="h-4 w-4 fill-current" />
                  <span className="text-sm font-medium">Premium</span>
                </div>
              )}
              {!isAuthenticated && (
                <Link to="/subscribe">
                  <Button variant="primary" size="sm">
                    Sign Up
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-app-md text-app-text-secondary hover:text-app-text-primary hover:bg-app-bg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-app-bg py-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-app-md text-sm font-medium transition-colors ${
                      isActiveRoute(item.href)
                        ? 'text-app-primary bg-app-primary/10'
                        : 'text-app-text-secondary hover:text-app-text-primary hover:bg-app-bg'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
              {!isAuthenticated && (
                <Link
                  to="/subscribe"
                  className="block w-full mt-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button variant="primary" className="w-full">
                    Sign Up
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-app-surface border-t border-app-bg">
        <div className="app-container py-8">
          <div className="text-center text-app-text-secondary">
            <p className="app-text-caption">
              © 2024 Purrfect Moments. Made with ❤️ for cat lovers everywhere.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}