import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/auth'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import AgeVerification from './pages/AgeVerification'
import Dashboard from './pages/Dashboard'
import MovieBrowser from './pages/MovieBrowser'
import TheaterRoom from './pages/TheaterRoom'

// Components
import Header from './components/Header'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token } = useAuthStore()
  return token ? <>{children}</> : <Navigate to="/login" />
}

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-age" element={<AgeVerification />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <div className="reelchill-header">
                <Header />
              </div>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/movies"
          element={
            <ProtectedRoute>
              <div className="reelchill-header">
                <Header />
              </div>
              <MovieBrowser />
            </ProtectedRoute>
          }
        />
        <Route
          path="/theater/:id"
          element={
            <ProtectedRoute>
              <TheaterRoom />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
