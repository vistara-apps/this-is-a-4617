import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  isAuthenticated: false,
  subscription: 'free', // free, premium
  catMedia: [],
  dailyDigest: null,
  loading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: !!action.payload }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscription: action.payload }
    case 'SET_CAT_MEDIA':
      return { ...state, catMedia: action.payload }
    case 'ADD_CAT_MEDIA':
      return { ...state, catMedia: [action.payload, ...state.catMedia] }
    case 'UPDATE_MEDIA_VOTES':
      return {
        ...state,
        catMedia: state.catMedia.map(media =>
          media.mediaId === action.payload.mediaId
            ? { ...media, votes: action.payload.votes }
            : media
        )
      }
    case 'SET_DAILY_DIGEST':
      return { ...state, dailyDigest: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load initial data
  useEffect(() => {
    loadCatMedia()
    loadDailyDigest()
  }, [])

  const loadCatMedia = async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      // Simulated API call - replace with actual API
      const mockMedia = [
        {
          mediaId: '1',
          userId: 'user1',
          imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
          caption: 'Mittens being absolutely derpy in a cardboard box',
          uploadTimestamp: new Date().toISOString(),
          votes: 42,
          isFeatured: true
        },
        {
          mediaId: '2',
          userId: 'user2',
          imageUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400',
          caption: 'This grumpy face says it all',
          uploadTimestamp: new Date().toISOString(),
          votes: 38,
          isFeatured: false
        },
        {
          mediaId: '3',
          userId: 'user3',
          imageUrl: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400',
          caption: 'Kitten nap time in the sunlight',
          uploadTimestamp: new Date().toISOString(),
          votes: 55,
          isFeatured: true
        }
      ]
      dispatch({ type: 'SET_CAT_MEDIA', payload: mockMedia })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load cat media' })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const loadDailyDigest = async () => {
    try {
      // Mock daily digest
      const mockDigest = {
        digestId: 'daily-' + new Date().toISOString().split('T')[0],
        publishDate: new Date().toISOString(),
        theme: 'Cats Being Derps',
        mediaIds: ['1', '2', '3']
      }
      dispatch({ type: 'SET_DAILY_DIGEST', payload: mockDigest })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load daily digest' })
    }
  }

  const signupForDigest = async (email) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      // Simulated signup - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newUser = { userId: Date.now().toString(), email, subscriptionStatus: 'free' }
      dispatch({ type: 'SET_USER', payload: newUser })
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to sign up' })
      return { success: false, error: error.message }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const submitCatMedia = async (mediaData) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      // Simulated submission - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newMedia = {
        mediaId: Date.now().toString(),
        userId: state.user?.userId || 'anonymous',
        ...mediaData,
        uploadTimestamp: new Date().toISOString(),
        votes: 0,
        isFeatured: false
      }
      dispatch({ type: 'ADD_CAT_MEDIA', payload: newMedia })
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to submit media' })
      return { success: false, error: error.message }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const voteOnMedia = async (mediaId, voteType) => {
    try {
      // Simulated voting - replace with actual API
      const media = state.catMedia.find(m => m.mediaId === mediaId)
      if (media) {
        const newVotes = voteType === 'up' ? media.votes + 1 : Math.max(0, media.votes - 1)
        dispatch({ type: 'UPDATE_MEDIA_VOTES', payload: { mediaId, votes: newVotes } })
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to vote' })
    }
  }

  const upgradeToPremium = async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      // Simulated upgrade - replace with actual payment API
      await new Promise(resolve => setTimeout(resolve, 1000))
      dispatch({ type: 'SET_SUBSCRIPTION', payload: 'premium' })
      return { success: true }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to upgrade subscription' })
      return { success: false, error: error.message }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const value = {
    ...state,
    signupForDigest,
    submitCatMedia,
    voteOnMedia,
    upgradeToPremium,
    loadCatMedia
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}