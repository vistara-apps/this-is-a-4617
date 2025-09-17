import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import CommunityPage from './pages/CommunityPage'
import SubscriptionPage from './pages/SubscriptionPage'
import SubmitPage from './pages/SubmitPage'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/subscribe" element={<SubscriptionPage />} />
          <Route path="/submit" element={<SubmitPage />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App