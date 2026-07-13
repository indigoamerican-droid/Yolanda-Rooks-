import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth'

const Header = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          🎬 ReelChill
        </h1>
        <nav className="flex gap-4 ml-8">
          <Link to="/" className="hover:text-purple-400 transition">
            Home
          </Link>
          <Link to="/movies" className="hover:text-purple-400 transition">
            Movies
          </Link>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        {user && (
          <>
            <span className="text-sm">{user.username}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Header
