import React, { useState } from 'react'
import { Upload, Image, Video, Check, AlertCircle } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

export default function SubmitPage() {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState(null)
  const [filePreview, setFilePreview] = useState(null)
  const [caption, setCaption] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { submitCatMedia, loading, isAuthenticated } = useApp()

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.type.startsWith('image/') || droppedFile.type.startsWith('video/'))) {
      handleFile(droppedFile)
    }
  }

  const handleFileInput = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      handleFile(selectedFile)
    }
  }

  const handleFile = (selectedFile) => {
    setFile(selectedFile)
    
    // Create preview URL
    const reader = new FileReader()
    reader.onload = (e) => {
      setFilePreview(e.target.result)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file || !caption.trim()) return

    // In a real app, you'd upload the file to cloud storage first
    const mockImageUrl = filePreview
    
    const result = await submitCatMedia({
      imageUrl: file.type.startsWith('image/') ? mockImageUrl : null,
      videoUrl: file.type.startsWith('video/') ? mockImageUrl : null,
      caption: caption.trim()
    })

    if (result.success) {
      setIsSubmitted(true)
    }
  }

  const resetForm = () => {
    setFile(null)
    setFilePreview(null)
    setCaption('')
    setIsSubmitted(false)
  }

  if (!isAuthenticated) {
    return (
      <div className="py-16">
        <div className="app-container max-w-2xl">
          <Card className="text-center p-12">
            <AlertCircle className="h-16 w-16 text-app-accent mx-auto mb-6" />
            <h1 className="text-2xl font-semibold text-app-text-primary mb-4">
              Sign Up Required
            </h1>
            <p className="text-app-text-secondary mb-8">
              Join our community to share your cat's cutest moments and connect with fellow cat lovers.
            </p>
            <Button variant="primary" size="lg">
              Sign Up for Free
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="py-16">
        <div className="app-container max-w-2xl">
          <Card className="text-center p-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-semibold text-app-text-primary mb-4">
              Purrfect! Your post is live! 🐱
            </h1>
            <p className="text-app-text-secondary mb-8">
              Your cat's adorable moment has been shared with the community. 
              Other cat lovers can now vote and it might be featured in tomorrow's digest!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" onClick={resetForm}>
                Share Another Cat
              </Button>
              <Button variant="outline">
                View in Community
              </Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="app-container max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="app-text-heading text-app-text-primary mb-4">
            Share Your Cat's Cutest Moment
          </h1>
          <p className="app-text-body text-app-text-secondary">
            Upload a photo or video of your feline friend and let the community fall in love!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* File Upload */}
          <Card className="p-6">
            <label className="block text-sm font-medium text-app-text-primary mb-4">
              Photo or Video
            </label>
            
            {!file ? (
              <div
                className={`border-2 border-dashed rounded-app-lg p-8 text-center transition-all ${
                  dragActive 
                    ? 'border-app-primary bg-app-primary/5' 
                    : 'border-app-bg hover:border-app-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="h-12 w-12 text-app-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-app-text-primary mb-2">
                  Drop your file here
                </h3>
                <p className="text-app-text-secondary mb-4">
                  or click to browse from your device
                </p>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button type="button" variant="outline" className="cursor-pointer">
                    Choose File
                  </Button>
                </label>
                <p className="text-xs text-app-text-secondary mt-4">
                  Supports JPG, PNG, GIF, MP4, MOV (max 10MB)
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  {file.type.startsWith('image/') ? (
                    <img
                      src={filePreview}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-app-md"
                    />
                  ) : (
                    <video
                      src={filePreview}
                      className="w-full h-64 object-cover rounded-app-md"
                      controls
                    />
                  )}
                  <div className="absolute top-2 right-2 flex items-center space-x-1 bg-app-surface/90 px-2 py-1 rounded-app-sm">
                    {file.type.startsWith('image/') ? (
                      <Image className="h-4 w-4 text-app-primary" />
                    ) : (
                      <Video className="h-4 w-4 text-app-primary" />
                    )}
                    <span className="text-xs font-medium text-app-text-primary">
                      {(file.size / 1024 / 1024).toFixed(1)}MB
                    </span>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setFile(null)
                    setFilePreview(null)
                  }}
                  className="w-full"
                >
                  Choose Different File
                </Button>
              </div>
            )}
          </Card>

          {/* Caption */}
          <Card className="p-6">
            <label className="block text-sm font-medium text-app-text-primary mb-4">
              Caption
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Tell us about this adorable moment..."
              rows={4}
              maxLength={200}
              className="w-full px-4 py-3 border border-app-bg rounded-app-md focus:ring-2 focus:ring-app-primary focus:border-transparent transition-all resize-none"
              required
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-app-text-secondary">
                Share what makes this moment special!
              </p>
              <span className={`text-xs ${caption.length > 180 ? 'text-app-accent' : 'text-app-text-secondary'}`}>
                {caption.length}/200
              </span>
            </div>
          </Card>

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!file || !caption.trim()}
            loading={loading}
          >
            Share with Community
          </Button>
        </form>

        {/* Tips */}
        <Card className="mt-8 p-6 bg-app-primary/5">
          <h3 className="text-lg font-semibold text-app-text-primary mb-4">
            Tips for Great Posts
          </h3>
          <ul className="space-y-2 text-sm text-app-text-secondary">
            <li className="flex items-start space-x-2">
              <span className="text-app-primary">•</span>
              <span>High-quality, well-lit photos get more love</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-app-primary">•</span>
              <span>Capture your cat's personality in action</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-app-primary">•</span>
              <span>Write captions that tell a story</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-app-primary">•</span>
              <span>Most loved posts might be featured in the daily digest!</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}