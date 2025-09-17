import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Upload, Filter, TrendingUp, Clock, Heart } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import MediaViewer from '../components/MediaViewer'
import VotingButton from '../components/VotingButton'
import { useApp } from '../context/AppContext'

export default function CommunityPage() {
  const { catMedia, voteOnMedia, isAuthenticated } = useApp()
  const [sortBy, setSortBy] = useState('votes') // votes, recent, featured
  const [filterTheme, setFilterTheme] = useState('all') // all, derps, kittens, grumpy

  const sortedMedia = [...catMedia].sort((a, b) => {
    switch (sortBy) {
      case 'votes':
        return b.votes - a.votes
      case 'recent':
        return new Date(b.uploadTimestamp) - new Date(a.uploadTimestamp)
      case 'featured':
        return b.isFeatured - a.isFeatured
      default:
        return 0
    }
  })

  const themes = [
    { id: 'all', name: 'All Posts', icon: Heart },
    { id: 'derps', name: 'Cats Being Derps', icon: TrendingUp },
    { id: 'kittens', name: 'Kitten Antics', icon: Heart },
    { id: 'grumpy', name: 'Grumpy Cats', icon: TrendingUp }
  ]

  const sortOptions = [
    { id: 'votes', name: 'Most Loved', icon: TrendingUp },
    { id: 'recent', name: 'Most Recent', icon: Clock },
    { id: 'featured', name: 'Featured First', icon: Heart }
  ]

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <section className="app-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="app-text-heading text-app-text-primary mb-2">
              Community Showcase
            </h1>
            <p className="app-text-body text-app-text-secondary">
              Discover and share the cutest cat moments from our amazing community
            </p>
          </div>
          
          {isAuthenticated && (
            <Link to="/submit">
              <Button variant="primary">
                <Upload className="h-4 w-4 mr-2" />
                Share Your Cat
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Filters and Sorting */}
      <section className="app-container">
        <Card className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Theme Filters */}
            <div>
              <h3 className="text-sm font-medium text-app-text-primary mb-3">Themes</h3>
              <div className="flex flex-wrap gap-2">
                {themes.map((theme) => {
                  const Icon = theme.icon
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setFilterTheme(theme.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-app-md text-sm font-medium transition-all ${
                        filterTheme === theme.id
                          ? 'bg-app-primary text-white'
                          : 'bg-app-bg text-app-text-secondary hover:text-app-text-primary'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{theme.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <h3 className="text-sm font-medium text-app-text-primary mb-3">Sort By</h3>
              <div className="flex flex-wrap gap-2">
                {sortOptions.map((option) => {
                  const Icon = option.icon
                  return (
                    <button
                      key={option.id}
                      onClick={() => setSortBy(option.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-app-md text-sm font-medium transition-all ${
                        sortBy === option.id
                          ? 'bg-app-accent text-white'
                          : 'bg-app-bg text-app-text-secondary hover:text-app-text-primary'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{option.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Media Grid */}
      <section className="app-container">
        {sortedMedia.length === 0 ? (
          <Card className="text-center p-12">
            <Heart className="h-16 w-16 text-app-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-app-text-primary mb-2">
              No posts yet
            </h3>
            <p className="text-app-text-secondary mb-6">
              Be the first to share your cat's cutest moments!
            </p>
            {isAuthenticated && (
              <Link to="/submit">
                <Button variant="primary">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload First Post
                </Button>
              </Link>
            )}
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedMedia.map((media) => (
              <Card key={media.mediaId} className="overflow-hidden hover:shadow-app-modal transition-all">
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
                      onVote={(voteType) => voteOnMedia(media.mediaId, voteType)}
                    />
                    
                    <div className="flex items-center space-x-2">
                      {media.isFeatured && (
                        <div className="flex items-center space-x-1 text-app-accent">
                          <Heart className="h-4 w-4 fill-current" />
                          <span className="text-xs font-medium">Featured</span>
                        </div>
                      )}
                      <span className="text-xs text-app-text-secondary">
                        {new Date(media.uploadTimestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Load More */}
        {sortedMedia.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline">
              Load More Posts
            </Button>
          </div>
        )}
      </section>

      {/* Community Stats */}
      <section className="app-container">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-app-text-primary mb-2">
              Community Impact
            </h2>
            <p className="text-app-text-secondary">
              Together, we're spreading feline joy across the world
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-app-primary mb-2">
                {catMedia.length}
              </div>
              <div className="text-app-text-secondary">Cute Moments Shared</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-app-accent mb-2">
                {catMedia.reduce((sum, media) => sum + media.votes, 0)}
              </div>
              <div className="text-app-text-secondary">Hearts Given</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-app-primary mb-2">
                {catMedia.filter(media => media.isFeatured).length}
              </div>
              <div className="text-app-text-secondary">Featured Posts</div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}