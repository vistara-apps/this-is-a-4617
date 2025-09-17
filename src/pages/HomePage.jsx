import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Users, Crown, ArrowRight, Star } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import EmailSignupForm from '../components/EmailSignupForm'
import MediaViewer from '../components/MediaViewer'
import VotingButton from '../components/VotingButton'
import { useApp } from '../context/AppContext'

export default function HomePage() {
  const { catMedia, dailyDigest, isAuthenticated, subscription } = useApp()

  const featuredMedia = catMedia.filter(media => media.isFeatured).slice(0, 3)

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="app-container">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="app-text-display text-app-text-primary mb-6 animate-slide-up">
            Your Daily Dose of
            <span className="text-app-accent"> Feline Joy</span>
          </h1>
          <p className="app-text-body text-app-text-secondary mb-8 max-w-2xl mx-auto animate-slide-up">
            Discover the cutest cats on the internet, curated and delivered fresh to your inbox every morning. 
            Join our community of cat lovers and never miss a purrfect moment.
          </p>
          
          {!isAuthenticated && (
            <div className="max-w-md mx-auto animate-slide-up">
              <EmailSignupForm />
            </div>
          )}

          {isAuthenticated && (
            <div className="bg-app-surface rounded-app-lg p-6 shadow-app-card max-w-md mx-auto animate-slide-up">
              <div className="text-center">
                <Heart className="h-12 w-12 text-app-accent mx-auto mb-4 fill-current" />
                <h3 className="text-xl font-semibold text-app-text-primary mb-2">
                  Welcome back! 🐱
                </h3>
                <p className="text-app-text-secondary mb-4">
                  Your next daily digest arrives tomorrow morning.
                </p>
                {subscription === 'free' && (
                  <Link to="/subscribe">
                    <Button variant="secondary" className="w-full">
                      <Crown className="h-4 w-4 mr-2" />
                      Upgrade to Premium
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Today's Featured Content */}
      {dailyDigest && featuredMedia.length > 0 && (
        <section className="app-container">
          <div className="text-center mb-12">
            <h2 className="app-text-heading text-app-text-primary mb-4">
              Today's Featured: {dailyDigest.theme}
            </h2>
            <p className="app-text-body text-app-text-secondary">
              The cutest moments selected by our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMedia.map((media, index) => (
              <Card key={media.mediaId} className="animate-fade-in">
                <div className="p-6">
                  <MediaViewer
                    imageUrl={media.imageUrl}
                    videoUrl={media.videoUrl}
                    caption={media.caption}
                    variant={media.videoUrl ? 'video' : 'image'}
                  />
                  <div className="flex items-center justify-between mt-4">
                    <VotingButton
                      variant="heart"
                      votes={media.votes}
                      className="text-app-accent"
                    />
                    <div className="flex items-center space-x-1 text-app-accent">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">Featured</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/community">
              <Button variant="outline">
                View All Community Posts
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="bg-app-surface py-16">
        <div className="app-container">
          <div className="text-center mb-12">
            <h2 className="app-text-heading text-app-text-primary mb-4">
              Why Cat Lovers Choose Purrfect Moments
            </h2>
            <p className="app-text-body text-app-text-secondary max-w-2xl mx-auto">
              More than just cute cat pictures – we're building a community of feline enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8">
              <div className="w-16 h-16 bg-app-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-app-primary" />
              </div>
              <h3 className="text-xl font-semibold text-app-text-primary mb-3">
                Daily Curated Content
              </h3>
              <p className="text-app-text-secondary">
                Handpicked cat content delivered to your inbox every morning. No spam, just pure feline joy.
              </p>
            </Card>

            <Card className="text-center p-8">
              <div className="w-16 h-16 bg-app-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-app-accent" />
              </div>
              <h3 className="text-xl font-semibold text-app-text-primary mb-3">
                Community Driven
              </h3>
              <p className="text-app-text-secondary">
                Share your cat's cutest moments and vote on favorites. The best content gets featured!
              </p>
            </Card>

            <Card className="text-center p-8">
              <div className="w-16 h-16 bg-app-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="h-8 w-8 text-app-primary" />
              </div>
              <h3 className="text-xl font-semibold text-app-text-primary mb-3">
                Premium Experience
              </h3>
              <p className="text-app-text-secondary">
                Upgrade for ad-free browsing, exclusive content, and early access to new features.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="app-container">
        <Card className="bg-gradient-to-r from-app-primary to-app-accent text-white text-center p-12">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Join the Purr-ty?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Thousands of cat lovers are already getting their daily dose of cuteness
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/community">
              <Button variant="secondary" size="lg" className="bg-white text-app-primary hover:bg-white/90">
                Explore Community
              </Button>
            </Link>
            {!isAuthenticated && (
              <Link to="/subscribe">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-app-primary">
                  Start Free Trial
                </Button>
              </Link>
            )}
          </div>
        </Card>
      </section>
    </div>
  )
}